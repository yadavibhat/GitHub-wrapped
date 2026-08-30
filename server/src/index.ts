import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { gitHubService, GitHubAPIError } from './services/github.js';
import { gitHubCache } from './services/cache.js';

// Load environment variables from the root .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

const app = express();
const port = process.env.PORT || 3000;
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

// Middleware
app.use(cors({
  origin: clientUrl,
  credentials: true
}));
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/wrapped', async (req, res) => {
  try {
    let { username } = req.body;

    // 1. Validation
    if (typeof username !== 'string') {
      return res.status(400).json({ error: 'Username must be a string' });
    }

    username = username.trim();

    if (!username) {
      return res.status(400).json({ error: 'Username cannot be empty' });
    }

    // GitHub usernames are max 39 characters
    if (username.length > 39) {
      return res.status(400).json({ error: 'Username too long' });
    }

    // Match GitHub username requirements: alphanumeric and single hyphens, no trailing/leading hyphen
    const githubUsernameRegex = /^[a-z\d](?:[a-z\d]|-){0,38}$/i;
    if (!githubUsernameRegex.test(username)) {
      return res.status(400).json({ error: 'Invalid GitHub username format' });
    }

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
    if (error instanceof GitHubAPIError) {
      console.error(`[API ERROR] GitHub service returned error status ${error.status}: ${error.message}`);
      return res.status(error.status).json({ error: error.message });
    }
    
    console.error(`[SYSTEM ERROR] Unhandled system error:`, error.message);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  console.log(`CORS allowed for client: ${clientUrl}`);
});
