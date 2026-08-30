import type { WrappedResult } from '../../types';

interface BattleModeProps {
  data: WrappedResult;
  onBack: () => void;
}

export function BattleMode({ data, onBack }: BattleModeProps) {
  const devA = {
    username: `@${data.profile.username}`,
    avatarUrl: data.profile.avatarUrl,
    commits: data.stats.totalCommits,
    stars: '1.2k', // Mock or static details
    streak: `${data.stats.totalCommits > 10 ? '14' : '3'} Days`,
    language: data.stats.mostActiveDay || 'JavaScript'
  };

  const devB = {
    username: '@torvalds',
    avatarUrl: 'https://avatars.githubusercontent.com/u/1024?v=4',
    commits: '3,492',
    stars: '14.2k',
    streak: '87 Days',
    language: 'C'
  };

  return (
    <div className="min-h-screen bg-[#f7f9ff] text-[#121d27] flex flex-col md:flex-row relative overflow-hidden font-sans">
      {/* Top Header */}
      <header className="fixed top-0 w-full z-50 bg-transparent flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 h-16 pointer-events-none">
        <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#005525] dark:text-[#005525]/80">
          GitWrapped Battle
        </div>
      </header>

      {/* VS Badge (Absolute Center on Desktop) */}
      <div className="hidden md:flex absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 bg-[#f7f9ff] border border-[#707a6f]/20 rounded-full w-16 h-16 items-center justify-center text-[#005525] font-mono text-xl font-extrabold shadow-sm">
        VS
      </div>

      {/* Dev A Panel (Left) */}
      <section className="flex-1 flex flex-col relative border-r border-[#707a6f]/10 pb-20 md:pb-0">
        <div className="p-12 flex flex-col items-center justify-center pt-24 pb-12">
          <div className="w-28 h-28 rounded-full overflow-hidden mb-6 border border-[#707a6f]/20 bg-white">
            <img className="w-full h-full object-cover" src={devA.avatarUrl} alt={devA.username} />
          </div>
          <h2 className="text-2xl font-black text-center mb-1 uppercase tracking-tight">{devA.username}</h2>
          <div className="font-mono text-[10px] text-[#5b5e66] uppercase tracking-widest font-semibold">
            Challenger
          </div>
        </div>

        <div className="flex-grow flex flex-col justify-center px-12 pb-16 space-y-6">
          <div className="flex flex-col items-center md:items-end md:text-right border-b border-[#707a6f]/10 pb-4">
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
              Commit Frequency
            </span>
            <span className="font-mono text-lg font-extrabold">{devA.commits}</span>
          </div>
          <div className="flex flex-col items-center md:items-end md:text-right border-b border-[#707a6f]/10 pb-4">
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
              Star Count
            </span>
            <span className="font-mono text-lg font-extrabold text-[#005525]">{devA.stars}</span>
          </div>
          <div className="flex flex-col items-center md:items-end md:text-right border-b border-[#707a6f]/10 pb-4">
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
              Longest Streak
            </span>
            <span className="font-mono text-lg font-extrabold">{devA.streak}</span>
          </div>
          <div className="flex flex-col items-center md:items-end md:text-right">
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
              Active Day
            </span>
            <span className="font-mono text-lg font-extrabold text-[#005525]">{devA.language}</span>
          </div>
        </div>
      </section>

      {/* Dev B Panel (Right) */}
      <section className="flex-1 flex flex-col relative bg-[#fafbfc] border-l border-[#707a6f]/10">
        <div className="p-12 flex flex-col items-center justify-center pt-24 pb-12">
          <div className="w-28 h-28 rounded-full overflow-hidden mb-6 border border-[#707a6f]/20 bg-white">
            <img className="w-full h-full object-cover" src={devB.avatarUrl} alt={devB.username} />
          </div>
          <h2 className="text-2xl font-black text-center mb-1 uppercase tracking-tight">{devB.username}</h2>
          <div className="font-mono text-[10px] text-[#5b5e66] uppercase tracking-widest font-semibold">
            Defender
          </div>
        </div>

        <div className="flex-grow flex flex-col justify-center px-12 pb-24 space-y-6">
          <div className="flex flex-col items-center md:items-start md:text-left border-b border-[#707a6f]/10 pb-4">
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
              Commit Frequency
            </span>
            <span className="font-mono text-lg font-extrabold">{devB.commits}</span>
          </div>
          <div className="flex flex-col items-center md:items-start md:text-left border-b border-[#707a6f]/10 pb-4">
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
              Star Count
            </span>
            <span className="font-mono text-lg font-extrabold text-[#005525]">{devB.stars}</span>
          </div>
          <div className="flex flex-col items-center md:items-start md:text-left border-b border-[#707a6f]/10 pb-4">
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
              Longest Streak
            </span>
            <span className="font-mono text-lg font-extrabold text-[#005525]">{devB.streak}</span>
          </div>
          <div className="flex flex-col items-center md:items-start md:text-left">
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
              Top Language
            </span>
            <span className="font-mono text-lg font-extrabold text-[#005525]">{devB.language}</span>
          </div>
        </div>
      </section>

      {/* Floating navigation to exit battle mode */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
        <button
          onClick={onBack}
          className="flex items-center gap-2 bg-[#121d27] text-white hover:bg-black transition-colors font-mono text-xs font-bold uppercase tracking-widest px-6 py-4 rounded-none shadow-md"
        >
          <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 0" }}>
            arrow_back
          </span>
          Return to Summary
        </button>
      </div>
    </div>
  );
}
