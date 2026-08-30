import { useState, useEffect, useRef } from 'react';
import { useBattle } from '../../hooks/useBattle';
import type { BattleResult, BattleCategoryResult } from '../../types';

interface BattleModeProps {
  onBack: () => void;
}

// Count-up animation hook
function useCountUp(target: number, duration = 1500, start = false): number {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!start) {
      setCount(0);
      return;
    }
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration, start]);

  return count;
}

// Single stat count-up row
function StatCountUp({ label, valueA, valueB, winner, animate }: {
  label: string;
  valueA: number;
  valueB: number;
  winner: 'A' | 'B' | 'Tie';
  animate: boolean;
}) {
  const countA = useCountUp(valueA, 1500, animate);
  const countB = useCountUp(valueB, 1500, animate);

  return (
    <div className="flex items-center gap-4 py-4 border-b border-[#707a6f]/10 last:border-b-0">
      {/* Player A value */}
      <div className={`flex-1 text-right font-mono text-2xl font-extrabold transition-colors ${winner === 'A' ? 'text-[#005525]' : 'text-[#121d27]'}`}>
        {countA}
        {winner === 'A' && <span className="ml-2 text-xs align-super">👑</span>}
      </div>

      {/* Category label */}
      <div className="w-28 text-center">
        <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
          {label}
        </span>
        {winner === 'Tie' && (
          <div className="font-mono text-[8px] text-amber-600 font-bold uppercase mt-0.5">Tie</div>
        )}
      </div>

      {/* Player B value */}
      <div className={`flex-1 text-left font-mono text-2xl font-extrabold transition-colors ${winner === 'B' ? 'text-[#005525]' : 'text-[#121d27]'}`}>
        {winner === 'B' && <span className="mr-2 text-xs align-super">👑</span>}
        {countB}
      </div>
    </div>
  );
}

// Battle landing form (two username inputs)
function BattleLanding({ onStartBattle, loading, error }: {
  onStartBattle: (a: string, b: string) => void;
  loading: boolean;
  error: string | null;
}) {
  const [usernameA, setUsernameA] = useState('');
  const [usernameB, setUsernameB] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameA.trim() && usernameB.trim()) {
      onStartBattle(usernameA.trim(), usernameB.trim());
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto text-center space-y-8 px-6">
      <div className="space-y-3">
        <div className="font-mono text-[10px] text-[#005525] font-bold uppercase tracking-widest">
          GitWrapped Battle
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-[#121d27] uppercase tracking-tight leading-none">
          Developer<br />vs Developer
        </h1>
        <p className="text-sm text-[#5b5e66] leading-relaxed max-w-sm mx-auto">
          Enter two GitHub usernames and let the stats decide who's the superior developer.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="block font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest mb-2 text-left">
              Challenger
            </label>
            <input
              type="text"
              value={usernameA}
              onChange={(e) => setUsernameA(e.target.value)}
              placeholder="username"
              disabled={loading}
              className="w-full px-4 py-3 border border-[#707a6f]/20 bg-white text-[#121d27] font-mono text-sm placeholder:text-[#b0b3b8] focus:outline-none focus:border-[#005525]/40 transition-colors disabled:opacity-50"
            />
          </div>

          <div className="flex items-end justify-center pb-3 sm:pb-0 sm:pt-6">
            <span className="font-mono text-xs font-extrabold text-[#005525] uppercase">VS</span>
          </div>

          <div className="flex-1">
            <label className="block font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest mb-2 text-left">
              Defender
            </label>
            <input
              type="text"
              value={usernameB}
              onChange={(e) => setUsernameB(e.target.value)}
              placeholder="username"
              disabled={loading}
              className="w-full px-4 py-3 border border-[#707a6f]/20 bg-white text-[#121d27] font-mono text-sm placeholder:text-[#b0b3b8] focus:outline-none focus:border-[#005525]/40 transition-colors disabled:opacity-50"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !usernameA.trim() || !usernameB.trim()}
          className="w-full py-4 bg-[#121d27] hover:bg-black text-white font-mono text-xs font-bold uppercase tracking-widest transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
          {loading ? 'Analyzing both profiles...' : 'Start Battle'}
        </button>

        {error && (
          <div className="text-red-600 font-mono text-xs text-center py-2 bg-red-50 border border-red-200 px-4">
            {error}
          </div>
        )}
      </form>
    </div>
  );
}

// Battle results display
function BattleResults({ data, onRematch, onBack }: {
  data: BattleResult;
  onRematch: () => void;
  onBack: () => void;
}) {
  const { playerA, playerB, battle } = data;
  const [animateStats, setAnimateStats] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [showVerdict, setShowVerdict] = useState(false);

  useEffect(() => {
    // Stagger the reveal animations
    const t1 = setTimeout(() => setAnimateStats(true), 300);
    const t2 = setTimeout(() => setShowCategories(true), 2000);
    const t3 = setTimeout(() => setShowVerdict(true), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const winnerProfile = battle.winner === 'A' ? playerA : battle.winner === 'B' ? playerB : null;

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="font-mono text-[10px] text-[#005525] font-bold uppercase tracking-widest">
          GitWrapped Battle
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#121d27] uppercase tracking-tight">
          {playerA.profile.displayName} vs {playerB.profile.displayName}
        </h1>
      </div>

      {/* Player profiles side by side */}
      <div className="flex items-center justify-center gap-6 sm:gap-12">
        {/* Player A */}
        <div className="flex flex-col items-center gap-2">
          <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 transition-colors ${battle.winner === 'A' ? 'border-[#005525]' : 'border-[#707a6f]/20'}`}>
            <img className="w-full h-full object-cover" src={playerA.profile.avatarUrl} alt={playerA.profile.username} />
          </div>
          <div className="text-center">
            <div className="font-mono text-xs font-extrabold text-[#121d27] uppercase">@{playerA.profile.username}</div>
            <div className="font-mono text-[9px] text-[#5b5e66] uppercase tracking-widest">Challenger</div>
          </div>
        </div>

        {/* VS Badge */}
        <div className="flex items-center justify-center bg-[#f7f9ff] border border-[#707a6f]/20 rounded-full w-12 h-12 sm:w-14 sm:h-14 text-[#005525] font-mono text-sm sm:text-base font-extrabold shadow-sm flex-shrink-0">
          VS
        </div>

        {/* Player B */}
        <div className="flex flex-col items-center gap-2">
          <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 transition-colors ${battle.winner === 'B' ? 'border-[#005525]' : 'border-[#707a6f]/20'}`}>
            <img className="w-full h-full object-cover" src={playerB.profile.avatarUrl} alt={playerB.profile.username} />
          </div>
          <div className="text-center">
            <div className="font-mono text-xs font-extrabold text-[#121d27] uppercase">@{playerB.profile.username}</div>
            <div className="font-mono text-[9px] text-[#5b5e66] uppercase tracking-widest">Defender</div>
          </div>
        </div>
      </div>

      {/* Category comparisons with count-up */}
      <div className={`bg-white border border-[#707a6f]/20 p-6 transition-all duration-700 ${showCategories ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest mb-4 text-center">
          Category Breakdown
        </div>
        {battle.categories.map((cat: BattleCategoryResult) => (
          <StatCountUp
            key={cat.name}
            label={cat.name}
            valueA={cat.valueA}
            valueB={cat.valueB}
            winner={cat.winner}
            animate={animateStats}
          />
        ))}
      </div>

      {/* Winner Banner */}
      <div className={`transition-all duration-700 ${showVerdict ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        {winnerProfile ? (
          <div className="bg-[#121d27] text-white p-6 sm:p-8 text-center space-y-3">
            <div className="text-4xl sm:text-5xl">🏆</div>
            <div className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Winner
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              {winnerProfile.profile.displayName}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
              {battle.verdict}
            </p>
          </div>
        ) : (
          <div className="bg-[#121d27] text-white p-6 sm:p-8 text-center space-y-3">
            <div className="text-4xl sm:text-5xl">🤝</div>
            <div className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Result
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              It's a Tie!
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
              {battle.verdict}
            </p>
          </div>
        )}
      </div>

      {/* Personality comparison */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-700 ${showVerdict ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="border border-[#707a6f]/20 p-5 space-y-2">
          <div className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
            @{playerA.profile.username}'s Type
          </div>
          <div className="font-mono text-sm font-extrabold text-[#121d27] uppercase">
            {playerA.personality.type}
          </div>
          <p className="text-xs text-[#5b5e66] leading-relaxed">{playerA.personality.description}</p>
        </div>
        <div className="border border-[#707a6f]/20 p-5 space-y-2">
          <div className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-widest">
            @{playerB.profile.username}'s Type
          </div>
          <div className="font-mono text-sm font-extrabold text-[#121d27] uppercase">
            {playerB.personality.type}
          </div>
          <p className="text-xs text-[#5b5e66] leading-relaxed">{playerB.personality.description}</p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          onClick={onRematch}
          className="flex-1 py-4 bg-[#005525] hover:bg-[#216e39] text-white font-mono text-xs font-bold uppercase tracking-widest transition-all active:scale-[0.98] shadow-sm"
        >
          Rematch
        </button>
        <button
          onClick={onBack}
          className="flex-1 py-4 border border-[#707a6f]/20 hover:bg-[#fafbfc] text-[#121d27] font-mono text-xs font-bold uppercase tracking-widest transition-all active:scale-[0.98] shadow-sm"
        >
          Return to Wrapped
        </button>
      </div>
    </div>
  );
}

// Loading state during battle
function BattleLoading() {
  const messages = [
    'Fetching both profiles...',
    'Comparing commit histories...',
    'Analyzing night owl tendencies...',
    'Counting bug fixes...',
    'Determining the winner...',
  ];
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-lg mx-auto text-center space-y-6 px-6">
      <div className="space-y-3">
        <div className="font-mono text-[10px] text-[#005525] font-bold uppercase tracking-widest">
          GitWrapped Battle
        </div>
        <h1 className="text-3xl font-black text-[#121d27] uppercase tracking-tight">
          Analyzing...
        </h1>
      </div>

      {/* Animated loading bar */}
      <div className="w-full h-1 bg-[#707a6f]/10 overflow-hidden">
        <div
          className="h-full bg-[#005525] animate-pulse"
          style={{ width: '60%', animation: 'pulse 1.5s ease-in-out infinite' }}
        />
      </div>

      <p className="font-mono text-xs text-[#5b5e66] transition-opacity duration-300">
        {messages[messageIndex]}
      </p>
    </div>
  );
}

// Main BattleMode component
export function BattleMode({ onBack }: BattleModeProps) {
  const { data, loading, error, startBattle, reset } = useBattle();
  const [lastUsernames, setLastUsernames] = useState<{ a: string; b: string } | null>(null);

  const handleStartBattle = (a: string, b: string) => {
    setLastUsernames({ a, b });
    startBattle(a, b);
  };

  const handleRematch = () => {
    if (lastUsernames) {
      reset();
      startBattle(lastUsernames.a, lastUsernames.b);
    }
  };

  const handleBack = () => {
    reset();
    onBack();
  };

  return (
    <div className="min-h-screen bg-[#f7f9ff] text-[#121d27] flex flex-col relative overflow-hidden font-sans select-none">
      {/* Background dots */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #707a6f 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Corner anchors */}
      <div className="absolute top-8 left-8 w-4 h-4 border-t border-l border-[#707a6f]/20"></div>
      <div className="absolute top-8 right-8 w-4 h-4 border-t border-r border-[#707a6f]/20"></div>
      <div className="absolute bottom-8 left-8 w-4 h-4 border-b border-l border-[#707a6f]/20"></div>
      <div className="absolute bottom-8 right-8 w-4 h-4 border-b border-r border-[#707a6f]/20"></div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center relative z-10 py-12">
        {loading ? (
          <BattleLoading />
        ) : data ? (
          <BattleResults data={data} onRematch={handleRematch} onBack={handleBack} />
        ) : (
          <BattleLanding onStartBattle={handleStartBattle} loading={loading} error={error} />
        )}
      </div>

      {/* Back button (only on landing/loading, not results which has its own) */}
      {!data && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 bg-[#121d27] text-white hover:bg-black transition-colors font-mono text-xs font-bold uppercase tracking-widest px-6 py-4 shadow-md"
          >
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 0" }}>
              arrow_back
            </span>
            Return to Wrapped
          </button>
        </div>
      )}
    </div>
  );
}
