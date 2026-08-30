

interface ProgressBarProps {
  progress: number; // Percentage value between 0 and 100
}

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="w-full bg-slate-900 border border-slate-800/80 rounded-full h-2 overflow-hidden shadow-inner max-w-xl mx-auto">
      <div
        className="bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 h-full transition-all duration-300 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}
