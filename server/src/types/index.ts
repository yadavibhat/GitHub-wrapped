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
  payload: {
    commits?: Array<{
      sha: string;
      message: string;
      author: {
        name: string;
        email: string;
      };
    }>;
    action?: string;
    ref?: string;
    ref_type?: string;
    description?: string;
  };
  public: boolean;
  created_at: string;
}

export interface NormalizedGitHubData {
  profile: GitHubUserProfile;
  repositories: GitHubRepository[];
  events: GitHubEvent[];
}

export interface DeveloperStats {
  // Statistics computed from raw data
  totalStars: number;
  totalForks: number;
  mostUsedLanguage: string;
  commitsCount: number;
  // placeholder for further statistics
}

export interface RoastResult {
  roast: string;
  personality: string;
}
