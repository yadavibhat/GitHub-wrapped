import { Router } from 'express';
import { gitHubService } from '../services/github.js';
import { gitHubCache } from '../services/cache.js';
import { validateUsername } from '../utils/validation.js';
import { GitHubAPIError, ValidationError } from '../utils/errors.js';

const router = Router();

router.post('/wrapped', async (req, res) => {
  try {
    const rawUsername = req.body?.username;

    // 1. Validation
    const username = validateUsername(rawUsername);

    // 2. Cache check
    const cachedData = gitHubCache.get(username);
    if (cachedData) {
      return res.json(cachedData);
    }

    // 3. Fetch from API
    const data = await gitHubService.getUserData(username);

    // 4. Cache success data
    gitHubCache.set(username, data);

    return res.json(data);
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
