import { statsService } from '../src/services/stats.js';
import { NormalizedGitHubData } from '../src/types/index.js';

console.log('Running backend statistics test...');

const mockData: NormalizedGitHubData = {
  profile: {
    login: 'testuser',
    name: 'Test User',
    avatar_url: 'https://avatar.url',
    bio: 'Test Bio',
    public_repos: 2,
    followers: 10,
    following: 5,
    created_at: '2020-01-01T00:00:00Z'
  },
  repositories: [
    {
      name: 'repo1',
      owner: 'testuser',
      stars: 5,
      forks: 2,
      language: 'TypeScript',
      size: 100,
      created_at: '2020-01-01T00:00:00Z',
      updated_at: '2020-01-02T00:00:00Z'
    },
    {
      name: 'repo2',
      owner: 'testuser',
      stars: 10,
      forks: 3,
      language: 'JavaScript',
      size: 200,
      created_at: '2020-01-02T00:00:00Z',
      updated_at: '2020-01-03T00:00:00Z'
    }
  ],
  events: []
};

const stats = statsService.calculateStats(mockData);

if (stats.totalStars !== 15) {
  console.error('Test Failed: Expected 15 stars, got', stats.totalStars);
  process.exit(1);
}

if (stats.totalForks !== 5) {
  console.error('Test Failed: Expected 5 forks, got', stats.totalForks);
  process.exit(1);
}

console.log('Backend statistics test PASSED!');
