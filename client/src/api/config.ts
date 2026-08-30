/**
 * Shared API configuration.
 * Uses VITE_API_BASE env var if provided, or falls back to relative /api in production (e.g. Vercel)
 * and http://localhost:3000/api in development.
 * Never exposes GitHub tokens or Groq API keys — those stay server-side.
 */
export const API_BASE =
  import.meta.env.VITE_API_BASE ||
  (import.meta.env.PROD ? '/api' : 'http://localhost:3000/api');
