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

router.post('/wrapped', async (req, res) => {
  const requestStart = Date.now();
  let username = '';
  try {
    const rawUsername = req.body?.username;

    // 1. Validation
    username = validateUsername(rawUsername);

    // 2. Cache check
    const cachedData = gitHubCache.get<any>(username);
    if (cachedData) {
      const cacheLatency = Date.now() - requestStart;
      console.log(`[LATENCY] Cache hit for ${username} in ${cacheLatency}ms`);
      const cacheResponse = {
        ...cachedData,
        meta: {
          cached: true,
          generatedAt: cachedData.meta.generatedAt,
          durationMs: cacheLatency
        }
      };
      return res.json(cacheResponse);
    }

    // 3. Fetch from API
    const data = await gitHubService.getUserData(username);

    // 4. Compute statistics, personality, and LLM roasts
    const stats = statsService.calculateStats(data);
    const personality = personalityService.classify(stats);
    const roast = await roastService.generateRoast(stats, personality);

    const totalDuration = Date.now() - requestStart;
    const responsePayload = {
      profile: {
        username: data.profile.login,
        displayName: data.profile.name || data.profile.login,
        avatarUrl: data.profile.avatar_url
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
        reverts: stats.bug.reverts
      },
      personality: {
        type: personality.type,
        description: personality.description,
        redFlag: personality.redFlag,
        greenFlag: personality.greenFlag
      },
      roast: {
        slides: roast.slides,
        verdict: roast.verdict,
        personalityLine: roast.personalityLine,
        redFlagLine: roast.redFlagLine,
        greenFlagLine: roast.greenFlagLine
      },
      meta: {
        cached: false,
        generatedAt: new Date().toISOString(),
        durationMs: totalDuration
      }
    };

    // 5. Cache success payload
    gitHubCache.set(username, responsePayload);

    console.log(`[LATENCY] Total request execution for ${username}: ${totalDuration}ms`);
    if (totalDuration > 5000) {
      console.warn(`[LATENCY WARNING] Request for ${username} exceeded 5s threshold: ${totalDuration}ms`);
    }

    return res.json(responsePayload);
  } catch (error: any) {
    if (error instanceof ValidationError) {
      return res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: error.message
        }
      });
    }
    if (error instanceof GitHubAPIError) {
      console.error(`[API ERROR] GitHub service returned error status ${error.status}: ${error.message}`);
      return res.status(error.status).json({
        error: {
          code: 'GITHUB_API_ERROR',
          message: error.message
        }
      });
    }

    console.error(`[SYSTEM ERROR] Unhandled system error:`, error.message);
    return res.status(500).json({
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Internal server error'
      }
    });
  }
});

export default router;
