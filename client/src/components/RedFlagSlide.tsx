import { motion } from 'framer-motion';

interface RedFlagSlideProps {
  flagType: 'red' | 'green';
  description: string;
}

export function RedFlagSlide({ flagType, description }: RedFlagSlideProps) {
  const isRed = flagType === 'red';
  const label = isRed ? 'YOUR BIGGEST RED FLAG' : "WE'LL GIVE YOU THIS";
  const icon = isRed ? '🚩' : '💚';
  const accentColor = isRed ? 'text-red-500' : 'text-emerald-500';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full max-w-xl mx-auto px-6 text-center select-none"
    >
      <div className="text-4xl sm:text-5xl mb-4">{icon}</div>
      <div className={`text-xs font-bold tracking-widest ${accentColor} uppercase mb-6`}>
        {label}
      </div>
      <p className="text-xl sm:text-3xl font-extrabold text-[#24292e] leading-snug tracking-tight font-sans">
        {description}
      </p>
    </motion.div>
  );
}
