import { motion } from 'framer-motion';

interface PersonalitySlideProps {
  type: string;
}

export function PersonalitySlide({ type }: PersonalitySlideProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-xl mx-auto px-6 text-center select-none"
    >
      <div className="text-sm font-semibold tracking-widest text-slate-400 uppercase mb-4">
        YOUR DEVELOPER TYPE
      </div>
      <h1 className="text-4xl sm:text-6xl font-extrabold text-[#24292e] leading-tight tracking-tight uppercase break-words font-sans">
        {type}
      </h1>
    </motion.div>
  );
}
