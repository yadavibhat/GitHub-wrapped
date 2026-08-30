import { useState } from 'react';
import { fetchBattle } from '../api/battle';
import type { BattleResult } from '../types';

/**
 * Custom React hook to call the Battle backend and manage loading, error, and result state.
 */
export function useBattle() {
  const [data, setData] = useState<BattleResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startBattle = async (usernameA: string, usernameB: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchBattle(usernameA, usernameB);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch Battle data');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };

  return {
    data,
    loading,
    error,
    startBattle,
    reset,
  };
}
