import type { WrappedResult } from '../types';

interface SummaryCardProps {
  data: WrappedResult;
  onReset: () => void;
  onReplay?: () => void;
}

export function SummaryCard({ data, onReset, onReplay }: SummaryCardProps) {
  const { stats, personality, profile } = data;

  return (
    <div className="p-8 bg-slate-900/80 rounded-3xl border border-slate-800/80 backdrop-blur-md max-w-xl mx-auto shadow-2xl text-left relative overflow-hidden">
      {/* Decorative gradient flare */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center gap-4 mb-6 relative z-10">
        <img
          src={profile.avatar_url}
          alt={profile.name || profile.login}
          className="w-16 h-16 rounded-full border-2 border-purple-500 shadow-lg"
        />
        <div>
          <h2 className="text-2xl font-bold text-slate-100">{profile.name || profile.login}</h2>
          <p className="text-purple-400 font-mono text-sm">@{profile.login}</p>
        </div>
      </div>

      {/* Personality Badge */}
      <div className="mb-6 px-4 py-3 bg-purple-950/40 rounded-2xl border border-purple-800/40 relative z-10">
        <div className="text-xs uppercase text-purple-400 tracking-wider font-semibold mb-1">Developer Personality</div>
        <div className="text-lg font-extrabold text-indigo-200">{personality.type}</div>
        <p className="text-slate-300 text-xs mt-1 leading-relaxed">{personality.description}</p>
      </div>

      {/* Quick Statistics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
        <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-850">
          <div className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-1">Active Repositories</div>
          <div className="text-2xl font-bold text-slate-100">{stats.productivity.activeRepositories}</div>
        </div>
        <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-850">
          <div className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-1">Active Days</div>
          <div className="text-2xl font-bold text-slate-100">{stats.productivity.activeDays}</div>
        </div>
        <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-850">
          <div className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-1">Night owl</div>
          <div className="text-2xl font-bold text-slate-100">{stats.time.nightCommitPercentage}%</div>
        </div>
        <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-850">
          <div className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-1">Overengineering</div>
          <div className="text-2xl font-bold text-slate-100">{stats.funny.overengineeringScore.score}%</div>
        </div>
      </div>

      {/* Red & Green Flags */}
      <div className="space-y-3 mb-8 relative z-10">
        <div className="flex items-start gap-3 p-3 bg-red-950/20 rounded-xl border border-red-900/30">
          <span className="text-lg">🚩</span>
          <div>
            <span className="text-red-400 font-semibold text-xs uppercase tracking-wider">Red Flag</span>
            <p className="text-slate-300 text-sm mt-0.5">{personality.redFlag}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 bg-green-950/20 rounded-xl border border-green-900/30">
          <span className="text-lg">💚</span>
          <div>
            <span className="text-green-400 font-semibold text-xs uppercase tracking-wider">Green Flag</span>
            <p className="text-slate-300 text-sm mt-0.5">{personality.greenFlag}</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between gap-4 relative z-10">
        {onReplay && (
          <button
            onClick={onReplay}
            className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-sm font-medium transition-all shadow-md focus:outline-none text-center"
          >
            Replay Story
          </button>
        )}
        <button
          onClick={onReset}
          className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-sm font-medium transition-all shadow-md focus:outline-none text-center"
        >
          Check Another User
        </button>
      </div>
    </div>
  );
}
