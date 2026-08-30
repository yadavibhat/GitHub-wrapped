import React, { useState } from 'react';
import { motion } from 'framer-motion';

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
    <div className="min-h-screen bg-[#fafbfc] text-[#24292e] flex flex-col items-center justify-center p-6 selection:bg-[#c8e1ff] selection:text-[#0366d6] font-sans">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-md w-full text-center space-y-8"
      >
        {/* GitHub Logo Icon in Dark Grey */}
        <div className="flex justify-center">
          <svg
            viewBox="0 0 24 24"
            width="52"
            height="52"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#24292e]"
          >
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
        </div>

        {/* Large Minimal Typography Headline */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#24292e] leading-tight tracking-tight">
            Let's investigate your GitHub.
          </h1>
          <p className="text-sm text-[#586069] font-medium tracking-wide">
            Your year in code, roasted deterministically.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <input
              type="text"
              placeholder="GitHub username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-3 bg-white border border-[#e1e4e6] rounded-xl text-[#24292e] placeholder-slate-400 focus:outline-none focus:border-[#0366d6] focus:ring-1 focus:ring-[#0366d6] transition-all text-base text-center font-medium shadow-sm disabled:bg-[#f6f8fa]"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !username.trim()}
            className="w-full py-3 bg-[#24292e] hover:bg-[#1f2327] disabled:bg-[#959da5] disabled:cursor-not-allowed text-white rounded-xl text-sm font-semibold tracking-wider uppercase transition-all shadow-sm focus:outline-none"
          >
            GENERATE MY WRAPPED
          </button>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-xs font-semibold"
            >
              {error}
            </motion.p>
          )}

          {onBattleMode && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onBattleMode}
                className="text-xs text-[#0366d6] hover:underline font-semibold"
              >
                Or try Battle Mode →
              </button>
            </div>
          )}
        </form>

        <div className="text-[10px] text-[#6a737d] font-mono tracking-widest uppercase pt-6">
          No Password Needed • Public Data Only
        </div>
      </motion.div>
    </div>
  );
}
