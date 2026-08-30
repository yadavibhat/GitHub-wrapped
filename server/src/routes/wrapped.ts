import { Router } from 'express';
import { gitHubService } from '../services/github.js';
import { gitHubCache } from '../services/cache.js';
import { validateUsername } from '../utils/validation.js';
import { GitHubAPIError, ValidationError } from '../utils/errors.js';

import { statsService } from '../services/stats.js';
import { personalityService } from '../services/personality.js';
import { roastService } from '../services/roast.js';

const router = Router();

router.post('/wrapped', async (req, res) => {
  const requestStart = Date.now();
  try {
    const rawUsername = req.body?.username;

    // 1. Validation
    const username = validateUsername(rawUsername);

    // 2. Cache check
    const cachedData = gitHubCache.get<any>(username);
    if (cachedData) {
      const cacheLatency = Date.now() - requestStart;
      console.log(`[LATENCY] Cache hit for ${username} in ${cacheLatency}ms`);
      return res.json(cachedData);
    }

    // 3. Fetch from API
    const data = await gitHubService.getUserData(username);

    // 4. Compute statistics, slide candidates, personality classifier, and LLM roasts
    const stats = statsService.calculateStats(data);
    const slides = statsService.generateSlides(stats);
    const personality = personalityService.classify(stats);
    const roast = await roastService.generateRoast(stats, personality);
    const responsePayload = {
      ...data,
      stats,
      slides,
      personality,
      roast
    };

    // 5. Cache success payload
    gitHubCache.set(username, responsePayload);

    const totalDuration = Date.now() - requestStart;
    console.log(`[LATENCY] Total request execution for ${username}: ${totalDuration}ms`);
    if (totalDuration > 5000) {
      console.warn(`[LATENCY WARNING] Request for ${username} exceeded 5s threshold: ${totalDuration}ms`);
    }

    return res.json(responsePayload);
  } catch (error: any) {
    if (error instanceof ValidationError) {
      return res.status(400).json({ error: error.message });
    }
    if (error instanceof GitHubAPIError) {
      console.error(`[API ERROR] GitHub service returned error status ${error.status}: ${error.message}`);
      return res.status(error.status).json({ error: error.message });
    }

    console.error(`[SYSTEM ERROR] Unhandled system error:`, error.message);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
