import { NormalizedGitHubData } from '../types/index.js';
import { DeveloperStats, SlideCandidate } from '../types/stats.js';

const STOPWORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'if', 'then', 'else', 'for', 'to', 'in', 'on', 'at', 'by', 
  'from', 'with', 'about', 'as', 'of', 'this', 'that', 'these', 'those', 'it', 'its', 'is', 'are', 
  'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'i', 'me', 'my', 
  'we', 'us', 'our', 'you', 'your', 'he', 'him', 'his', 'she', 'her', 'they', 'them', 'their', 'up', 
  'down', 'out', 'off', 'over', 'under', 'again', 'further', 'once', 'here', 'there', 'when', 'where', 
  'why', 'how', 'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 
  'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very', 's', 't', 'can', 'will', 'just', 
  'should', 'now', 'via', 'update', 'commit', 'git', 'merge', 'branch', 'pull', 'request'
]);

export class StatsService {
  /**
   * Transforms raw user normalized data into deterministic stats.
   */
  calculateStats(data: NormalizedGitHubData): DeveloperStats {
    // --- 1. Exctract commits and events ---
    const events = data.events;
    const repos = data.repositories;

    // Collate all commit messages
    const commits: Array<{ message: string; sha: string | null; date: string }> = [];
    for (const event of events) {
      if (event.type === 'PushEvent' && event.payload?.commits) {
        for (const commit of event.payload.commits) {
          commits.push({
            message: commit.message,
            sha: commit.sha,
            date: event.created_at
          });
        }
      }
    }

    // --- 2. PRODUCTIVITY STATS ---
    const totalCommits = commits.length;

    // Active repos (updated within the last 365 days)
    const activeRepositories = repos.filter(repo => {
      const updatedAt = new Date(repo.updated_at).getTime();
      const oneYearAgo = Date.now() - 365 * 24 * 60 * 60 * 1000;
      return updatedAt > oneYearAgo;
    }).length;

    // Unique active days in UTC
    const uniqueDays = new Set<string>();
    for (const event of events) {
      if (event.created_at) {
        const utcDateStr = new Date(event.created_at).toISOString().split('T')[0];
        uniqueDays.add(utcDateStr);
      }
    }
    const activeDays = uniqueDays.size;

    // --- 3. TIME STATS ---
    const hoursCount = new Array(24).fill(0);
    const daysCount = new Array(7).fill(0);
    let nightCommits = 0;
    let threeAMCommits = 0;

    const allActivityTimestamps = [
      ...events.map(e => e.created_at),
      ...commits.map(c => c.date)
    ].filter(Boolean);

    for (const ts of allActivityTimestamps) {
      const date = new Date(ts);
      const hour = date.getUTCHours();
      const day = date.getUTCDay();

      hoursCount[hour]++;
      daysCount[day]++;

      // Night commits: 10 PM (22:00) to 6 AM (06:00) UTC
      if (hour >= 22 || hour < 6) {
        nightCommits++;
      }

      // 3 AM Commits: 3 AM (03:00) to 4 AM (04:00) UTC
      if (hour === 3) {
        threeAMCommits++;
      }
    }

    let mostActiveHour: number | null = null;
    let maxHourCount = 0;
    for (let h = 0; h < 24; h++) {
      if (hoursCount[h] > maxHourCount) {
        maxHourCount = hoursCount[h];
        mostActiveHour = h;
      }
    }

    let mostActiveDay: number | null = null;
    let maxDayCount = 0;
    for (let d = 0; d < 7; d++) {
      if (daysCount[d] > maxDayCount) {
        maxDayCount = daysCount[d];
        mostActiveDay = d;
      }
    }

    const totalTimestamps = allActivityTimestamps.length;
    const nightCommitPercentage = totalTimestamps > 0 
      ? Math.round((nightCommits / totalTimestamps) * 100) 
      : 0;
    const threeAMCommitter = threeAMCommits > 0;

    // --- 4. LANGUAGE STATS ---
    let topCommitWord: string | null = null;
    let longestCommitMessage: string | null = null;
    const wordCounts: Record<string, number> = {};

    for (const commit of commits) {
      const msg = commit.message;
      if (!longestCommitMessage || msg.length > longestCommitMessage.length) {
        longestCommitMessage = msg;
      }

      // Parse words
      const words = msg
        .toLowerCase()
        .replace(/[^a-zA-Z\s]/g, ' ')
        .split(/\s+/)
        .filter(w => w.length > 2 && !STOPWORDS.has(w));

      for (const word of words) {
        wordCounts[word] = (wordCounts[word] || 0) + 1;
      }
    }

    // Find top word with deterministic tie breaking (alphabetical)
    let maxWordCount = 0;
    for (const [word, count] of Object.entries(wordCounts)) {
      if (count > maxWordCount) {
        maxWordCount = count;
        topCommitWord = word;
      } else if (count === maxWordCount && topCommitWord) {
        if (word < topCommitWord) {
          topCommitWord = word;
        }
      }
    }

    // --- 5. BUG & CHAOS STATS ---
    let bugsFixed = 0;
    let bugRelatedCommits = 0;
    let reverts = 0;
    let hotfixes = 0;

    const bugRegex = /\b(bug|error|crash|issue|fail|exception)\b/i;
    const fixRegex = /\b(fix|resolve|close|patch|fixed|resolving|closes|fixes)\b/i;
    const revertRegex = /\b(revert|rollback|undo)\b/i;
    const hotfixRegex = /\b(hotfix|quickfix|emergency)\b/i;

    for (const commit of commits) {
      const msg = commit.message;
      if (bugRegex.test(msg)) {
        bugRelatedCommits++;
      }
      if (fixRegex.test(msg)) {
        bugsFixed++;
      }
      if (revertRegex.test(msg)) {
        reverts++;
      }
      if (hotfixRegex.test(msg)) {
        hotfixes++;
      }
    }

    // --- 6. FUNNY STATS ---
    let mostDangerousCommit: { message: string; sha: string | null; reason: string } | null = null;
    let mostSuspiciousCommitMessage: string | null = null;

    const dangerousRegex = /\b(force|bypass|skip|ignore|temp|hack|break|emergency|yolo)\b/i;
    const suspiciousRegex = /\b(just works|don't ask|please work|fix again|works on my machine|magic)\b/i;

    for (const commit of commits) {
      const msg = commit.message;
      if (dangerousRegex.test(msg) && !mostDangerousCommit) {
        mostDangerousCommit = {
          message: msg,
          sha: commit.sha,
          reason: 'Utilized bypass/force/temp key phrases indicating potential hazard.'
        };
      }
      if (suspiciousRegex.test(msg) && !mostSuspiciousCommitMessage) {
        mostSuspiciousCommitMessage = msg;
      }
    }

    // Count "final_final" commits
    let finalCommitsCount = 0;
    const finalRegex = /\b(final|last|real|now|fixed|checkin|prod)\b/i;
    for (const commit of commits) {
      if (finalRegex.test(commit.message)) {
        finalCommitsCount++;
      }
    }

    // Overengineering heuristic
    let configFilesCount = 0;
    let configRepoKeywordCount = 0;
    const infraLanguages = ['hcl', 'yaml', 'dockerfile', 'makefile', 'shell'];

    for (const repo of repos) {
      if (repo.language && infraLanguages.includes(repo.language.toLowerCase())) {
        configFilesCount++;
      }
      if (/(config|infra|deploy|setup|boilerplate|template)/i.test(repo.name)) {
        configRepoKeywordCount++;
      }
    }

    // Transparent calculation
    const totalRepos = repos.length;
    const rawOverengineeringScore = totalRepos > 0
      ? Math.min(100, Math.round(((configFilesCount * 2.5 + configRepoKeywordCount * 3.5) / totalRepos) * 100))
      : 0;

    let overengineeringExplanation = 'Very low infrastructure setup detected. Plain code developer.';
    if (rawOverengineeringScore > 60) {
      overengineeringExplanation = 'Heavy configuration boilerplate detected. More setups than software code.';
    } else if (rawOverengineeringScore > 25) {
      overengineeringExplanation = 'Standard cloud deployment integration files present.';
    }

    return {
      productivity: {
        totalCommits,
        linesAdded: null,
        linesDeleted: null,
        netLines: null,
        activeRepositories,
        activeDays
      },
      time: {
        mostActiveHour,
        mostActiveDay,
        nightCommitPercentage,
        threeAMCommitter
      },
      language: {
        topCommitWord,
        longestCommitMessage
      },
      bug: {
        bugsFixed,
        bugRelatedCommits,
        reverts,
        hotfixes
      },
      funny: {
        mostDangerousCommit,
        mostSuspiciousCommitMessage,
        overengineeringScore: {
          score: rawOverengineeringScore,
          explanation: overengineeringExplanation
        },
        starredButAbandoned: null,
        finalCommitsCount
      }
    };
  }

  /**
   * Ranks slides based on interest factors and returns the top 6 candidate slides.
   */
  generateSlides(stats: DeveloperStats): SlideCandidate[] {
    const candidates: SlideCandidate[] = [];

    // Slide 1: General commits overview
    const commitCount = stats.productivity.totalCommits;
    candidates.push({
      id: 'commits',
      title: 'Code Machine',
      subtitle: 'Commit Frequency',
      description: `You published ${commitCount} commits across your active projects recently.`,
      score: commitCount > 200 ? 95 : commitCount > 50 ? 70 : 45,
      type: 'productivity'
    });

    // Slide 2: Active days slide
    const activeDays = stats.productivity.activeDays;
    candidates.push({
      id: 'active_days',
      title: 'Persistent Coder',
      subtitle: 'Active Days',
      description: `You touched your keyboard on ${activeDays} distinct days. Consistency is key!`,
      score: activeDays > 30 ? 80 : activeDays > 10 ? 60 : 30,
      type: 'productivity'
    });

    // Slide 3: Night owl slide
    const nightOwl = stats.time.nightCommitPercentage;
    candidates.push({
      id: 'night_owl',
      title: 'Midnight Monster',
      subtitle: 'Night Activity',
      description: `${nightOwl}% of your actions happened between 10 PM and 6 AM. The sun is your enemy.`,
      score: nightOwl > 60 ? 95 : nightOwl > 30 ? 75 : 30,
      type: 'time'
    });

    // Slide 4: 3 AM committer (Humorous)
    const is3Am = stats.time.threeAMCommitter;
    candidates.push({
      id: 'three_am',
      title: '3 AM Delirium',
      subtitle: 'Late Night Coding',
      description: is3Am 
        ? `Yes, you committed code between 3 AM and 4 AM. What were you debugging?`
        : `No 3 AM coding sessions detected. You actually value your sleep cycles.`,
      score: is3Am ? 98 : 20, // High humor rating if true
      type: 'time'
    });

    // Slide 5: Bug Squasher
    const bugFixes = stats.bug.bugsFixed;
    candidates.push({
      id: 'bug_squasher',
      title: 'The Exterminator',
      subtitle: 'Bugs Fixed',
      description: `You resolved ${bugFixes} bugs or issues by explicitly merging patches.`,
      score: bugFixes > 20 ? 90 : bugFixes > 5 ? 70 : 35,
      type: 'bug'
    });

    // Slide 6: Overengineering
    const overEng = stats.funny.overengineeringScore.score;
    candidates.push({
      id: 'overengineering',
      title: 'Infrastructure Architect',
      subtitle: 'Complexity Metrics',
      description: `Overengineering rating: ${overEng}%. ${stats.funny.overengineeringScore.explanation}`,
      score: overEng > 70 ? 92 : overEng > 30 ? 70 : 40,
      type: 'funny'
    });

    // Slide 7: Top commit words
    const topWord = stats.language.topCommitWord;
    candidates.push({
      id: 'vocabulary',
      title: 'Vocabulary Audit',
      subtitle: 'Favorite Word',
      description: topWord 
        ? `Your favorite commit word was "${topWord}". Truly poetic.`
        : `No vocabulary trends detected. Your commit logs are too short.`,
      score: topWord ? 75 : 10,
      type: 'language'
    });

    // Slide 8: Danger Commit
    const danger = stats.funny.mostDangerousCommit;
    candidates.push({
      id: 'chaos_creator',
      title: 'Danger Zone',
      subtitle: 'Hazardous Operations',
      description: danger 
        ? `Your most hazardous check-in was: "${danger.message}"`
        : `No hazardous words found in your commits. Safety officer approved!`,
      score: danger ? 95 : 20,
      type: 'funny'
    });

    // Sort by slide rank score descending and return the top 6 slides
    return candidates
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }
}

export const statsService = new StatsService();
