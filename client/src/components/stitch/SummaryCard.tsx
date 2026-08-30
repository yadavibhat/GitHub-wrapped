import type { WrappedResult } from '../../types';

interface SummaryCardProps {
  data: WrappedResult;
  onReset: () => void;
  onReplay?: () => void;
  onBattleMode?: () => void;
}

export function SummaryCard({ data, onReset, onReplay, onBattleMode }: SummaryCardProps) {
  const { stats, personality, profile, roast } = data;

  return (
    <div className="w-full max-w-[800px] bg-white border border-[#707a6f]/20 p-8 md:p-12 flex flex-col gap-10 relative overflow-hidden font-sans select-none shadow-sm">
      {/* Background radial dot grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* Header section */}
      <header className="flex justify-between items-start w-full relative z-10">
        <div>
          <h2 className="font-mono text-xs font-bold text-[#005525] tracking-widest uppercase mb-2">
            GitWrapped 2026
          </h2>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#121d27] tracking-tight uppercase leading-none">
            Developer Summary
          </h1>
        </div>
        <div className="w-16 h-16 rounded-full border border-[#707a6f]/20 overflow-hidden flex-shrink-0 shadow-sm">
          <img className="w-full h-full object-cover" src={profile.avatarUrl} alt={profile.username} />
        </div>
      </header>

      {/* Roast banner panel */}
      <section className="bg-[#121d27] text-white p-6 md:p-8 flex flex-col gap-3 relative z-10 border border-[#707a6f]/20 transform hover:-rotate-[0.5deg] transition-transform">
        <span className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          Final Diagnosis
        </span>
        <h2 className="text-xl sm:text-2xl font-black leading-tight uppercase tracking-tight text-white">
          VERDICT: {personality.type}
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed font-medium">
          {roast.verdict}
        </p>
      </section>

      {/* Top 3 Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {/* Card 1: Commits */}
        <div className="border border-[#707a6f]/20 p-6 flex flex-col gap-4 hover:border-[#005525]/40 transition-colors">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#005525] text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
              commit
            </span>
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-wider">
              Total Commits
            </span>
          </div>
          <div className="font-mono text-3xl font-extrabold text-[#121d27] mt-2">
            {stats.totalCommits}
          </div>
          <div className="font-mono text-[9px] text-[#5b5e66] mt-auto pt-4 border-t border-[#707a6f]/20 flex justify-between">
            <span>Mainly in mornings</span>
            <span className="text-emerald-700 font-bold">ACTIVE</span>
          </div>
        </div>

        {/* Card 2: Language / Top word */}
        <div className="border border-[#707a6f]/20 p-6 flex flex-col gap-4 hover:border-[#005525]/40 transition-colors">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#005525] text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
              code
            </span>
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-wider">
              Top Commit Word
            </span>
          </div>
          <div className="text-xl font-extrabold text-[#121d27] mt-2 truncate uppercase" title={stats.topCommitWord || 'N/A'}>
            {stats.topCommitWord || 'N/A'}
          </div>
          <div className="font-mono text-[9px] text-[#5b5e66] mt-auto pt-4 border-t border-[#707a6f]/20">
            Filtered vocabulary
          </div>
        </div>

        {/* Card 3: Bugs Fixed */}
        <div className="border border-[#707a6f]/20 p-6 flex flex-col gap-4 hover:border-[#005525]/40 transition-colors bg-[#f7f9ff]/50">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#005525] text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
              bug_report
            </span>
            <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-wider">
              Bugs Fixed
            </span>
          </div>
          <div className="font-mono text-3xl font-extrabold text-[#121d27] mt-2">
            {stats.bugsFixed}
          </div>
          <div className="font-mono text-[9px] text-[#5b5e66] mt-auto pt-4 border-t border-[#707a6f]/20">
            Reverts detected: <span className="font-bold text-red-600">{stats.reverts}</span>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <footer className="border-t border-[#707a6f]/20 pt-6 flex flex-col gap-4 relative z-10">
        <div className="flex gap-4">
          {onReplay && (
            <button
              onClick={onReplay}
              className="flex-1 py-4 bg-[#005525] hover:bg-[#216e39] text-white font-mono text-xs font-bold uppercase tracking-widest transition-all active:scale-[0.98] shadow-sm"
            >
              Replay Story
            </button>
          )}
          <button
            onClick={onBattleMode}
            className="flex-1 py-4 border border-[#707a6f]/20 hover:bg-[#fafbfc] text-[#121d27] font-mono text-xs font-bold uppercase tracking-widest transition-all active:scale-[0.98] shadow-sm"
          >
            Battle Mode
          </button>
        </div>
        <button
          onClick={onReset}
          className="w-full py-2 text-xs font-semibold text-[#5b5e66] hover:text-[#121d27] transition-all text-center focus:outline-none"
        >
          Check Another User
        </button>
      </footer>
    </div>
  );
}
