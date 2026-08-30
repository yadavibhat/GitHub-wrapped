

interface StorySlideProps {
  title: string;
  description: string;
}

export function StorySlide({ title, description }: StorySlideProps) {
  return (
    <div className="p-8 bg-slate-900/60 rounded-3xl border border-slate-800/80 backdrop-blur-md max-w-xl mx-auto text-center shadow-2xl">
      <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400 mb-4">
        {title}
      </h2>
      <p className="text-slate-300 text-lg leading-relaxed">{description}</p>
    </div>
  );
}
