import type { BattleResult } from '../types';
import { API_BASE } from './config';

/**
 * Sends two usernames to the battle endpoint to get a head-to-head comparison.
 */
export async function fetchBattle(usernameA: string, usernameB: string): Promise<BattleResult> {
  const response = await fetch(`${API_BASE}/battle`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ usernameA, usernameB }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData?.error?.message || `Battle request failed with status ${response.status}`;
    throw new Error(message);
  }

  return response.json();
}
