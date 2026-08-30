import { motion } from 'framer-motion';

interface PersonalitySlideProps {
  type: string;
  description: string;
  stats: any;
}

export function PersonalitySlide({ type, description, stats }: PersonalitySlideProps) {
  // Extract or mockup funny stats based on actual data
  const deployRisk = stats.productivity.totalCommits > 50 ? '99.9%' : '12%';
  const nightPercentage = stats.time.nightCommitPercentage;
  const activeDays = stats.productivity.activeDays;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-4xl mx-auto px-6 text-center select-none font-sans relative flex flex-col items-center justify-center space-y-8"
    >
      {/* Background Rotating Blob (Opacity 10%) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none overflow-hidden z-0">
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          className="w-[100vw] h-[100vw] max-w-[500px] max-h-[500px] text-[#005525]"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M45.7,-76.3C58.9,-69.3,69.1,-55.3,77.3,-40.4C85.5,-25.5,91.8,-9.6,90.4,5.7C88.9,20.9,79.8,35.5,69.5,47.8C59.2,60.1,47.8,70.1,34.2,76.5C20.5,82.8,4.7,85.5,-10.8,83.9C-26.3,82.3,-41.5,76.4,-53.8,66.8C-66.2,57.1,-75.7,43.6,-81.9,28.6C-88.1,13.6,-91,-2.9,-87.3,-18.2C-83.6,-33.4,-73.4,-47.5,-60.2,-55.8C-47.1,-64.1,-31,-66.6,-16.5,-71.4C-2.1,-76.3,10.7,-83.5,23.5,-83.1C36.3,-82.7,49.1,-74.6,45.7,-76.3Z"
            fill="currentColor"
          />
        </motion.svg>
      </div>

      {/* Rotating Mechanical Outline Graphic */}
      <div className="mb-4 relative z-10">
        <motion.svg
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
          className="text-[#005525] mx-auto"
          fill="none"
          height="100"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 120 120"
          width="100"
        >
          <rect height="80" transform="rotate(15 60 60)" width="80" x="20" y="20" />
          <rect height="60" stroke="currentColor" strokeWidth="1.5" transform="rotate(-30 60 60)" width="60" x="30" y="30" />
          <circle cx="60" cy="60" fill="currentColor" r="8" />
        </motion.svg>
      </div>

      {/* Info Block */}
      <div className="relative z-10 space-y-4 max-w-2xl">
        <span className="font-mono text-[10px] font-bold text-[#5b5e66] tracking-widest uppercase">
          YOUR DEVELOPER TYPE
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-[#121d27] uppercase tracking-tight leading-none">
          {type}
        </h1>
        <p className="text-base sm:text-lg text-[#5b5e66] leading-relaxed max-w-xl mx-auto">
          {description}
        </p>
      </div>

      {/* Technical monospaced grid stats at bottom */}
      <div className="relative z-10 grid grid-cols-3 gap-6 w-full max-w-2xl mt-8 border-t border-[#707a6f]/20 pt-8">
        <div className="flex flex-col items-center gap-1">
          <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-wider">
            Deploy Risk
          </span>
          <span className="font-mono text-base font-extrabold text-red-600">
            {deployRisk}
          </span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-wider">
            Night Pushes
          </span>
          <span className="font-mono text-base font-extrabold text-[#005525]">
            {nightPercentage}%
          </span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="font-mono text-[9px] text-[#5b5e66] font-bold uppercase tracking-wider">
            Active Days
          </span>
          <span className="font-mono text-base font-extrabold text-[#121d27]">
            {activeDays}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
