/**
 * Shared API configuration.
 * Uses VITE_API_BASE env var in production, falls back to localhost for development.
 * Never exposes GitHub tokens or Groq API keys — those stay server-side.
 */
export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api';
