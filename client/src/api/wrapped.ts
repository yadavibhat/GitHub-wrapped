import type { NormalizedGitHubData } from '../types';

const API_BASE = 'http://localhost:3000/api';

/**
 * Sends a username to the backend wrapped route to fetch normalized github data.
 */
export async function fetchGitHubWrapped(username: string): Promise<NormalizedGitHubData> {
  const response = await fetch(`${API_BASE}/wrapped`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Request failed with status ${response.status}`);
  }

  return response.json();
}
