import type { WrappedResult } from '../types';

interface SummaryCardProps {
  data: WrappedResult;
  onReset: () => void;
  onReplay?: () => void;
  onExport: () => void;
  exporting?: boolean;
  onBattleMode?: () => void;
}

export function SummaryCard({ data, onReset, onReplay, onExport, exporting = false }: SummaryCardProps) {
  const { stats, personality, profile } = data;

  return (
    <div className="p-8 bg-white rounded-3xl border border-[#e1e4e6] max-w-xl mx-auto shadow-sm text-left relative overflow-hidden font-sans">
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <img
          src={profile.avatarUrl}
          alt={profile.displayName}
          className="w-16 h-16 rounded-full border border-[#e1e4e6] shadow-sm"
        />
        <div>
          <h2 className="text-2xl font-bold text-[#24292e]">{profile.displayName}</h2>
          <p className="text-[#586069] font-mono text-sm">@{profile.username}</p>
        </div>
      </div>

      {/* Personality Badge */}
      <div className="mb-6 px-4 py-3 bg-[#fafbfc] rounded-2xl border border-[#e1e4e6] relative z-10">
        <div className="text-xs uppercase text-[#586069] tracking-wider font-semibold mb-1">Developer Personality</div>
        <div className="text-lg font-extrabold text-[#24292e] uppercase">{personality.type}</div>
        <p className="text-[#586069] text-xs mt-1 leading-relaxed">{personality.description}</p>
      </div>

      {/* Quick Statistics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
        <div className="p-4 bg-[#fafbfc] rounded-2xl border border-[#e1e4e6]">
          <div className="text-[#586069] text-xs uppercase tracking-wider font-semibold mb-1">Total Commits</div>
          <div className="text-2xl font-bold text-[#24292e]">{stats.totalCommits}</div>
        </div>
        <div className="p-4 bg-[#fafbfc] rounded-2xl border border-[#e1e4e6]">
          <div className="text-[#586069] text-xs uppercase tracking-wider font-semibold mb-1">Active Day</div>
          <div className="text-2xl font-bold text-[#24292e]">{stats.mostActiveDay || 'N/A'}</div>
        </div>
        <div className="p-4 bg-[#fafbfc] rounded-2xl border border-[#e1e4e6]">
          <div className="text-[#586069] text-xs uppercase tracking-wider font-semibold mb-1">Night Owl Ratio</div>
          <div className="text-2xl font-bold text-[#24292e]">{stats.nightCommitPercentage}%</div>
        </div>
        <div className="p-4 bg-[#fafbfc] rounded-2xl border border-[#e1e4e6]">
          <div className="text-[#586069] text-xs uppercase tracking-wider font-semibold mb-1">Bugs Fixed</div>
          <div className="text-2xl font-bold text-[#24292e]">{stats.bugsFixed}</div>
        </div>
      </div>

      {/* Red & Green Flags */}
      <div className="space-y-3 mb-8 relative z-10">
        <div className="flex items-start gap-3 p-3 bg-red-50 rounded-xl border border-red-100">
          <span className="text-lg">🚩</span>
          <div>
            <span className="text-red-700 font-semibold text-xs uppercase tracking-wider">Red Flag</span>
            <p className="text-red-950 text-sm mt-0.5">{personality.redFlag}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
          <span className="text-lg">💚</span>
          <div>
            <span className="text-green-700 font-semibold text-xs uppercase tracking-wider">Green Flag</span>
            <p className="text-green-950 text-sm mt-0.5">{personality.greenFlag}</p>
          </div>
        </div>
      </div>

      {/* Export Action Button */}
      <div className="relative z-10 mb-4 border-b border-[#e1e4e6] pb-4">
        <button
          onClick={onExport}
          disabled={exporting}
          className="w-full py-3 bg-[#0366d6] hover:bg-[#0256b4] disabled:bg-slate-400 disabled:cursor-not-allowed text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm focus:outline-none text-center"
        >
          {exporting ? 'Generating PNG...' : 'Export My Wrapped (PNG)'}
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between gap-4 relative z-10">
        {onReplay && (
          <button
            onClick={onReplay}
            className="flex-1 py-2.5 border border-[#e1e4e6] hover:bg-[#f6f8fa] text-[#586069] hover:text-[#24292e] rounded-xl text-sm font-medium transition-all shadow-sm focus:outline-none text-center"
          >
            Replay Story
          </button>
        )}
        <button
          onClick={onReset}
          className="flex-1 py-2.5 bg-[#24292e] hover:bg-[#1f2327] text-white rounded-xl text-sm font-medium transition-all shadow-sm focus:outline-none text-center"
        >
          Check Another User
        </button>
      </div>
    </div>
  );
}
