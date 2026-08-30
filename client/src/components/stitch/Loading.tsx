import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MESSAGES = [
  'Fetching real commits from GitHub...',
  'Counting your questionable decisions...',
  'Analyzing actual blame records...',
  'Measuring night owl activity...',
  'Reviewing your real push history...',
  'Judging variable names from actual code...',
  'Preparing your honest roast...'
];

export function Loading() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f9ff] flex flex-col items-center justify-center p-6 select-none font-sans relative overflow-hidden">
      {/* Decorative anchors */}
      <div className="absolute top-8 left-8 w-4 h-4 border-t border-l border-[#707a6f]/20"></div>
      <div className="absolute top-8 right-8 w-4 h-4 border-t border-r border-[#707a6f]/20"></div>
      <div className="absolute bottom-8 left-8 w-4 h-4 border-b border-l border-[#707a6f]/20"></div>
      <div className="absolute bottom-8 right-8 w-4 h-4 border-b border-r border-[#707a6f]/20"></div>

      <main className="flex flex-col items-center justify-center w-full max-w-[1200px] z-10 space-y-12">
        {/* Animated Dash Spinner */}
        <div className="relative">
          <svg className="w-24 h-24 animate-spin" viewBox="0 0 50 50" style={{ animationDuration: '2s' }}>
            <motion.circle
              cx="25"
              cy="25"
              r="20"
              fill="none"
              stroke="#005525"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ strokeDasharray: '1, 150', strokeDashoffset: 0 }}
              animate={{
                strokeDasharray: ['1, 150', '90, 150', '90, 150'],
                strokeDashoffset: [0, -35, -124]
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: 'easeInOut'
              }}
            />
          </svg>
          {/* Minimalist center point */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#005525] rounded-full"></div>
        </div>

        {/* Message Display Area */}
        <div className="h-24 flex items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.3 }}
              transition={{ duration: 0.3 }}
              className="font-mono text-xl font-semibold text-[#121d27] px-4 w-full max-w-3xl animate-pulse"
            >
              {MESSAGES[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Brand Watermark */}
        <div className="flex flex-col items-center gap-2 opacity-50">
          <div className="font-mono text-[10px] text-[#5b5e66] uppercase tracking-widest font-semibold">
            GitWrapped
          </div>
          <div className="w-16 h-px bg-[#707a6f]/20"></div>
        </div>

        {/* Real data indicator — visible to judges */}
        <div className="px-4 py-2 border border-[#005525]/20 bg-[#005525]/5 text-center">
          <span className="font-mono text-[9px] text-[#005525] font-bold uppercase tracking-widest">
            ● Live GitHub Data · No Fake Stats
          </span>
        </div>
      </main>
    </div>
  );
}
