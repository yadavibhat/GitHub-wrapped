import { GitHubUserProfile, GitHubRepository, GitHubEvent, NormalizedGitHubData } from '../types/github.js';

export class GitHubAPIError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'GitHubAPIError';
  }
}

// Helper function to make authenticated fetches with timeouts
async function githubFetch<T>(url: string, timeoutMs = 10000): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const headers: Record<string, string> = {
    'Accept': 'application/vnd.github+json',
    'User-Agent': 'github-wrapped-app',
    'X-GitHub-Api-Version': '2022-11-28'
  };

  const token = process.env.GITHUB_TOKEN;
  if (token) {
    // Standard Authorization header for GitHub Personal Access Tokens
    headers['Authorization'] = `token ${token}`;
  }

  try {
    const response = await fetch(url, {
      headers,
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const status = response.status;
      if (status === 404) {
        throw new GitHubAPIError(404, 'GitHub user not found');
      }
      if (status === 403 || status === 429) {
        throw new GitHubAPIError(429, 'GitHub rate limit exceeded');
      }
      if (status >= 500) {
        throw new GitHubAPIError(502, 'GitHub server error');
      }
      throw new GitHubAPIError(status, `GitHub API error: ${response.statusText}`);
    }

    return await response.json() as T;
  } catch (error: any) {
    clearTimeout(timeoutId);

    if (error.name === 'AbortError') {
      throw new GitHubAPIError(502, 'GitHub request timed out');
    }
    if (error instanceof GitHubAPIError) {
      throw error;
    }
    // Network failures map to 502 Bad Gateway
    throw new GitHubAPIError(502, error.message || 'GitHub network connection error');
  }
}

// Fetch up to 3 pages (300 repositories) of public repos
async function fetchRepositories(username: string): Promise<GitHubRepository[]> {
  const repos: GitHubRepository[] = [];
  let page = 1;
  const perPage = 100;
  const maxPages = 3;

  while (page <= maxPages) {
    const url = `https://api.github.com/users/${username}/repos?per_page=${perPage}&page=${page}&sort=updated`;
    const pageRepos = await githubFetch<any[]>(url);

    if (!pageRepos || pageRepos.length === 0) break;

    for (const repo of pageRepos) {
      repos.push({
        name: repo.name,
        owner: repo.owner.login,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        size: repo.size,
        created_at: repo.created_at,
        updated_at: repo.updated_at
      });
    }

    if (pageRepos.length < perPage) break;
    page++;
  }

  return repos;
}

// Fetch up to 3 pages (300 events) of public events
async function fetchEvents(username: string): Promise<GitHubEvent[]> {
  const events: GitHubEvent[] = [];
  let page = 1;
  const perPage = 100;
  const maxPages = 3;

  while (page <= maxPages) {
    const url = `https://api.github.com/users/${username}/events/public?per_page=${perPage}&page=${page}`;
    const pageEvents = await githubFetch<any[]>(url);

    if (!pageEvents || pageEvents.length === 0) break;

    for (const event of pageEvents) {
      events.push({
        id: event.id,
        type: event.type,
        actor: {
          login: event.actor.login
        },
        repo: {
          id: event.repo.id,
          name: event.repo.name,
          url: event.repo.url
        },
        payload: {
          commits: event.payload?.commits?.map((c: any) => ({
            sha: c.sha,
            message: c.message,
            author: c.author
          })),
          action: event.payload?.action,
          ref: event.payload?.ref,
          ref_type: event.payload?.ref_type,
          description: event.payload?.description
        },
        public: event.public,
        created_at: event.created_at
      });
    }

    if (pageEvents.length < perPage) break;
    page++;
  }

  return events;
}

export class GitHubService {
  /**
   * Fetches and normalizes all required GitHub data for a user.
   * Throws GitHubAPIError on errors.
   */
  async getUserData(username: string): Promise<NormalizedGitHubData> {
    const cleanUsername = encodeURIComponent(username.trim());

    // 1. Fetch user profile first (confirms existence)
    const profileData = await githubFetch<any>(`https://api.github.com/users/${cleanUsername}`);

    const profile: GitHubUserProfile = {
      login: profileData.login,
      name: profileData.name,
      avatar_url: profileData.avatar_url,
      bio: profileData.bio,
      public_repos: profileData.public_repos,
      followers: profileData.followers,
      following: profileData.following,
      created_at: profileData.created_at
    };

    // 2. Fetch public repos and events in parallel
    const [repositories, events] = await Promise.all([
      fetchRepositories(cleanUsername),
      fetchEvents(cleanUsername)
    ]);

    return {
      profile,
      repositories,
      events
    };
  }
}

export const gitHubService = new GitHubService();
