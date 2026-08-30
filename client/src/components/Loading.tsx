import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MESSAGES = [
  'Fetching commits...',
  'Counting questionable decisions...',
  'Investigating your commit messages...',
  'Preparing your roast...'
];

export function Loading() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-center select-none max-w-sm px-6 font-sans">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="text-lg sm:text-2xl font-bold text-[#24292e] tracking-tight min-h-[40px]"
        >
          {MESSAGES[index]}
        </motion.p>
      </AnimatePresence>
      
      {/* Self-contained motion sliding loading bar */}
      <div className="w-16 h-1 bg-[#e1e4e6] rounded-full mx-auto mt-6 overflow-hidden relative">
        <motion.div
          animate={{ x: [-64, 64] }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
            ease: 'easeInOut'
          }}
          className="bg-[#24292e] h-full w-8 rounded-full absolute left-0"
        />
      </div>
    </div>
  );
}
