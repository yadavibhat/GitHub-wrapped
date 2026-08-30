import { motion } from 'framer-motion';

interface StorySlideProps {
  label: string;
  value: string | number;
  description: string;
}

export function StorySlide({ label, value, description }: StorySlideProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-xl mx-auto px-6 text-center select-none space-y-8 flex flex-col items-center justify-center font-sans"
    >
      {/* Label and decoration */}
      <div className="flex flex-col items-center">
        <h2 className="font-mono text-xs font-bold tracking-widest text-[#5b5e66] uppercase mb-4">
          {label}
        </h2>
        <div className="w-12 h-px bg-[#707a6f]/30"></div>
      </div>

      {/* Giant Monospace Stat */}
      <div className="py-4">
        <h1 className="font-mono text-6xl sm:text-8xl font-extrabold text-[#121d27] tracking-tighter tabular-nums transition-transform duration-700 hover:scale-105">
          {value}
        </h1>
      </div>

      {/* Roast Banner Inverted Card */}
      <div className="bg-[#121d27] text-white px-8 py-6 max-w-2xl border border-[#707a6f]/20 shadow-md transform hover:-rotate-1 transition-transform duration-300 text-left space-y-4">
        <p className="text-base sm:text-lg leading-relaxed font-medium">
          {description}
        </p>
        <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
          [ Fact Check Required ]
        </div>
      </div>
    </motion.div>
  );
}
