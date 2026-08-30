export interface ProductivityStats {
  totalCommits: number;
  linesAdded: number | null; // unavailable due to API constraints
  linesDeleted: number | null; // unavailable due to API constraints
  netLines: number | null; // unavailable due to API constraints
  activeRepositories: number;
  activeDays: number;
}

export interface TimeStats {
  mostActiveHour: number | null; // 0-23 UTC
  mostActiveDay: number | null; // 0-6 UTC (0 = Sunday)
  nightCommitPercentage: number; // commits/events between 22:00 and 06:00 UTC
  threeAMCommitter: boolean; // commits/events between 03:00 and 04:00 UTC
}

export interface LanguageStats {
  topCommitWord: string | null;
  longestCommitMessage: string | null;
}

export interface BugStats {
  bugsFixed: number;
  bugRelatedCommits: number;
  reverts: number;
  hotfixes: number;
}

export interface FunnyStats {
  mostDangerousCommit: {
    message: string;
    sha: string | null;
    reason: string;
  } | null;
  mostSuspiciousCommitMessage: string | null;
  overengineeringScore: {
    score: number;
    explanation: string;
  };
  starredButAbandoned: string | null; // unavailable due to API constraints
  finalCommitsCount: number;
}

export interface DeveloperStats {
  productivity: ProductivityStats;
  time: TimeStats;
  language: LanguageStats;
  bug: BugStats;
  funny: FunnyStats;
}

export interface SlideCandidate {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  score: number; // Shareability score
  type: string; // slide type identifier
}

export interface RoastResult {
  slides: Array<{ statKey: string; headline: string; roast: string }>;
  verdict: string;
  personalityLine: string;
  redFlagLine: string;
  greenFlagLine: string;
}

export interface DeveloperPersonality {
  type: 'CHAOS ENGINEER' | 'NIGHT OWL' | 'COMMIT MACHINE' | 'BUG WHISPERER' | 'THE PERFECTIONIST' | 'INFRASTRUCTURE ENTHUSIAST' | 'THE "FINAL_FINAL" DEVELOPER' | 'STEADY BUILDER';
  description: string;
  redFlag: string;
  greenFlag: string;
}

export interface WrappedResponse {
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
