import { useState, useEffect, useRef } from 'react';
import { useWrapped } from './hooks/useWrapped';
import { Landing } from './components/Landing';
import { Loading } from './components/Loading';
import { SummaryCard } from './components/SummaryCard';
import { StorySlide } from './components/StorySlide';
import { ProgressBar } from './components/ProgressBar';
import { PersonalitySlide } from './components/PersonalitySlide';
import { RedFlagSlide } from './components/RedFlagSlide';

function App() {
  const { data, loading, error, getWrapped, reset } = useWrapped();
  const [storyPlaying, setStoryPlaying] = useState(true);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const timerRef = useRef<any>(null);

  // Auto-play timer for slides
  useEffect(() => {
    if (!data || !storyPlaying) return;

    const roastSlidesCount = data.roast?.slides?.length || 0;
    const totalSlides = 4 + roastSlidesCount;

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

  // Hook up keyboard arrow navigation
  useEffect(() => {
    if (!data || !storyPlaying) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handleNav('prev');
      } else if (e.key === 'ArrowRight') {
        handleNav('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [data, storyPlaying, currentSlideIndex]);

  // Handle manual navigation (left/right taps or arrows)
  const handleNav = (direction: 'prev' | 'next') => {
    if (!data) return;
    const roastSlidesCount = data.roast?.slides?.length || 0;
    const totalSlides = 4 + roastSlidesCount;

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

  const handleBattleMode = () => {
    alert('Battle Mode is coming soon! Get ready to challenge other developers.');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fafbfc] text-[#24292e] flex flex-col items-center justify-center p-6 select-none font-sans">
        <Loading />
      </div>
    );
  }

  if (data) {
    if (storyPlaying) {
      const roastSlides = data.roast?.slides || [];
      const totalSlides = 4 + roastSlides.length;
      const progress = ((currentSlideIndex + 1) / totalSlides) * 100;

      let renderComponent = null;

      if (currentSlideIndex === 0) {
        // Slide 0: Meet @username Intro slide
        renderComponent = (
          <div className="w-full max-w-xl mx-auto px-6 text-center space-y-6">
            <div className="flex justify-center">
              <img
                src={data.profile.avatarUrl}
                alt={data.profile.username}
                className="w-24 h-24 rounded-full border border-[#e1e4e6] shadow-sm"
              />
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-[#24292e] leading-tight tracking-tight uppercase break-words font-sans">
              Meet @{data.profile.username}
            </h1>
            <p className="text-lg sm:text-2xl text-[#586069] leading-relaxed tracking-tight max-w-lg mx-auto font-sans font-medium">
              We parsed your activity timeline, active repositories, nighttime check-ins, and commit names to build a savage review of your work. Let's see what we found.
            </p>
          </div>
        );
      } else if (currentSlideIndex <= roastSlides.length) {
        // Slide 1..N: Roast slides
        const activeRoast = roastSlides[currentSlideIndex - 1];
        renderComponent = (
          <StorySlide
            title={activeRoast.headline}
            description={activeRoast.roast}
          />
        );
      } else if (currentSlideIndex === roastSlides.length + 1) {
        // Slide N+1: Developer type slide
        renderComponent = (
          <PersonalitySlide type={data.personality.type} />
        );
      } else if (currentSlideIndex === roastSlides.length + 2) {
        // Slide N+2: Red Flag
        renderComponent = (
          <RedFlagSlide
            flagType="red"
            description={data.personality.redFlag}
          />
        );
      } else {
        // Slide N+3: Green Flag
        renderComponent = (
          <RedFlagSlide
            flagType="green"
            description={data.personality.greenFlag}
          />
        );
      }

      return (
        <div className="min-h-screen bg-[#fafbfc] text-[#24292e] flex flex-col justify-between p-6 relative overflow-hidden select-none font-sans">
          {/* Top Progress bar and Skip button */}
          <div className="w-full max-w-xl mx-auto space-y-4 z-30">
            <ProgressBar progress={progress} />
            <div className="flex justify-between items-center px-2">
              <span className="text-xs text-[#586069] font-mono">
                Slide {currentSlideIndex + 1} of {totalSlides}
              </span>
              <button
                onClick={skipStory}
                className="px-3 py-1 bg-white hover:bg-[#f6f8fa] border border-[#e1e4e6] rounded-lg text-[#586069] hover:text-[#24292e] text-xs font-semibold shadow-sm transition-all focus:outline-none"
              >
                Skip
              </button>
            </div>
          </div>

          {/* Full Screen click target areas */}
          <div className="flex-1 flex items-center justify-center py-8 relative z-10">
            {/* Prev Tap Zone */}
            <div
              onClick={() => handleNav('prev')}
              className="absolute left-0 top-0 bottom-0 w-[30%] cursor-w-resize z-20"
              title="Previous Slide"
            />
            {/* Next Tap Zone */}
            <div
              onClick={() => handleNav('next')}
              className="absolute right-0 top-0 bottom-0 w-[70%] cursor-e-resize z-20"
              title="Next Slide"
            />

            <div className="w-full z-10 pointer-events-none">
              {renderComponent}
            </div>
          </div>

          {/* Footer Guide text */}
          <div className="w-full max-w-xl mx-auto text-center text-[#6a737d] text-[10px] font-mono uppercase tracking-wider pointer-events-none z-30">
            Tap left/right or use Arrow Keys to navigate
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#fafbfc] text-[#24292e] flex flex-col items-center justify-center p-6 select-none font-sans">
        <SummaryCard
          data={data}
          onReset={reset}
          onReplay={replayStory}
          onBattleMode={handleBattleMode}
        />
      </div>
    );
  }

  return (
    <Landing onSearch={getWrapped} loading={loading} error={error} />
  );
}

export default App;
