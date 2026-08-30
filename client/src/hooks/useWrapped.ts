import { useState } from 'react';
import { fetchGitHubWrapped } from '../api/wrapped';
import type { NormalizedGitHubData } from '../types';

/**
 * Custom React hook to call the Wrapped backend and manage loading, error, and response data state.
 */
export function useWrapped() {
  const [data, setData] = useState<NormalizedGitHubData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getWrapped = async (username: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchGitHubWrapped(username);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch Wrapped data');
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
    getWrapped,
    reset,
  };
}
