/**
 * Prewarm Script — Demo Mode
 *
 * Prewarms the cache with real GitHub data for a set of known usernames.
 * Uses the exact same pipeline as production (no fake data).
 *
 * Usage:
 *   DEMO_USERNAMES=octocat,torvalds npx tsx scripts/prewarm.ts
 *
 * Or set DEMO_USERNAMES in .env
 */
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../../.env') });

import { gitHubService } from '../src/services/github.js';
import { gitHubCache } from '../src/services/cache.js';
import { statsService } from '../src/services/stats.js';
import { personalityService } from '../src/services/personality.js';
import { roastService } from '../src/services/roast.js';

const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const mapDayIndexToString = (idx: number | null): string | null => {
  if (idx === null || idx < 0 || idx > 6) return null;
  return DAYS_OF_WEEK[idx];
};

async function prewarmUser(username: string) {
  const start = Date.now();
  console.log(`[PREWARM] Starting: ${username}`);

  try {
    // Check if already cached
    const cached = gitHubCache.get<any>(username);
    if (cached) {
      console.log(`[PREWARM] ${username} — already cached (skipped in ${Date.now() - start}ms)`);
      return;
    }

    // Run the exact same pipeline as /api/wrapped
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
        durationMs: Date.now() - start,
      },
    };

    gitHubCache.set(username, result);
    const elapsed = Date.now() - start;
    console.log(`[PREWARM] ${username} — cached successfully (${elapsed}ms, ${stats.productivity.totalCommits} commits)`);
  } catch (err: any) {
    const elapsed = Date.now() - start;
    console.error(`[PREWARM] ${username} — FAILED after ${elapsed}ms: ${err.message}`);
  }
}

async function main() {
  const raw = process.env.DEMO_USERNAMES;
  if (!raw) {
    console.error('[PREWARM] No DEMO_USERNAMES set. Usage: DEMO_USERNAMES=user1,user2 npx tsx scripts/prewarm.ts');
    process.exit(1);
  }

  const usernames = raw.split(',').map(u => u.trim()).filter(Boolean);
  const unique = [...new Set(usernames)];

  console.log(`[PREWARM] Starting prewarm for ${unique.length} user(s): ${unique.join(', ')}`);
  console.log('---');

  const totalStart = Date.now();

  // Run sequentially to avoid rate-limiting GitHub
  for (const username of unique) {
    await prewarmUser(username);
  }

  const totalElapsed = Date.now() - totalStart;
  console.log('---');
  console.log(`[PREWARM] All done in ${totalElapsed}ms`);
}

main();
