import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, Volume2, VolumeX, Music, ChevronDown } from 'lucide-react';
import { FRENCH_TRACKS } from '../data/presentationData';

interface FrenchMusicPlayerProps {
  isDarkSlide: boolean;
  isPlaying: boolean;
  onPlayingChange: (playing: boolean) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  trackIndex: number;
  onTrackIndexChange: (index: number) => void;
}

export const FrenchMusicPlayer: React.FC<FrenchMusicPlayerProps> = ({
  isDarkSlide,
  isPlaying,
  onPlayingChange,
  audioRef,
  trackIndex,
  onTrackIndexChange,
}) => {
  const [volume, setVolume] = useState<number>(0.42);
  const [muted, setMuted] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const track = FRENCH_TRACKS[trackIndex] ?? FRENCH_TRACKS[0];

  // Sync audio element volume
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = muted ? 0 : volume;
  }, [volume, muted, audioRef]);

  // Register Media Session metadata for Samsung S23 Ultra & QLED TV media controls
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: 'Winteravontuur Normandië 2026',
        album: track.subtitle,
        artwork: [
          { src: './images/hero-manoir-seine.jpg', sizes: '1280x720', type: 'image/jpeg' },
        ],
      });
      navigator.mediaSession.setActionHandler('play', () => {
        audioRef.current?.play().then(() => onPlayingChange(true)).catch(() => {});
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        audioRef.current?.pause();
        onPlayingChange(false);
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        onTrackIndexChange((trackIndex + 1) % FRENCH_TRACKS.length);
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => {
        onTrackIndexChange((trackIndex - 1 + FRENCH_TRACKS.length) % FRENCH_TRACKS.length);
      });
    } catch {
      // ignore unsupported mediaSession actions
    }
  }, [track, trackIndex, audioRef, onPlayingChange, onTrackIndexChange]);

  // Close drawer on outside click
  useEffect(() => {
    if (!drawerOpen) return;
    const onDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [drawerOpen]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      onPlayingChange(false);
    } else {
      try {
        el.volume = muted ? 0 : volume;
        await el.play();
        onPlayingChange(true);
      } catch {
        onPlayingChange(false);
      }
    }
  };

  const selectTrack = async (idx: number) => {
    onTrackIndexChange(idx);
    const el = audioRef.current;
    if (!el) return;
    el.src = FRENCH_TRACKS[idx].src;
    el.volume = muted ? 0 : volume;
    try {
      await el.play();
      onPlayingChange(true);
    } catch {
      onPlayingChange(false);
    }
  };

  const nextTrack = () => {
    selectTrack((trackIndex + 1) % FRENCH_TRACKS.length);
  };

  const pillClass = isDarkSlide ? 'hud-pill hud-pill--dark' : 'hud-pill hud-pill--light';

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
        <button
          type="button"
          className={pillClass}
          onClick={togglePlay}
          title={isPlaying ? 'Pauzeer Franse muziek (M)' : 'Speel Franse muziek (M)'}
          aria-label={isPlaying ? 'Pauzeer Franse muziek' : 'Speel Franse muziek'}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          <span className={`eq-bars ${isPlaying ? '' : 'eq-bars--paused'}`} aria-hidden="true">
            <span className="eq-bar" />
            <span className="eq-bar" />
            <span className="eq-bar" />
          </span>
          <span style={{ maxWidth: '10.5rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {track.title}
          </span>
        </button>

        <button
          type="button"
          className={`${pillClass} hud-icon-btn`}
          onClick={nextTrack}
          title="Volgende Franse track"
          aria-label="Volgende Franse track"
        >
          <SkipForward size={14} />
        </button>

        <button
          type="button"
          className={`${pillClass} hud-icon-btn`}
          onClick={() => setDrawerOpen((o) => !o)}
          title="Franse jukebox & volume"
          aria-label="Open Franse jukebox"
        >
          <ChevronDown
            size={15}
            style={{
              transform: drawerOpen ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.2s ease',
            }}
          />
        </button>
      </div>

      {/* Expandable French Jukebox Popover */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'absolute',
              top: '2.75rem',
              left: 0,
              width: '21.5rem',
              padding: '1rem',
              borderRadius: '0.95rem',
              background: '#102133',
              color: '#FAF7F2',
              border: '1px solid rgba(201, 138, 62, 0.35)',
              boxShadow: '0 1.4rem 3rem rgba(0, 0, 0, 0.45)',
              zIndex: 60,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.75rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.13em',
                  color: 'var(--copper-soft)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  textTransform: 'uppercase',
                }}
              >
                <Music size={13} />
                FRANSE SFEERMUZIEK
              </span>

              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--ink-cream-soft)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
                aria-label={muted ? 'Geluid aan' : 'Geluid dempen'}
              >
                {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {FRENCH_TRACKS.map((t, idx) => {
                const active = idx === trackIndex;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => selectTrack(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '0.62rem 0.78rem',
                      borderRadius: '0.62rem',
                      border: `1px solid ${active ? 'rgba(201,138,62,0.55)' : 'rgba(250,247,242,0.1)'}`,
                      background: active ? 'rgba(201, 138, 62, 0.18)' : 'rgba(250, 247, 242, 0.04)',
                      color: '#FAF7F2',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <strong style={{ fontSize: '0.88rem' }}>{t.title}</strong>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.66rem',
                          color: active ? 'var(--copper-soft)' : 'var(--ink-cream-dim)',
                        }}
                      >
                        {active && isPlaying ? 'SPEELT' : t.subtitle.split('·')[1]?.trim() ?? 'FR'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-cream-soft)', marginTop: '0.15rem' }}>
                      {t.instruments}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Volume Slider */}
            <div
              style={{
                marginTop: '0.85rem',
                paddingTop: '0.7rem',
                borderTop: '1px solid rgba(250,247,242,0.12)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
              }}
            >
              <Volume2 size={14} color="var(--copper-soft)" />
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  setMuted(false);
                  setVolume(parseFloat(e.target.value));
                }}
                aria-label="Muziekvolume"
                style={{ flex: 1, accentColor: '#C98A3E', cursor: 'pointer' }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--ink-cream-dim)',
                  minWidth: '2.2rem',
                  textAlign: 'right',
                }}
              >
                {Math.round((muted ? 0 : volume) * 100)}%
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
