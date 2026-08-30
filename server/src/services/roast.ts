import { DeveloperStats, RoastResult } from '../types/index.js';

export class RoastService {
  /**
   * Generates a roast and personality breakdown based on developer stats.
   * Currently returns a structured stub pending LLM integration in later batches.
   */
  async generateRoast(stats: DeveloperStats): Promise<RoastResult> {
    const topWord = stats.language.topCommitWord || 'code';
    const activeRepos = stats.productivity.activeRepositories;
    const roast = `Wow, ${activeRepos} active repositories? Try harder. Your favorite word in commits was "${topWord}". We hope you like brackets.`;
    const personality = `The "${topWord}" Enthusiast`;

    return {
      roast,
      personality
    };
  }
}

export const roastService = new RoastService();
