export interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepository {
  name: string;
  owner: string;
  stars: number;
  forks: number;
  language: string | null;
  size: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubEvent {
  id: string;
  type: string;
  actor: {
    login: string;
  };
  repo: {
    id: number;
    name: string;
    url: string;
  };
  payload: any;
  public: boolean;
  created_at: string;
}

export interface NormalizedGitHubData {
  profile: GitHubUserProfile;
  repositories: GitHubRepository[];
  events: GitHubEvent[];
}

export interface ProductivityStats {
  totalCommits: number;
  linesAdded: number | null;
  linesDeleted: number | null;
  netLines: number | null;
  activeRepositories: number;
  activeDays: number;
}

export interface TimeStats {
  mostActiveHour: number | null;
  mostActiveDay: number | null;
  nightCommitPercentage: number;
  threeAMCommitter: boolean;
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
  starredButAbandoned: string | null;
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
  score: number;
  type: string;
}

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

export interface WrappedResult extends NormalizedGitHubData {
  stats: DeveloperStats;
  slides: SlideCandidate[];
  personality: DeveloperPersonality;
  roast: RoastResult;
}
