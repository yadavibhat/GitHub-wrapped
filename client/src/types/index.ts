export interface DeveloperPersonality {
  type: 'CHAOS ENGINEER' | 'NIGHT OWL' | 'COMMIT MACHINE' | 'BUG WHISPERER' | 'THE PERFECTIONIST' | 'INFRASTRUCTURE ENTHUSIAST' | 'THE "FINAL_FINAL" DEVELOPER' | 'STEADY BUILDER';
  description: string;
  redFlag: string;
  greenFlag: string;
}

export interface RoastResult {
  slides: Array<{ statKey: string; headline: string; roast: string }>;
  verdict: string;
  personalityLine: string;
  redFlagLine: string;
  greenFlagLine: string;
}

export interface WrappedResult {
  profile: {
    username: string;
    displayName: string;
    avatarUrl: string;
  };
  stats: {
    totalCommits: number;
    linesAdded: number;
    linesDeleted: number;
    netLines: number;
    mostActiveHour: number | null;
    mostActiveDay: string | null;
    nightCommitPercentage: number;
    topCommitWord: string | null;
    bugsFixed: number;
    reverts: number;
  };
  personality: DeveloperPersonality;
  roast: RoastResult;
  meta: {
    cached: boolean;
    generatedAt: string;
    durationMs: number;
  };
}

// --- Battle Mode Types ---

export interface BattleCategoryResult {
  name: string;
  winner: 'A' | 'B' | 'Tie';
  valueA: number;
  valueB: number;
}

export interface BattleOutcome {
  winner: 'A' | 'B' | 'Tie';
  categories: BattleCategoryResult[];
  verdict: string;
}

export interface BattleResult {
  playerA: WrappedResult;
  playerB: WrappedResult;
  battle: BattleOutcome;
  meta: {
    cached: boolean;
    generatedAt: string;
    durationMs: number;
  };
}
