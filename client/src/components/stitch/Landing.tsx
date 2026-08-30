import React, { useState } from 'react';

interface LandingProps {
  onSearch: (username: string) => void;
  loading: boolean;
  error: string | null;
  onBattleMode?: () => void;
}

export function Landing({ onSearch, loading, error, onBattleMode }: LandingProps) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && !loading) {
      onSearch(username.trim());
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9ff] text-[#121d27] flex flex-col items-center justify-center p-6 selection:bg-[#216e39] selection:text-white relative overflow-hidden font-sans">
      {/* Technical Background Grid */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #707a6f 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Decorative Corner Anchors */}
      <div className="absolute top-8 left-8 w-4 h-4 border-t border-l border-[#707a6f]/40"></div>
      <div className="absolute top-8 right-8 w-4 h-4 border-t border-r border-[#707a6f]/40"></div>
      <div className="absolute bottom-8 left-8 w-4 h-4 border-b border-l border-[#707a6f]/40"></div>
      <div className="absolute bottom-8 right-8 w-4 h-4 border-b border-r border-[#707a6f]/40"></div>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-[1200px] px-6 md:px-16 flex flex-col items-center text-center space-y-12">
        {/* Brand Header */}
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#005525] border border-[#707a6f]/20 px-4 py-2 bg-white">
            GitWrapped
          </span>
        </div>

        {/* Big Headline */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#121d27] tracking-tighter leading-none max-w-4xl mx-auto uppercase">
            Your Year in Code.
          </h1>
          <p className="text-lg md:text-xl text-[#5b5e66] max-w-2xl mx-auto">
            The good, the bad, and the commits you regret.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-8">
          <div className="flex flex-col items-start w-full">
            <label 
              className="font-mono text-xs text-[#5b5e66] mb-2 pl-2 tracking-wider uppercase font-semibold" 
              htmlFor="github-username"
            >
              TARGET_USERNAME
            </label>
            <div className="relative flex items-center w-full">
              <span className="absolute left-0 pl-4 font-mono text-xl text-[#5b5e66]/50">@</span>
              <input
                id="github-username"
                type="text"
                placeholder="torvalds"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                autoComplete="off"
                spellCheck="false"
                className="w-full bg-transparent border-0 border-b border-[#707a6f]/20 hover:border-[#707a6f] focus:border-[#005525] focus:ring-0 text-center font-mono text-xl text-[#121d27] py-4 transition-colors placeholder:text-[#5b5e66]/30 disabled:opacity-50"
              />
            </div>
          </div>

          {/* Tactical Button */}
          <button
            type="submit"
            disabled={loading || !username.trim()}
            className="w-full bg-[#005525] hover:bg-[#216e39] text-white font-mono text-lg font-semibold py-6 px-8 flex items-center justify-center gap-4 transition-all active:scale-[0.98] disabled:bg-[#5b5e66] disabled:cursor-not-allowed shadow-sm"
          >
            <span>GENERATE</span>
            <span className="material-symbols-outlined transform transition-transform" style={{ fontVariationSettings: "'FILL' 0" }}>
              terminal
            </span>
          </button>

          {error && (
            <p className="text-red-600 text-xs font-semibold font-mono uppercase tracking-wider">
              {error}
            </p>
          )}

          <div className="text-center w-full mt-4">
            <span className="font-mono text-[10px] text-[#5b5e66]/50 uppercase tracking-widest">
              Est. runtime: <span className="text-[#5b5e66] font-bold">120ms</span>
            </span>
          </div>

          {/* Battle Mode entry point */}
          {onBattleMode && (
            <div className="text-center w-full pt-2">
              <button
                type="button"
                onClick={onBattleMode}
                className="font-mono text-[10px] text-[#5b5e66] hover:text-[#005525] uppercase tracking-widest font-semibold transition-colors underline underline-offset-4 decoration-[#707a6f]/30 hover:decoration-[#005525]/50"
              >
                Or try Battle Mode →
              </button>
            </div>
          )}
        </form>
      </main>
    </div>
  );
}
