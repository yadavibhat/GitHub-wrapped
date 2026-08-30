

export function Loading() {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-900/40 rounded-2xl border border-slate-800 backdrop-blur-md text-center max-w-sm mx-auto">
      <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4" />
      <p className="text-slate-400 font-medium animate-pulse">Scanning commits, repos, and activity...</p>
    </div>
  );
}
