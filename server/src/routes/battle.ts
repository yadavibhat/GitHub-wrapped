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

/**
 * Reuse the existing Wrapped pipeline for a single username.
 * Returns the same shape as POST /api/wrapped.
 * Checks cache first — if the user was previously wrapped, returns cached data.
 */
async function getWrappedResult(username: string) {
  // 1. Cache check — reuse cached data from prior /api/wrapped or /api/battle calls
  const cached = gitHubCache.get<any>(username);
  if (cached) {
    console.log(`[BATTLE] Cache hit for ${username}`);
    return cached;
  }

  // 2. Fetch from GitHub API (same as wrapped route)
  const data = await gitHubService.getUserData(username);

  // 3. Compute statistics, personality, and LLM roast (same pipeline)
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

  // 4. Cache the result (shared with /api/wrapped)
  gitHubCache.set(username, result);
  return result;
}

router.post('/battle', async (req, res) => {
  const requestStart = Date.now();
  try {
    const rawA = req.body?.usernameA;
    const rawB = req.body?.usernameB;

    // Validate both usernames
    const usernameA = validateUsername(rawA);
    const usernameB = validateUsername(rawB);

    console.log(`[BATTLE] Starting battle: ${usernameA} vs ${usernameB}`);

    // Fetch wrapped data for both users in parallel (reuses cache)
    const [playerA, playerB] = await Promise.all([
      getWrappedResult(usernameA),
      getWrappedResult(usernameB),
    ]);

    // Deterministic category-by-category comparison
    const categories = [
      { name: 'Commits', a: playerA.stats.totalCommits, b: playerB.stats.totalCommits },
      { name: 'Night Owl', a: playerA.stats.nightCommitPercentage, b: playerB.stats.nightCommitPercentage },
      { name: 'Bugs Fixed', a: playerA.stats.bugsFixed, b: playerB.stats.bugsFixed },
      { name: 'Reverts', a: playerA.stats.reverts, b: playerB.stats.reverts },
    ];

    const categoryResults = categories.map(cat => {
      let winner: 'A' | 'B' | 'Tie' = 'Tie';
      if (cat.a > cat.b) winner = 'A';
      else if (cat.b > cat.a) winner = 'B';
      return { name: cat.name, winner, valueA: cat.a, valueB: cat.b };
    });

    const winsA = categoryResults.filter(c => c.winner === 'A').length;
    const winsB = categoryResults.filter(c => c.winner === 'B').length;
    const overallWinner: 'A' | 'B' | 'Tie' = winsA > winsB ? 'A' : winsB > winsA ? 'B' : 'Tie';

    // Generate a playful verdict from deterministic data
    const winnerName = overallWinner === 'A' ? playerA.profile.displayName : overallWinner === 'B' ? playerB.profile.displayName : null;
    const loserName = overallWinner === 'A' ? playerB.profile.displayName : overallWinner === 'B' ? playerA.profile.displayName : null;

    let verdict: string;
    if (overallWinner === 'Tie') {
      verdict = `It's a draw! @${playerA.profile.username} and @${playerB.profile.username} are evenly matched. The Git gods remain neutral.`;
    } else {
      const wonCategories = categoryResults.filter(c => c.winner === overallWinner).map(c => c.name);
      verdict = `${winnerName} dominates with wins in ${wonCategories.join(', ')}. Better luck next commit, ${loserName}!`;
    }

    const totalDuration = Date.now() - requestStart;
    console.log(`[BATTLE] Completed in ${totalDuration}ms: ${overallWinner === 'Tie' ? 'TIE' : `${winnerName} wins`}`);

    const response = {
      playerA,
      playerB,
      battle: {
        winner: overallWinner,
        categories: categoryResults,
        verdict,
      },
      meta: {
        cached: false,
        generatedAt: new Date().toISOString(),
        durationMs: totalDuration,
      },
    };
    return res.json(response);
  } catch (error: any) {
    if (error instanceof ValidationError) {
      return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: error.message } });
    }
    if (error instanceof GitHubAPIError) {
      console.error(`[BATTLE ERROR] GitHub API error ${error.status}: ${error.message}`);
      return res.status(error.status).json({ error: { code: 'GITHUB_API_ERROR', message: error.message } });
    }
    console.error('[BATTLE ERROR] Unhandled error:', error.message);
    return res.status(500).json({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Internal server error' } });
  }
});

export default router;
