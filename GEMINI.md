# Product Rules for GitHub Wrapped MVP

These rules must be adhered to at all times when developing the GitHub Wrapped MVP.

## Rules

- **Single Username MVP**: The MVP must support one username end-to-end.
- **Deterministic Statistics**: Every statistic shown to the user must be deterministic and traceable to GitHub data.
- **LLM Copy Generation**: The LLM must only generate roast/personality copy from supplied statistics.
- **No Direct GitHub Calls from Frontend**: The frontend must never call GitHub directly.
- **Server-Side Credentials**: GitHub credentials and Groq credentials must remain server-side.
- **No Database**: No database is required for MVP.
- **In-Memory Cache**: Use an in-memory cache with a short TTL.
- **No Authentication or Persistent History**: Do not add authentication, accounts, payments, social graphs, or persistent history before the core demo works.
- **Story/Reveal Experience**: The entire experience should feel like a story/reveal, not an analytics dashboard.
- **External Failure Fallbacks**: Every external failure must have a user-friendly fallback.
