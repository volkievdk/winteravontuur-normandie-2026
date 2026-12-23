import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Tv,
  Smartphone,
} from 'lucide-react';
import { FRENCH_TRACKS, SLIDES } from './data/presentationData';
import { FrenchMusicPlayer } from './components/FrenchMusicPlayer';
import { SlideGridModal } from './components/SlideGridModal';
import { SamsungTvModal } from './components/SamsungTvModal';
import { Slide01Opening } from './slides/Slide01Opening';
import { Slide02Metrics } from './slides/Slide02Metrics';
import { Slide03Resort } from './slides/Slide03Resort';
import { Slide04Map } from './slides/Slide04Map';
import { Slide05Roadmap } from './slides/Slide05Roadmap';
import { Slide06Day1 } from './slides/Slide06Day1';
import { Slide07Day2 } from './slides/Slide07Day2';
import { Slide08Day3 } from './slides/Slide08Day3';
import { Slide09Monet } from './slides/Slide09Monet';
import { Slide09Day4 } from './slides/Slide09Day4';
import { Slide10Dining } from './slides/Slide10Dining';
import { Slide11Checklist } from './slides/Slide11Checklist';
import { Slide12Closing } from './slides/Slide12Closing';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '4.5%' : '-4.5%',
    opacity: 0,
    scale: 0.992,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '-4.5%' : '4.5%',
    opacity: 0,
    scale: 0.992,
  }),
};

export function App() {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [gridOpen, setGridOpen] = useState<boolean>(false);
  const [tvModalOpen, setTvModalOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [hudActive, setHudActive] = useState<boolean>(true);
  const [wakeLockActive, setWakeLockActive] = useState<boolean>(false);

  // French Audio State
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [trackIndex, setTrackIndex] = useState<number>(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  // Touch swipe tracking (Samsung S23 Ultra / iPad)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const hudTimerRef = useRef<number | null>(null);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  const totalSlides = SLIDES.length;
  const currentMeta = SLIDES[slideIndex];
  const isDarkSlide = currentMeta.theme === 'dark';

  const wakeHud = useCallback(() => {
    setHudActive(true);
    if (hudTimerRef.current) window.clearTimeout(hudTimerRef.current);
    hudTimerRef.current = window.setTimeout(() => setHudActive(false), 4200);
  }, []);

  useEffect(() => {
    wakeHud();
    return () => {
      if (hudTimerRef.current) window.clearTimeout(hudTimerRef.current);
    };
  }, [wakeHud]);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      if (clamped === slideIndex) return;
      setDirection(clamped > slideIndex ? 1 : -1);
      setSlideIndex(clamped);
      wakeHud();
    },
    [slideIndex, totalSlides, wakeHud]
  );

  const nextSlide = useCallback(() => {
    if (slideIndex < totalSlides - 1) goToSlide(slideIndex + 1);
  }, [slideIndex, totalSlides, goToSlide]);

  const prevSlide = useCallback(() => {
    if (slideIndex > 0) goToSlide(slideIndex - 1);
  }, [slideIndex, goToSlide]);

  // Screen Wake Lock (prevents S23 Ultra from dimming during Smart View / TV presentation)
  const requestWakeLock = useCallback(async () => {
    try {
      if ('wakeLock' in navigator && !wakeLockRef.current) {
        const sentinel = await navigator.wakeLock.request('screen');
        wakeLockRef.current = sentinel;
        setWakeLockActive(true);
        sentinel.addEventListener('release', () => {
          wakeLockRef.current = null;
          setWakeLockActive(false);
        });
      }
    } catch {
      // ignore if unsupported or blocked
    }
  }, []);

  useEffect(() => {
    const onVisChange = () => {
      if (document.visibilityState === 'visible' && (isFullscreen || isMusicPlaying)) {
        requestWakeLock();
      }
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, [isFullscreen, isMusicPlaying, requestWakeLock]);

  // Fullscreen toggle (F key or button)
  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        requestWakeLock();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore on iOS Safari where Fullscreen API is limited
    }
  }, [requestWakeLock]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Start French music + advance from Slide 1
  const handleStartWithMusic = useCallback(async () => {
    requestWakeLock();
    const el = audioRef.current;
    if (el && !isMusicPlaying) {
      try {
        el.volume = 0.42;
        await el.play();
        setIsMusicPlaying(true);
      } catch {
        // user gesture blocked fallback
      }
    }
    goToSlide(1);
  }, [isMusicPlaying, goToSlide, requestWakeLock]);

  // Auto-advance playlist when track ends
  const handleTrackEnded = () => {
    const nextIdx = (trackIndex + 1) % FRENCH_TRACKS.length;
    setTrackIndex(nextIdx);
    const el = audioRef.current;
    if (!el) return;
    el.src = FRENCH_TRACKS[nextIdx].src;
    el.play().then(() => setIsMusicPlaying(true)).catch(() => setIsMusicPlaying(false));
  };

  // Keyboard & Samsung TV Remote navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      wakeHud();

      if (e.key === 'Escape') {
        if (gridOpen) setGridOpen(false);
        if (tvModalOpen) setTvModalOpen(false);
        return;
      }

      if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setTvModalOpen(false);
        setGridOpen((o) => !o);
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        const el = audioRef.current;
        if (!el) return;
        if (isMusicPlaying) {
          el.pause();
          setIsMusicPlaying(false);
        } else {
          el.play().then(() => setIsMusicPlaying(true)).catch(() => {});
        }
        return;
      }

      if (gridOpen || tvModalOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        if (e.key === ' ' && target && target.tagName === 'BUTTON') return;
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gridOpen, tvModalOpen, isMusicPlaying, nextSlide, prevSlide, goToSlide, totalSlides, toggleFullscreen, wakeHud]);

  // Touch Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    wakeHud();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || gridOpen || tvModalOpen) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const dx = endX - touchStartRef.current.x;
    const dy = endY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  };

  const renderSlide = () => {
    switch (slideIndex) {
      case 0:
        return (
          <Slide01Opening
            onStartWithMusic={handleStartWithMusic}
            isMusicPlaying={isMusicPlaying}
          />
        );
      case 1:
        return <Slide02Metrics />;
      case 2:
        return <Slide03Resort />;
      case 3:
        return <Slide04Map />;
      case 4:
        return <Slide05Roadmap onJumpToSlide={goToSlide} />;
      case 5:
        return <Slide06Day1 />;
      case 6:
        return <Slide07Day2 />;
      case 7:
        return <Slide08Day3 />;
      case 8:
        return <Slide09Monet />;
      case 9:
        return <Slide09Day4 />;
      case 10:
        return <Slide10Dining />;
      case 11:
        return <Slide11Checklist />;
      case 12:
        return (
          <Slide12Closing
            onRestart={() => goToSlide(0)}
            onOpenOverview={() => setGridOpen(true)}
          />
        );
      default:
        return null;
    }
  };

  const pillClass = isDarkSlide ? 'hud-pill hud-pill--dark' : 'hud-pill hud-pill--light';
  const arrowThemeClass = isDarkSlide ? 'nav-arrow--dark' : 'nav-arrow--light';

  return (
    <div
      className="presentation-viewport"
      onMouseMove={wakeHud}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Hidden French Audio Element */}
      <audio
        ref={audioRef}
        src={FRENCH_TRACKS[trackIndex].src}
        preload="auto"
        onEnded={handleTrackEnded}
      />

      {/* Exact 16:9 4K-Crisp Presentation Stage */}
      <main className="presentation-stage" aria-label="Winteravontuur in Normandië 2026 Presentatie">
        {/* Top Floating HUD */}
        <header className={`hud-top ${hudActive || gridOpen || tvModalOpen ? 'hud-top--active' : 'hud-top--quiet'}`}>
          {/* Left: French Music Jukebox */}
          <div className="hud-cluster">
            <FrenchMusicPlayer
              isDarkSlide={isDarkSlide}
              isPlaying={isMusicPlaying}
              onPlayingChange={setIsMusicPlaying}
              audioRef={audioRef}
              trackIndex={trackIndex}
              onTrackIndexChange={setTrackIndex}
            />
          </div>

          {/* Right: Slide Counter, Samsung TV Guide, Grid (G), Fullscreen (F) */}
          <div className="hud-cluster">
            <span
              className={pillClass}
              style={{ fontFamily: 'var(--font-mono)', cursor: 'default', pointerEvents: 'none' }}
            >
              {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>

            <button
              type="button"
              className={pillClass}
              onClick={() => setTvModalOpen(true)}
              title="Afspelen vanaf Samsung S23 Ultra op Samsung QE50Q7FA 4K TV"
            >
              <Tv size={14} />
              <span>Samsung TV</span>
            </button>

            <button
              type="button"
              className={pillClass}
              onClick={() => setGridOpen(true)}
              title="Slide-overzicht (toets G)"
            >
              <LayoutGrid size={14} />
              <span>Overzicht</span>
            </button>

            <button
              type="button"
              className={`${pillClass} hud-icon-btn`}
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Verlaat volledig scherm (F)' : 'Volledig scherm voor TV (F)'}
              aria-label={isFullscreen ? 'Verlaat volledig scherm' : 'Volledig scherm'}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </header>

        {/* Animated Slide Canvas */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={currentMeta.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'absolute', inset: 0 }}
            aria-label={`Slide ${currentMeta.id}: ${currentMeta.shortTitle}`}
          >
            {renderSlide()}
          </motion.section>
        </AnimatePresence>

        {/* Subtle Clickable Left / Right Navigation Arrows */}
        {slideIndex > 0 && (
          <button
            type="button"
            className={`nav-arrow nav-arrow--left ${arrowThemeClass} ${hudActive ? '' : 'nav-arrow--quiet'}`}
            onClick={prevSlide}
            aria-label="Vorige slide"
            title="Vorige slide (←)"
          >
            <ChevronLeft size={20} />
          </button>
        )}

        {slideIndex < totalSlides - 1 && (
          <button
            type="button"
            className={`nav-arrow nav-arrow--right ${arrowThemeClass} ${hudActive ? '' : 'nav-arrow--quiet'}`}
            onClick={nextSlide}
            aria-label="Volgende slide"
            title="Volgende slide (→ of spatie)"
          >
            <ChevronRight size={20} />
          </button>
        )}

        {/* Subtle Footer Metadata */}
        <div
          className={`slide-footer-meta ${
            isDarkSlide ? 'slide-footer-meta--dark' : 'slide-footer-meta--light'
          }`}
        >
          <span>WINTERAVONTUUR NORMANDIË 2026</span>
          <span>
            {currentMeta.dayBadge &&
            !currentMeta.shortTitle.toUpperCase().startsWith(currentMeta.dayBadge)
              ? `${currentMeta.dayBadge} · ${currentMeta.shortTitle}`
              : currentMeta.shortTitle}
          </span>
        </div>

        {/* Bottom Progress Bar */}
        <div className="progress-track" role="progressbar" aria-valuenow={slideIndex + 1} aria-valuemin={1} aria-valuemax={totalSlides}>
          <div
            className="progress-fill"
            style={{ width: `${((slideIndex + 1) / totalSlides) * 100}%` }}
          />
        </div>

        {/* Modals inside 16:9 Stage */}
        <AnimatePresence>
          {gridOpen && (
            <SlideGridModal
              currentIndex={slideIndex}
              onSelectSlide={goToSlide}
              onClose={() => setGridOpen(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {tvModalOpen && (
            <SamsungTvModal
              onClose={() => setTvModalOpen(false)}
              onEnterFullscreen={toggleFullscreen}
              wakeLockActive={wakeLockActive}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Portrait Mobile Helper Banner (for Samsung S23 Ultra before rotating) */}
      <div className="rotate-hint" aria-live="polite">
        <Smartphone size={15} color="#DFAD6B" style={{ transform: 'rotate(90deg)' }} />
        <span>Draai je S23 Ultra horizontaal voor volledig 16:9 TV-beeld</span>
      </div>
    </div>
  );
}

export default App;
