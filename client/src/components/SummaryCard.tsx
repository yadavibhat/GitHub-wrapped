import type { NormalizedGitHubData } from '../types';

interface SummaryCardProps {
  data: NormalizedGitHubData;
  onReset: () => void;
}

export function SummaryCard({ data, onReset }: SummaryCardProps) {
  return (
    <div className="p-8 bg-slate-900/60 rounded-3xl border border-slate-800/80 backdrop-blur-md max-w-xl mx-auto shadow-2xl text-left">
      <div className="flex items-center gap-4 mb-6">
        <img
          src={data.profile.avatar_url}
          alt={data.profile.name || data.profile.login}
          className="w-16 h-16 rounded-full border-2 border-purple-500 shadow-lg"
        />
        <div>
          <h2 className="text-2xl font-bold text-slate-100">{data.profile.name || data.profile.login}</h2>
          <p className="text-purple-400 font-mono text-sm">@{data.profile.login}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-850">
          <div className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-1">Public Repos</div>
          <div className="text-2xl font-bold text-slate-100">{data.profile.public_repos}</div>
        </div>
        <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-850">
          <div className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-1">Followers</div>
          <div className="text-2xl font-bold text-slate-100">{data.profile.followers}</div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onReset}
          className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-sm font-medium transition-all shadow-md focus:outline-none"
        >
          Check Another Username
        </button>
      </div>
    </div>
  );
}
