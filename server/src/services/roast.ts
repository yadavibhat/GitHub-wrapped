import { DeveloperStats, RoastResult } from '../types/index.js';

export class RoastService {
  /**
   * Generates a roast and personality breakdown based on developer stats.
   * Currently returns a structured stub pending LLM integration in later batches.
   */
  async generateRoast(stats: DeveloperStats): Promise<RoastResult> {
    const roast = `Wow, ${stats.totalStars} stars? Try harder. You spent most of your year coding in ${stats.mostUsedLanguage}. We hope you like brackets.`;
    const personality = `The ${stats.mostUsedLanguage} Enthusiast`;

    return {
      roast,
      personality
    };
  }
}

export const roastService = new RoastService();
