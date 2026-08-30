import { NormalizedGitHubData, DeveloperStats } from '../types/index.js';

export class StatsService {
  /**
   * Generates deterministic statistics from normalized GitHub data.
   */
  calculateStats(data: NormalizedGitHubData): DeveloperStats {
    let totalStars = 0;
    let totalForks = 0;
    const languages: Record<string, number> = {};

    for (const repo of data.repositories) {
      totalStars += repo.stars;
      totalForks += repo.forks;
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1;
      }
    }

    // Find the most used language
    let mostUsedLanguage = 'None';
    let maxCount = 0;
    for (const [lang, count] of Object.entries(languages)) {
      if (count > maxCount) {
        maxCount = count;
        mostUsedLanguage = lang;
      }
    }

    // Rough estimate of commits based on public events
    let commitsCount = 0;
    for (const event of data.events) {
      if (event.type === 'PushEvent' && event.payload?.commits) {
        commitsCount += event.payload.commits.length;
      }
    }

    return {
      totalStars,
      totalForks,
      mostUsedLanguage,
      commitsCount
    };
  }
}

export const statsService = new StatsService();
