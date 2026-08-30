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

export interface DeveloperStats {
  totalStars: number;
  totalForks: number;
  mostUsedLanguage: string;
  commitsCount: number;
}

export interface RoastResult {
  roast: string;
  personality: string;
}

export interface WrappedResult extends NormalizedGitHubData {
  stats?: DeveloperStats;
  roast?: RoastResult;
}
