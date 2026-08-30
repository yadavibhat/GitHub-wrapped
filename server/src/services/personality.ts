import { DeveloperStats, DeveloperPersonality } from '../types/index.js';

export class PersonalityService {
  /**
   * Evaluates developer stats and classifies the user into one of 8 distinct developer personalities.
   * Returns deterministic flags and descriptions based on actual statistics.
   */
  classify(stats: DeveloperStats): DeveloperPersonality {
    const scores: Record<string, number> = {
      'CHAOS ENGINEER': 0,
      'NIGHT OWL': 0,
      'COMMIT MACHINE': 0,
      'BUG WHISPERER': 0,
      'THE PERFECTIONIST': 0,
      'INFRASTRUCTURE ENTHUSIAST': 0,
      'THE "FINAL_FINAL" DEVELOPER': 0,
      'STEADY BUILDER': 10 // Steady Builder is our fallback, starting with a base score
    };

    // Rule 1: CHAOS ENGINEER
    // High revert counts, emergency hotfixes, or dangerous force check-ins
    scores['CHAOS ENGINEER'] = 
      (stats.bug.reverts * 20) + 
      (stats.funny.mostDangerousCommit ? 30 : 0) + 
      (stats.bug.hotfixes * 10);

    // Rule 2: NIGHT OWL
    // High ratio of nighttime commits
    scores['NIGHT OWL'] = stats.time.nightCommitPercentage * 0.8;
    if (stats.time.threeAMCommitter) {
      scores['NIGHT OWL'] += 20;
    }

    // Rule 3: COMMIT MACHINE
    // High commit frequency
    scores['COMMIT MACHINE'] = stats.productivity.totalCommits * 0.5;

    // Rule 4: BUG WHISPERER
    // High quantity of resolved bugs
    scores['BUG WHISPERER'] = stats.bug.bugsFixed * 10;

    // Rule 5: THE PERFECTIONIST
    // Meticulous committer with zero bug keyword references
    if (stats.bug.bugRelatedCommits === 0 && stats.productivity.totalCommits > 5) {
      scores['THE PERFECTIONIST'] = stats.productivity.totalCommits * 2;
    }

    // Rule 6: INFRASTRUCTURE ENTHUSIAST
    // Dense YAML/Dockerfile infrastructure files
    scores['INFRASTRUCTURE ENTHUSIAST'] = stats.funny.overengineeringScore.score * 0.9;

    // Rule 7: THE "FINAL_FINAL" DEVELOPER
    // High occurrences of "final" or "last" commit messages
    scores['THE "FINAL_FINAL" DEVELOPER'] = stats.funny.finalCommitsCount * 12;

    // Rule 8: STEADY BUILDER
    // Solid work distributed over active days and repositories
    scores['STEADY BUILDER'] += (stats.productivity.activeDays * 4) + (stats.productivity.activeRepositories * 2);

    // Determine the winning category
    let winningType = 'STEADY BUILDER';
    let maxScore = -1;

    // Sort types alphabetically to ensure 100% deterministic tie-breaking
    const sortedTypes = Object.keys(scores).sort();

    for (const type of sortedTypes) {
      const score = scores[type];
      if (score > maxScore) {
        maxScore = score;
        winningType = type;
      }
    }

    // --- Generate Descriptions & Flags Traceable to Stats ---
    let description = 'A consistent developer who steadily check in improvements to their repositories.';
    let redFlag = 'Does not have any obvious red flags in the activity log.';
    let greenFlag = 'Commits code systematically and maintains structured files.';

    // Heuristics for funny red flag
    if (stats.time.threeAMCommitter) {
      redFlag = 'Frequently codes at 3 AM. Sleep cycles are heavily neglected.';
    } else if (stats.funny.mostDangerousCommit) {
      redFlag = `Forces code changes directly: "${stats.funny.mostDangerousCommit.message}".`;
    } else if (stats.funny.overengineeringScore.score > 50) {
      redFlag = 'Spends more time configuring build tools than writing actual app code.';
    } else if (stats.bug.reverts > 0) {
      redFlag = 'Regularly reverts changes, indicating a trail of trial and error.';
    } else if (stats.funny.finalCommitsCount > 3) {
      redFlag = 'Commits changes with final-final messages, followed immediately by another fix.';
    }

    // Heuristics for positive green flag
    if (stats.bug.bugsFixed > 0) {
      greenFlag = `Actively tracks down and resolves bug reports (${stats.bug.bugsFixed} bugs fixed).`;
    } else if (stats.productivity.activeDays > 10) {
      greenFlag = `Shows high calendar persistence across ${stats.productivity.activeDays} distinct days.`;
    } else if (stats.productivity.activeRepositories > 3) {
      greenFlag = `Coordination maestro, maintaining ${stats.productivity.activeRepositories} active repositories.`;
    } else if (stats.bug.bugRelatedCommits === 0 && stats.productivity.totalCommits > 0) {
      greenFlag = 'Clean commit track record with no bug mentions.';
    }

    switch (winningType) {
      case 'CHAOS ENGINEER':
        description = 'You push changes directly into production with bypasses and emergency fixes. A wild card.';
        break;
      case 'NIGHT OWL':
        description = 'You write code when the world is asleep. A midnight hacker powered by dark modes.';
        break;
      case 'COMMIT MACHINE':
        description = 'Your commit frequency is off the charts. You write code like it is an infinite conveyor belt.';
        break;
      case 'BUG WHISPERER':
        description = 'You are the squad savior, resolving crashes and squashing production bugs.';
        break;
      case 'THE PERFECTIONIST':
        description = 'You write clean code with zero bug references. A meticulous compiler whisperer.';
        break;
      case 'INFRASTRUCTURE ENTHUSIAST':
        description = 'YAML files, Docker configurations, and pipelines are your absolute favorite canvases.';
        break;
      case 'THE "FINAL_FINAL" DEVELOPER':
        description = 'Every checkout is your final one, followed immediately by another three final commits.';
        break;
      case 'STEADY BUILDER':
      default:
        description = 'A reliable developer who regularly checks in solid, well-paced updates to their projects.';
        break;
    }

    return {
      type: winningType as any,
      description,
      redFlag,
      greenFlag
    };
  }
}

export const personalityService = new PersonalityService();
