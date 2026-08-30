interface ProgressBarProps {
  progress: number;
}

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="w-full bg-[#e1e4e6] rounded-full h-1 overflow-hidden max-w-xl mx-auto">
      <div
        className="bg-[#24292e] h-full transition-all duration-300 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}
