import { useState, useEffect, useRef } from 'react';
import { useWrapped } from './hooks/useWrapped';
import { Landing } from './components/Landing';
import { Loading } from './components/Loading';
import { SummaryCard } from './components/SummaryCard';
import { StorySlide } from './components/StorySlide';
import { ProgressBar } from './components/ProgressBar';

function App() {
  const { data, loading, error, getWrapped, reset } = useWrapped();
  const [storyPlaying, setStoryPlaying] = useState(true);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const timerRef = useRef<any>(null);

  // Auto-play timer for slides
  useEffect(() => {
    if (!data || !storyPlaying) return;

    const totalSlides = 2 + (data.roast?.slides?.length || 0);

    // Clear previous timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Set 5-second timer
    timerRef.current = setInterval(() => {
      setCurrentSlideIndex((prev) => {
        if (prev + 1 >= totalSlides) {
          setStoryPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 5000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [data, storyPlaying, currentSlideIndex]);

  // Handle manual navigation (left/right taps)
  const handleNav = (direction: 'prev' | 'next') => {
    if (!data) return;
    const totalSlides = 2 + (data.roast?.slides?.length || 0);

    if (direction === 'prev') {
      setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
    } else {
      setCurrentSlideIndex((prev) => {
        if (prev + 1 >= totalSlides) {
          setStoryPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }
  };

  const skipStory = () => {
    setStoryPlaying(false);
  };

  const replayStory = () => {
    setCurrentSlideIndex(0);
    setStoryPlaying(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px] pointer-events-none" />
        <Loading />
      </div>
    );
  }

  if (data) {
    if (storyPlaying) {
      const roastSlides = data.roast?.slides || [];
      const totalSlides = 2 + roastSlides.length;
      const progress = ((currentSlideIndex + 1) / totalSlides) * 100;

      let slideTitle = '';
      let slideDesc = '';
      let isIntro = false;
      let isPersonality = false;

      if (currentSlideIndex === 0) {
        // Intro Slide
        isIntro = true;
        slideTitle = `Meet @${data.profile.username}`;
        slideDesc = `Welcome to your GitHub Wrapped. We parsed your repositories, event timestamps, commit words, and config files to assemble a savage summary of your coding activity. Prepare to be roasted.`;
      } else if (currentSlideIndex <= roastSlides.length) {
        // Roast Slides
        const activeRoast = roastSlides[currentSlideIndex - 1];
        slideTitle = activeRoast.headline;
        slideDesc = activeRoast.roast;
      } else {
        // Personality Slide
        isPersonality = true;
        slideTitle = data.personality.type;
        slideDesc = `${data.personality.description} Verdict: ${data.roast.verdict}`;
      }

      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-6 relative overflow-hidden select-none">
          {/* Background Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] pointer-events-none" />
          <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px] pointer-events-none" />

          {/* Top Header Bar */}
          <div className="w-full max-w-xl mx-auto space-y-4 z-20">
            <ProgressBar progress={progress} />
            <div className="flex justify-between items-center px-2">
              <span className="text-slate-500 text-xs font-mono">
                Slide {currentSlideIndex + 1} of {totalSlides}
              </span>
              <button
                onClick={skipStory}
                className="px-3 py-1 bg-slate-900/60 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-400 hover:text-slate-100 text-xs font-medium transition-all"
              >
                Skip
              </button>
            </div>
          </div>

          {/* Story Slide Display & Click Zones */}
          <div className="flex-1 flex items-center justify-center py-8 relative z-10">
            {/* Left Tap Zone */}
            <div
              onClick={() => handleNav('prev')}
              className="absolute left-0 top-0 bottom-0 w-[30%] cursor-w-resize z-20"
              title="Previous Slide"
            />
            {/* Right Tap Zone */}
            <div
              onClick={() => handleNav('next')}
              className="absolute right-0 top-0 bottom-0 w-[70%] cursor-e-resize z-20"
              title="Next Slide"
            />

            <div className="w-full z-10 pointer-events-none">
              {isIntro ? (
                <div className="p-8 bg-slate-900/60 rounded-3xl border border-slate-800/80 backdrop-blur-md max-w-xl mx-auto text-center shadow-2xl space-y-6">
                  <div className="flex justify-center mb-2">
                    <img
                      src={data.profile.avatarUrl}
                      alt={data.profile.username}
                      className="w-24 h-24 rounded-full border-4 border-purple-500 shadow-xl"
                    />
                  </div>
                  <h2 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
                    {slideTitle}
                  </h2>
                  <p className="text-slate-300 text-base leading-relaxed">{slideDesc}</p>
                  <p className="text-slate-500 text-xs font-mono animate-pulse">
                    Tap the right side of the screen to proceed...
                  </p>
                </div>
              ) : isPersonality ? (
                <div className="p-8 bg-slate-900/60 rounded-3xl border border-slate-800/80 backdrop-blur-md max-w-xl mx-auto text-center shadow-2xl space-y-6">
                  <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full text-xs font-semibold tracking-wider uppercase">
                    Your Persona
                  </span>
                  <h2 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                    {slideTitle}
                  </h2>
                  <p className="text-slate-300 text-base leading-relaxed">{slideDesc}</p>

                  <div className="grid grid-cols-2 gap-4 mt-6 text-left">
                    <div className="p-3 bg-red-950/20 rounded-xl border border-red-900/20">
                      <span className="text-xs font-semibold text-red-400 uppercase tracking-wider block mb-1">Red Flag</span>
                      <p className="text-slate-300 text-xs">{data.personality.redFlag}</p>
                    </div>
                    <div className="p-3 bg-green-950/20 rounded-xl border border-green-900/20">
                      <span className="text-xs font-semibold text-green-400 uppercase tracking-wider block mb-1">Green Flag</span>
                      <p className="text-slate-300 text-xs">{data.personality.greenFlag}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <StorySlide title={slideTitle} description={slideDesc} />
              )}
            </div>
          </div>

          {/* Bottom Footer Help */}
          <div className="w-full max-w-xl mx-auto text-center text-slate-600 text-xs font-mono pointer-events-none z-20">
            Tap Left for Prev • Tap Right for Next
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px] pointer-events-none" />
        <SummaryCard data={data} onReset={reset} onReplay={replayStory} />
      </div>
    );
  }

  return (
    <Landing onSearch={getWrapped} loading={loading} error={error} />
  );
}

export default App;
