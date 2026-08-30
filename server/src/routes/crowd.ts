import { Router } from 'express';
import { gitHubService } from '../services/github.js';
import { gitHubCache } from '../services/cache.js';
import { validateUsername } from '../utils/validation.js';
import { GitHubAPIError, ValidationError } from '../utils/errors.js';
import { statsService } from '../services/stats.js';
import { personalityService } from '../services/personality.js';
import { roastService } from '../services/roast.js';

const router = Router();

const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const mapDayIndexToString = (idx: number | null): string | null => {
  if (idx === null || idx < 0 || idx > 6) return null;
  return DAYS_OF_WEEK[idx];
};

const MAX_CROWD_SIZE = 5;

// Scoring function: higher is better for all categories
function computeScore(stats: any): { total: number; breakdown: Record<string, number> } {
  const commits = stats.totalCommits;
  const nightOwl = stats.nightCommitPercentage;
  const bugsFixed = stats.bugsFixed;
  // Reverts are chaotic — counted as a chaos score (not penalized)
  const chaos = stats.reverts;

  const breakdown = { commits, nightOwl, bugsFixed, chaos };
  const total = commits + bugsFixed; // deterministic ranking: commits + bugs fixed
  return { total, breakdown };
}

router.post('/crowd', async (req, res) => {
  const requestStart = Date.now();
  try {
    const rawUsernames = req.body?.usernames;

    if (!Array.isArray(rawUsernames)) {
      return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'usernames must be an array' } });
    }

    // Deduplicate and validate, cap at MAX_CROWD_SIZE
    const seen = new Set<string>();
    const validUsernames: string[] = [];
    const validationErrors: string[] = [];

    for (const raw of rawUsernames) {
      try {
        const username = validateUsername(raw);
        if (!seen.has(username.toLowerCase())) {
          seen.add(username.toLowerCase());
          validUsernames.push(username);
        }
      } catch (e: any) {
        validationErrors.push(`${raw}: ${e.message}`);
      }
      if (validUsernames.length >= MAX_CROWD_SIZE) break;
    }

    if (validUsernames.length === 0) {
      return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'No valid usernames provided' } });
    }

    console.log(`[CROWD] Processing ${validUsernames.length} user(s): ${validUsernames.join(', ')}`);

    // Run all users concurrently; one failure must not destroy the rest
    const settled = await Promise.allSettled(
      validUsernames.map(async (username) => {
        // Cache check
        const cached = gitHubCache.get<any>(username);
        if (cached) return { username, result: cached, fromCache: true };

        const data = await gitHubService.getUserData(username);
        const stats = statsService.calculateStats(data);
        const personality = personalityService.classify(stats);
        const roast = await roastService.generateRoast(stats, personality);

        const result = {
          profile: {
            username: data.profile.login,
            displayName: data.profile.name || data.profile.login,
            avatarUrl: data.profile.avatar_url,
          },
          stats: {
            totalCommits: stats.productivity.totalCommits,
            linesAdded: 0,
            linesDeleted: 0,
            netLines: 0,
            mostActiveHour: stats.time.mostActiveHour,
            mostActiveDay: mapDayIndexToString(stats.time.mostActiveDay),
            nightCommitPercentage: stats.time.nightCommitPercentage,
            topCommitWord: stats.language.topCommitWord,
            bugsFixed: stats.bug.bugsFixed,
            reverts: stats.bug.reverts,
          },
          personality: {
            type: personality.type,
            description: personality.description,
            redFlag: personality.redFlag,
            greenFlag: personality.greenFlag,
          },
          roast: {
            slides: roast.slides,
            verdict: roast.verdict,
            personalityLine: roast.personalityLine,
            redFlagLine: roast.redFlagLine,
            greenFlagLine: roast.greenFlagLine,
          },
          meta: {
            cached: false,
            generatedAt: new Date().toISOString(),
            durationMs: 0,
          },
        };

        gitHubCache.set(username, result);
        return { username, result, fromCache: false };
      })
    );

    // Separate fulfilled vs rejected
    const players: Array<{ username: string; result: any; fromCache: boolean; rank: number; score: number }> = [];
    const failures: Array<{ username: string; error: string }> = [];

    for (let i = 0; i < settled.length; i++) {
      const item = settled[i];
      if (item.status === 'fulfilled') {
        const { username, result, fromCache } = item.value;
        const { total: score } = computeScore(result.stats);
        players.push({ username, result, fromCache, rank: 0, score });
      } else {
        failures.push({ username: validUsernames[i], error: item.reason?.message || 'Unknown error' });
        console.error(`[CROWD] Failed for ${validUsernames[i]}: ${item.reason?.message}`);
      }
    }

    // Sort by score descending, assign ranks
    players.sort((a, b) => b.score - a.score);
    players.forEach((p, idx) => { p.rank = idx + 1; });

    const leaderboard = players.map(({ username, result, fromCache, rank, score }) => ({
      rank,
      score,
      fromCache,
      ...result,
    }));

    const totalDuration = Date.now() - requestStart;
    console.log(`[CROWD] Completed in ${totalDuration}ms: ${players.length} success, ${failures.length} failure(s)`);

    return res.json({
      leaderboard,
      failures: failures.length > 0 ? failures : undefined,
      meta: {
        total: validUsernames.length,
        succeeded: players.length,
        failed: failures.length,
        generatedAt: new Date().toISOString(),
        durationMs: totalDuration,
      },
    });
  } catch (error: any) {
    if (error instanceof ValidationError) {
      return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: error.message } });
    }
    console.error('[CROWD ERROR] Unhandled error:', error.message);
    return res.status(500).json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Internal server error' } });
  }
});

export default router;
