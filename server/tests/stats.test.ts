import { statsService } from '../src/services/stats.js';
import { NormalizedGitHubData } from '../src/types/index.js';

console.log('Starting StatsService deterministic unit assertions...');

const mockData: NormalizedGitHubData = {
  profile: {
    login: 'testcoder',
    name: 'Test Coder',
    avatar_url: 'https://avatar.url',
    bio: 'Code test bio',
    public_repos: 3,
    followers: 15,
    following: 10,
    created_at: '2021-01-01T00:00:00Z'
  },
  repositories: [
    {
      name: 'config-infra-deploy',
      owner: 'testcoder',
      stars: 12,
      forks: 4,
      language: 'YAML',
      size: 50,
      created_at: '2021-01-01T00:00:00Z',
      updated_at: '2026-08-01T12:00:00Z'
    },
    {
      name: 'yolo-app',
      owner: 'testcoder',
      stars: 100,
      forks: 20,
      language: 'TypeScript',
      size: 1500,
      created_at: '2022-06-01T00:00:00Z',
      updated_at: '2026-08-25T12:00:00Z'
    },
    {
      name: 'dockerfiles-setup',
      owner: 'testcoder',
      stars: 0,
      forks: 0,
      language: 'Dockerfile',
      size: 10,
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2026-08-29T12:00:00Z'
    }
  ],
  events: [
    {
      id: 'e1',
      type: 'PushEvent',
      actor: { login: 'testcoder' },
      repo: { id: 1, name: 'testcoder/yolo-app', url: '' },
      payload: {
        commits: [
          { sha: 'sha1', message: 'fix login bug and solve issue 22', author: { name: '', email: '' } },
          { sha: 'sha2', message: 'revert previous button layout changes', author: { name: '', email: '' } },
          { sha: 'sha3', message: 'force bypass key validation checks', author: { name: '', email: '' } }
        ]
      },
      public: true,
      created_at: '2026-08-30T03:30:00Z' // 3:30 AM UTC -> 3AM Committer & Night OWL
    },
    {
      id: 'e2',
      type: 'PushEvent',
      actor: { login: 'testcoder' },
      repo: { id: 1, name: 'testcoder/yolo-app', url: '' },
      payload: {
        commits: [
          { sha: 'sha4', message: 'hotfix database pool lock crash', author: { name: '', email: '' } },
          { sha: 'sha5', message: 'just works: patch and clean build', author: { name: '', email: '' } }
        ]
      },
      public: true,
      created_at: '2026-08-30T23:15:00Z' // 11:15 PM UTC -> Night OWL
    }
  ]
};

const stats = statsService.calculateStats(mockData);

// 1. Productivity Assertions
if (stats.productivity.totalCommits !== 5) {
  console.error('FAIL: totalCommits should be 5, got', stats.productivity.totalCommits);
  process.exit(1);
}
if (stats.productivity.activeRepositories !== 3) {
  console.error('FAIL: activeRepositories should be 3, got', stats.productivity.activeRepositories);
  process.exit(1);
}
if (stats.productivity.activeDays !== 1) {
  console.error('FAIL: activeDays should be 1, got', stats.productivity.activeDays);
  process.exit(1);
}

// 2. Time Assertions
if (stats.time.threeAMCommitter !== true) {
  console.error('FAIL: threeAMCommitter should be true');
  process.exit(1);
}
// Commits are: 3 at 03:00, 2 at 23:00. Total timestamps: 10 (5 commits + 2 events + 3 duplicate date events... wait, we filter timestamp array. In our service code, it counts ts from events and commits)
// Night owl check: hour 3 is night (3 < 6), hour 23 is night (23 >= 22). All commits/events are night.
if (stats.time.nightCommitPercentage !== 100) {
  console.error('FAIL: nightCommitPercentage should be 100%, got', stats.time.nightCommitPercentage);
  process.exit(1);
}

// 3. Language & Word Assertions
// Commit messages:
// 'fix login bug and solve issue 22' -> words: login, solve
// 'revert previous button layout changes' -> words: previous, button, layout, changes
// 'force bypass key validation checks' -> words: force, bypass, validation, checks
// 'hotfix database pool lock crash' -> words: database, pool, lock
// 'just works: patch and clean build' -> words: patch, clean, build
// Top word should be determined alphabetically since all have frequency 1. Let's see: 'bug' is alphabetically first of those words!
if (stats.language.topCommitWord !== 'bug') {
  console.error('FAIL: topCommitWord should be "bug", got', stats.language.topCommitWord);
  process.exit(1);
}

// 4. Bug & Chaos Keyword Assertions
if (stats.bug.bugsFixed !== 2) { // fix, patch
  console.error('FAIL: bugsFixed should be 2, got', stats.bug.bugsFixed);
  process.exit(1);
}
if (stats.bug.reverts !== 1) { // revert
  console.error('FAIL: reverts should be 1, got', stats.bug.reverts);
  process.exit(1);
}
if (stats.bug.hotfixes !== 1) { // hotfix
  console.error('FAIL: hotfixes should be 1, got', stats.bug.hotfixes);
  process.exit(1);
}

// 5. Dangerous & Suspicious Commits
if (!stats.funny.mostDangerousCommit) {
  console.error('FAIL: mostDangerousCommit should not be null');
  process.exit(1);
}
if (stats.funny.mostDangerousCommit.message !== 'force bypass key validation checks') {
  console.error('FAIL: mostDangerousCommit message mismatch, got', stats.funny.mostDangerousCommit.message);
  process.exit(1);
}
if (stats.funny.mostSuspiciousCommitMessage !== 'just works: patch and clean build') {
  console.error('FAIL: mostSuspiciousCommitMessage mismatch, got', stats.funny.mostSuspiciousCommitMessage);
  process.exit(1);
}

// 6. Overengineering Assertions
// 3 repositories:
// - config-infra-deploy: YAML (infra language, name keyword) -> score signals.
// - yolo-app: TypeScript (not infra, no keyword)
// - dockerfiles-setup: Dockerfile (infra language, setup keyword) -> score signals.
// Overengineering score calculation should be greater than 0
if (stats.funny.overengineeringScore.score <= 0) {
  console.error('FAIL: overengineering score should be > 0, got', stats.funny.overengineeringScore.score);
  process.exit(1);
}

// 7. Slide Candidates Verification
const slides = statsService.generateSlides(stats);
if (slides.length !== 6) {
  console.error('FAIL: should return exactly 6 slides, got', slides.length);
  process.exit(1);
}

console.log('SUCCESS: All StatsService deterministic unit assertions PASSED!');
