import type { WrappedResult } from '../types';

interface SummaryCardProps {
  data: WrappedResult;
  onReset: () => void;
  onReplay?: () => void;
  onBattleMode?: () => void;
}

export function SummaryCard({ data, onReset, onReplay, onBattleMode }: SummaryCardProps) {
  const { stats, personality, profile, roast } = data;

  return (
    <div className="p-8 bg-white rounded-3xl border border-[#e1e4e6] max-w-xl mx-auto shadow-sm text-left font-sans select-none space-y-6">
      {/* Top Header Card */}
      <div className="flex justify-between items-start border-b border-[#e1e4e6] pb-6">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatarUrl}
            alt={profile.displayName}
            className="w-14 h-14 rounded-full border border-[#e1e4e6] shadow-sm"
          />
          <div>
            <h2 className="text-xl font-extrabold text-[#24292e]">{profile.displayName}</h2>
            <p className="text-xs text-[#586069] font-mono">@{profile.username}</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs font-extrabold text-[#0366d6] tracking-widest uppercase">
            GitHub Wrapped
          </span>
          <p className="text-[10px] text-[#6a737d] font-mono mt-0.5">2026 EDITION</p>
        </div>
      </div>

      {/* Developer Personality Display */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-bold text-[#586069] tracking-widest uppercase block">
          Developer Type
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-[#24292e] uppercase tracking-tight">
          {personality.type}
        </h3>
      </div>

      {/* Top 3 Statistics Grid */}
      <div className="space-y-2">
        <span className="text-[10px] font-bold text-[#586069] tracking-widest uppercase block">
          Top Statistics
        </span>
        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 bg-[#fafbfc] border border-[#e1e4e6] rounded-2xl">
            <div className="text-[10px] font-bold text-[#586069] uppercase mb-1">Commits</div>
            <div className="text-xl font-extrabold text-[#24292e]">{stats.totalCommits}</div>
          </div>
          <div className="p-4 bg-[#fafbfc] border border-[#e1e4e6] rounded-2xl">
            <div className="text-[10px] font-bold text-[#586069] uppercase mb-1">Night Owl</div>
            <div className="text-xl font-extrabold text-[#24292e]">{stats.nightCommitPercentage}%</div>
          </div>
          <div className="p-4 bg-[#fafbfc] border border-[#e1e4e6] rounded-2xl">
            <div className="text-[10px] font-bold text-[#586069] uppercase mb-1">Bugs Fixed</div>
            <div className="text-xl font-extrabold text-[#24292e]">{stats.bugsFixed}</div>
          </div>
        </div>
      </div>

      {/* Verdict & Red Flag */}
      <div className="space-y-4 border-t border-[#e1e4e6] pt-6">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-[#586069] tracking-widest uppercase block">
            Biggest Red Flag
          </span>
          <p className="text-sm font-medium text-red-600 leading-relaxed">
            🚩 {personality.redFlag}
          </p>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-bold text-[#586069] tracking-widest uppercase block">
            Final Verdict
          </span>
          <p className="text-sm font-medium text-[#24292e] leading-relaxed">
            {roast.verdict}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-4 border-t border-[#e1e4e6]">
        <div className="flex gap-3">
          {onReplay && (
            <button
              onClick={onReplay}
              className="flex-1 py-3 bg-[#24292e] hover:bg-[#1f2327] text-white rounded-xl text-xs font-bold transition-all uppercase tracking-wider shadow-sm focus:outline-none"
            >
              Replay Story
            </button>
          )}
          <button
            onClick={onBattleMode}
            className="flex-1 py-3 border border-[#e1e4e6] hover:bg-[#f6f8fa] text-[#24292e] rounded-xl text-xs font-bold transition-all uppercase tracking-wider shadow-sm focus:outline-none"
          >
            Battle Mode
          </button>
        </div>

        <button
          onClick={onReset}
          className="w-full py-2.5 text-xs text-[#586069] hover:text-[#24292e] font-semibold transition-all text-center focus:outline-none"
        >
          Check Another User
        </button>
      </div>
    </div>
  );
}
