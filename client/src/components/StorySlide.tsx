import { motion } from 'framer-motion';

interface StorySlideProps {
  title: string;
  description: string;
}

export function StorySlide({ title, description }: StorySlideProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full max-w-xl mx-auto px-6 text-center select-none"
    >
      <h1 className="text-4xl sm:text-6xl font-extrabold text-[#24292e] leading-tight tracking-tight uppercase break-words mb-6 font-sans">
        {title}
      </h1>
      <p className="text-lg sm:text-2xl text-[#586069] leading-relaxed tracking-tight max-w-lg mx-auto font-sans font-medium">
        {description}
      </p>
    </motion.div>
  );
}
