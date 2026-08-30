# GitHub Wrapped

**Turn your GitHub activity into a playful, shareable, story-style reveal.**

## Problem

Developers have GitHub statistics, but raw developer activity is boring and difficult to share.

## Solution

GitHub Wrapped turns public GitHub activity into a playful, personalized, story-style reveal — complete with developer personality types, savage roasts, head-to-head battles, and exportable summary cards.

## How It Works

1. User enters a GitHub username
2. Server fetches public GitHub data (profile, repos, events)
3. Deterministic stats engine calculates metrics (commits, night owl %, bugs fixed, etc.)
4. Personality engine classifies a playful developer archetype
5. One LLM call (Groq/Llama) turns the facts into a roast
6. React renders the animated Wrapped story experience
7. User can export the final card as PNG or battle another developer

## Architecture

```
React (Vite + TailwindCSS)
    ↓
Express API Server
    ↓
GitHub REST API → Stats Engine → Personality Engine → Groq/Llama LLM
    ↓
Wrapped UI (Story Slides → Summary Card → Battle Mode)
```

## Features

- **Story-style reveal**: 5–7 animated full-screen slides with stats and roasts
- **Developer personality types**: 8 archetypes (Chaos Engineer, Night Owl, Commit Machine, etc.)
- **Red flag / Green flag**: Playful character assessment
- **Battle Mode**: Head-to-head comparison of two developers with deterministic category scoring
- **Crowd Mode**: Leaderboard for up to 5 developers, partial failures handled gracefully
- **PNG Export**: Download a shareable summary card (1080×1350)
- **Deterministic fallbacks**: App works even when LLM is unavailable
- **In-memory caching**: 10-minute TTL, shared across wrapped/battle/crowd endpoints
- **Demo prewarm**: Pre-cache known usernames for demo day

## Setup

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your GitHub token and Groq API key

# Start development servers (client + server)
npm start
```

The client runs at `http://localhost:5173` and the server at `http://localhost:3000`.

For the Stitch design variant, visit `http://localhost:5173/?mode=stitch`.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 3000) |
| `CLIENT_URL` | No | CORS origin (default: http://localhost:5173) |
| `GITHUB_TOKEN` | Yes | GitHub Personal Access Token for API access |
| `GROQ_API_KEY` | Yes | Groq API key for LLM roast generation |
| `DEMO_USERNAMES` | No | Comma-separated usernames for prewarm script |

**Never commit real secrets.** The `.env` file is gitignored.

## API

### `GET /api/health`
Returns `{ "status": "ok" }`.

### `POST /api/wrapped`
Generate a Wrapped result for a single user.

**Request:**
```json
{ "username": "octocat" }
```

**Response:** Profile, stats, personality, roast slides, verdict, and metadata.

### `POST /api/battle`
Compare two developers head-to-head.

**Request:**
```json
{ "usernameA": "octocat", "usernameB": "torvalds" }
```

**Response:** Both player results + battle outcome with category winners and verdict.

### `POST /api/crowd`
Generate a ranked leaderboard for up to 5 developers.

**Request:**
```json
{ "usernames": ["octocat", "torvalds", "gaearon"] }
```

**Response:** Ranked leaderboard, partial failures reported without crashing the rest.

## Design Decisions

- **No database**: All results are computed on-the-fly and cached in memory. Hackathon-appropriate simplicity.
- **Deterministic statistics**: Every number shown to the user is traceable to GitHub API data. No fabricated metrics.
- **One LLM call per user**: The LLM only generates copy (roast text). Statistics and personality are computed deterministically.
- **Server-side GitHub token**: The frontend never touches GitHub directly. No API keys in the browser.
- **In-memory caching**: 10-minute TTL prevents redundant API calls. Cache is shared between `/api/wrapped` and `/api/battle`.
- **Graceful fallbacks**: If the LLM fails, a deterministic fallback generates usable (if less funny) content. If GitHub is down, friendly error messages are shown.

## Limitations

- **GitHub Events API**: Only returns the most recent 300 public events (~90 days). Stats may undercount for very active developers.
- **Commit counts**: Based on PushEvent data, not the full commit history. Fork/private activity is excluded.
- **Lines added/deleted**: Not available from the Events API — shown as 0 in the current implementation.
- **Rate limits**: GitHub API has rate limits (5,000/hour authenticated). The cache mitigates this for repeated requests.

## Demo Flow (for Judges)

1. Open `http://localhost:5173/?mode=stitch`
2. Enter a GitHub username (e.g., `octocat`)
3. Watch the animated story reveal (5–7 slides)
4. See the personality type, red flag, green flag
5. View the final summary card
6. Click **Battle Mode** to compare two developers
7. Enter two usernames and watch the stats battle
8. Click **Rematch** or **Return to Wrapped**

### Prewarm for Demo

```bash
cd server
DEMO_USERNAMES=octocat,torvalds npx tsx scripts/prewarm.ts
```

This pre-caches the usernames so the demo loads instantly.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, TailwindCSS, html-to-image |
| Backend | Express, TypeScript, Node.js |
| LLM | Groq API (Llama 3) |
| Data | GitHub REST API v3 |
| Cache | In-memory (Map + TTL) |

## License

MIT
