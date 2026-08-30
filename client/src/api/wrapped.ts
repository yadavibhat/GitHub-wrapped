import type { WrappedResult } from '../types';
import { API_BASE } from './config';

/**
 * Sends a username to the backend wrapped route to fetch normalized github data.
 */
export async function fetchGitHubWrapped(username: string): Promise<WrappedResult> {
  const response = await fetch(`${API_BASE}/wrapped`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData?.error?.message || errorData?.error || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return response.json();
}
