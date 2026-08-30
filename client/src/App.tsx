import { useState, useEffect, useRef } from 'react';
import { useWrapped } from './hooks/useWrapped';
import { Landing } from './components/Landing';
import { Loading } from './components/Loading';
import { SummaryCard } from './components/SummaryCard';
import { SummaryCardExport } from './components/SummaryCardExport';
import { toPng } from 'html-to-image';
import { StorySlide } from './components/StorySlide';
import { ProgressBar } from './components/ProgressBar';
import { PersonalitySlide } from './components/PersonalitySlide';
import { RedFlagSlide } from './components/RedFlagSlide';

// Stitch Components
import { Landing as StitchLanding } from './components/stitch/Landing';
import { Loading as StitchLoading } from './components/stitch/Loading';
import { StorySlide as StitchStorySlide } from './components/stitch/StorySlide';
import { ProgressBar as StitchProgressBar } from './components/stitch/ProgressBar';
import { PersonalitySlide as StitchPersonalitySlide } from './components/stitch/PersonalitySlide';
import { SummaryCard as StitchSummaryCard } from './components/stitch/SummaryCard';
import { BattleMode as StitchBattleMode } from './components/stitch/BattleMode';

function App() {
  const { data, loading, error, getWrapped, reset } = useWrapped();
  const [mode, setMode] = useState<'original' | 'stitch'>('original');

  // Switch Mode based on URL search query
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'stitch' || params.get('stitch') === 'true') {
      setMode('stitch');
    }
  }, []);

  // --- Original Spotify-Style State & Effects ---
  const [storyPlaying, setStoryPlaying] = useState(true);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const timerRef = useRef<any>(null);
  // Export handling state
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (mode !== 'original' || !data || !storyPlaying) return;

    const totalSlides = 4 + (data.roast?.slides?.length || 0);

    if (timerRef.current) clearInterval(timerRef.current);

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
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [data, storyPlaying, currentSlideIndex, mode]);

  useEffect(() => {
    if (mode !== 'original' || !data || !storyPlaying) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handleNav('prev');
      } else if (e.key === 'ArrowRight') {
        handleNav('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [data, storyPlaying, currentSlideIndex, mode]);

  const handleNav = (direction: 'prev' | 'next') => {
    if (!data) return;
    const totalSlides = 4 + (data.roast?.slides?.length || 0);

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

  const handleBattleModeOriginal = () => {
    setStitchBattleMode(true);
  };

  const skipStory = () => {
    setStoryPlaying(false);
  };

  const replayStory = () => {
    setCurrentSlideIndex(0);
    setStoryPlaying(true);
  };

  // Export handling function
  const handleExport = async () => {
    try {
      setExporting(true);
      const node = document.getElementById('github-wrapped-export-card');
      if (!node) throw new Error('Export element not found');
      const dataUrl = await toPng(node as HTMLElement);
      const link = document.createElement('a');
      link.href = dataUrl;
      const safeUsername = data?.profile?.username?.replace(/[^a-zA-Z0-9_-]/g, '') || 'user';
      link.download = `github-wrapped-${safeUsername}.png`;
      link.click();
    } catch (e) {
      console.error('Export failed', e);
      alert('Failed to generate image. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  // --- Stitch-Style State & Effects ---
  const [stitchPlaying, setStitchPlaying] = useState(true);
  const [stitchSlideIndex, setStitchSlideIndex] = useState(0);
  const [stitchBattleMode, setStitchBattleMode] = useState(false);
  const stitchTimerRef = useRef<any>(null);

  useEffect(() => {
    if (mode !== 'stitch' || !data || !stitchPlaying || stitchBattleMode) return;

    const totalSlides = 4 + (data.roast?.slides?.length || 0);

    if (stitchTimerRef.current) clearInterval(stitchTimerRef.current);

    stitchTimerRef.current = setInterval(() => {
      setStitchSlideIndex((prev) => {
        if (prev + 1 >= totalSlides) {
          setStitchPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 5000);

    return () => {
      if (stitchTimerRef.current) clearInterval(stitchTimerRef.current);
    };
  }, [data, stitchPlaying, stitchSlideIndex, stitchBattleMode, mode]);

  useEffect(() => {
    if (mode !== 'stitch' || !data || !stitchPlaying || stitchBattleMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handleStitchNav('prev');
      } else if (e.key === 'ArrowRight') {
        handleStitchNav('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [data, stitchPlaying, stitchSlideIndex, stitchBattleMode, mode]);

  const handleStitchNav = (direction: 'prev' | 'next') => {
    if (!data) return;
    const totalSlides = 4 + (data.roast?.slides?.length || 0);

    if (direction === 'prev') {
      setStitchSlideIndex((prev) => Math.max(0, prev - 1));
    } else {
      setStitchSlideIndex((prev) => {
        if (prev + 1 >= totalSlides) {
          setStitchPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }
  };

  const getStatValue = (key: string, stats: any) => {
    switch (key) {
      case 'commits': return stats.totalCommits;
      case 'night_owl': return `${stats.nightCommitPercentage}%`;
      case 'bug_squasher': return stats.bugsFixed;
      case 'chaos_creator': return stats.reverts;
      case 'active_days': return stats.mostActiveDay || 'Saturday';
      default: return stats.totalCommits || 0;
    }
  };

  // Battle mode can be entered independently of mode or wrapped data
  if (stitchBattleMode) {
    return (
      <StitchBattleMode
        onBack={() => setStitchBattleMode(false)}
      />
    );
  }

  // --- RENDER ORIGINAL MODE ---
  if (mode === 'original') {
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
          const activeRoast = roastSlides[currentSlideIndex - 1];
          renderComponent = (
            <StorySlide title={activeRoast.headline} description={activeRoast.roast} />
          );
        } else if (currentSlideIndex === roastSlides.length + 1) {
          renderComponent = (
            <PersonalitySlide type={data.personality.type} />
          );
        } else if (currentSlideIndex === roastSlides.length + 2) {
          renderComponent = (
            <RedFlagSlide flagType="red" description={data.personality.redFlag} />
          );
        } else {
          renderComponent = (
            <RedFlagSlide flagType="green" description={data.personality.greenFlag} />
          );
        }

        return (
          <div className="min-h-screen bg-[#fafbfc] text-[#24292e] flex flex-col justify-between p-6 relative overflow-hidden select-none font-sans">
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

            <div className="flex-1 flex items-center justify-center py-8 relative z-10">
              <div
                onClick={() => handleNav('prev')}
                className="absolute left-0 top-0 bottom-0 w-[30%] cursor-w-resize z-20"
                title="Previous Slide"
              />
              <div
                onClick={() => handleNav('next')}
                className="absolute right-0 top-0 bottom-0 w-[70%] cursor-e-resize z-20"
                title="Next Slide"
              />
              <div className="w-full z-10 pointer-events-none">{renderComponent}</div>
            </div>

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
            onExport={handleExport}
            exporting={exporting}
            onBattleMode={handleBattleModeOriginal}
          />
          {/* Hidden export card for PNG generation */}
          <div style={{ position: 'absolute', left: '-10000px', top: 0 }}>
            <SummaryCardExport data={data} mode={mode} />
          </div>
        </div>
      );
    }

    return <Landing onSearch={getWrapped} loading={loading} error={error} onBattleMode={() => setStitchBattleMode(true)} />;
  }

  // --- RENDER STITCH MODE ---
  if (loading) {
    return <StitchLoading />;
  }

  if (data) {
    if (stitchPlaying) {
      const roastSlides = data.roast?.slides || [];
      const totalSlides = 4 + roastSlides.length;
      const progress = ((stitchSlideIndex + 1) / totalSlides) * 100;

      let renderComponent = null;

      if (stitchSlideIndex === 0) {
        // Intro Slide
        renderComponent = (
          <div className="w-full max-w-xl mx-auto px-6 text-center space-y-6 font-sans">
            <div className="flex justify-center">
              <img
                src={data.profile.avatarUrl}
                alt={data.profile.username}
                className="w-20 h-20 rounded-full border border-[#707a6f]/20 shadow-sm"
              />
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-[#121d27] uppercase tracking-tight leading-none">
              Meet @{data.profile.username}
            </h1>
            <p className="text-base sm:text-lg text-[#5b5e66] leading-relaxed max-w-lg mx-auto font-medium">
              We parsed your activity timeline, active repositories, nighttime check-ins, and commit names to build a savage review of your work. Let's see what we found.
            </p>
          </div>
        );
      } else if (stitchSlideIndex <= roastSlides.length) {
        // Roast slides
        const activeRoast = roastSlides[stitchSlideIndex - 1];
        const val = getStatValue(activeRoast.statKey, data.stats);
        renderComponent = (
          <StitchStorySlide
            label={activeRoast.headline}
            value={val}
            description={activeRoast.roast}
          />
        );
      } else if (stitchSlideIndex === roastSlides.length + 1) {
        // Personality slide
        renderComponent = (
          <StitchPersonalitySlide
            type={data.personality.type}
            description={data.personality.description}
            stats={data.stats}
          />
        );
      } else if (stitchSlideIndex === roastSlides.length + 2) {
        // Red flag
        renderComponent = (
          <StitchStorySlide
            label="YOUR BIGGEST RED FLAG"
            value="🚩"
            description={data.personality.redFlag}
          />
        );
      } else {
        // Green flag
        renderComponent = (
          <StitchStorySlide
            label="WE'LL GIVE YOU THIS"
            value="💚"
            description={data.personality.greenFlag}
          />
        );
      }

      return (
        <div className="min-h-screen bg-[#f7f9ff] text-[#121d27] flex flex-col justify-between p-6 relative overflow-hidden select-none font-sans">
          {/* Background Radial Dots */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none" 
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, #707a6f 1px, transparent 0)',
              backgroundSize: '32px 32px'
            }}
          />

          {/* Stitch Corner Anchors */}
          <div className="absolute top-8 left-8 w-4 h-4 border-t border-l border-[#707a6f]/20"></div>
          <div className="absolute top-8 right-8 w-4 h-4 border-t border-r border-[#707a6f]/20"></div>
          <div className="absolute bottom-8 left-8 w-4 h-4 border-b border-l border-[#707a6f]/20"></div>
          <div className="absolute bottom-8 right-8 w-4 h-4 border-b border-r border-[#707a6f]/20"></div>

          {/* Thin Progress bar */}
          <StitchProgressBar progress={progress} />

          {/* Header branding */}
          <header className="w-full max-w-xl mx-auto flex justify-between items-center z-30 pt-4 px-2">
            <span className="font-mono text-[9px] text-[#5b5e66] uppercase tracking-widest font-semibold">
              Slide {stitchSlideIndex + 1} of {totalSlides}
            </span>
            <button
              onClick={() => setStitchPlaying(false)}
              className="px-3 py-1 bg-white hover:bg-[#fafbfc] border border-[#707a6f]/20 rounded-none text-[#5b5e66] hover:text-[#121d27] font-mono text-[10px] font-bold uppercase tracking-wider shadow-sm transition-all focus:outline-none"
            >
              Skip
            </button>
          </header>

          {/* Click zones */}
          <div className="flex-1 flex items-center justify-center py-8 relative z-10">
            <div
              onClick={() => handleStitchNav('prev')}
              className="absolute left-0 top-0 bottom-0 w-[30%] cursor-w-resize z-20"
              title="Previous Slide"
            />
            <div
              onClick={() => handleStitchNav('next')}
              className="absolute right-0 top-0 bottom-0 w-[70%] cursor-e-resize z-20"
              title="Next Slide"
            />
            <div className="w-full z-10 pointer-events-none">{renderComponent}</div>
          </div>

          {/* Footer controls guide */}
          <div className="w-full max-w-xl mx-auto text-center text-[#6a737d] text-[9px] font-mono uppercase tracking-widest pointer-events-none z-30">
            Tap Left/Right or use Arrow Keys to navigate
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#f7f9ff] text-[#121d27] flex flex-col items-center justify-center p-6 select-none font-sans relative overflow-hidden">
        {/* Background Radial Dots */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #707a6f 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }}
        />
        <StitchSummaryCard
          data={data}
          onReset={reset}
          onReplay={replayStory}
          onBattleMode={() => setStitchBattleMode(true)}
        />
      </div>
    );
  }

  return <StitchLanding onSearch={getWrapped} loading={loading} error={error} onBattleMode={() => setStitchBattleMode(true)} />;
}

export default App;
