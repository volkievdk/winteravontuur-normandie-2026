import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Laugh, Compass } from 'lucide-react';
import { MONET_MOODS } from '../data/presentationData';
import { ImageSourceBadge } from '../components/ImageSourceBadge';

export const Slide09Monet: React.FC = () => {
  const [moodIdx, setMoodIdx] = useState(0);
  const active = MONET_MOODS[moodIdx] ?? MONET_MOODS[0];

  const stories = [
    {
      icon: Sun,
      accent: '#C98A3E',
      tint: 'var(--copper-tint)',
      title: 'Niet de stenen, maar het licht (1892–1894)',
      text: 'Monet huurde kamers recht tegenover het plein (o.a. boven het huidige Office de Tourisme), zette meerdere schilderezels naast elkaar en wisselde van doek zodra de zon verschoof.',
    },
    {
      icon: Laugh,
      accent: '#B85D43',
      tint: 'var(--terracotta-tint)',
      title: 'Grappig weetje',
      text: 'Hij was zó geobsedeerd door het licht op de buitenkant, dat hij pas nadat alle 30 schilderijen klaar waren voor het eerst binnen in de kathedraal keek!',
    },
    {
      icon: Compass,
      accent: '#1F7A7A',
      tint: 'var(--teal-tint)',
      title: 'Onze live opdracht op het plein (di 29 dec)',
      text: 'Ga met je rug tegen het Office de Tourisme staan (Monets exacte hoek) en kies samen welke van de 4 lichtversies het best past bij het weer van dat moment!',
    },
  ];

  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ paddingTop: '3.7rem', paddingBottom: '2.7rem', justifyContent: 'space-between' }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1.5rem' }}
        >
          <div>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              KUNST &amp; LICHT IN ROUEN · SPEURTOCHT OP HET PLEIN
            </div>
            <h2 className="slide-title slide-title--lg" style={{ marginTop: '0.4rem' }}>
              Eén kathedraal, 30 schilderijen van <em>Claude Monet</em>
            </h2>
          </div>

          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--ink-muted)',
              textAlign: 'right',
            }}
          >
            Klik op een lichtstand om de echte Monet-doeken te wisselen →
          </span>
        </motion.div>

        {/* Main Split: Left Interactive Monet Painting & 4-State Switcher | Right 3 Family Story Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.16fr 1fr',
            gap: '2rem',
            marginTop: '1.1rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Left: Real Monet Painting + Live Light Glow + 4-Button Switcher */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', minHeight: 0 }}>
            {/* Museum Frame Panel */}
            <div
              className="surface-card"
              style={{
                flex: 1,
                minHeight: 0,
                padding: '0.95rem 1.15rem',
                background: `radial-gradient(ellipse 80% 80% at 32% 45%, ${active.glowColor} 0%, #102031 78%)`,
                border: '1px solid rgba(201, 138, 62, 0.35)',
                color: '#FAF7F2',
                display: 'grid',
                gridTemplateColumns: '15.2rem 1fr',
                gap: '1.2rem',
                alignItems: 'stretch',
                transition: 'background 0.45s ease',
              }}
            >
              {/* Framed Real Painting */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: '0.62rem',
                  overflow: 'hidden',
                  border: '3px solid rgba(223, 173, 107, 0.55)',
                  boxShadow: '0 1rem 2.4rem rgba(0, 0, 0, 0.48)',
                  background: '#0A1520',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.id}
                    src={active.image}
                    alt={`Claude Monet — Cathédrale de Rouen (${active.frenchTitle})`}
                    initial={{ opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.34 }}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </AnimatePresence>
                <ImageSourceBadge
                  variant="real-painting"
                  label="Echt schilderij"
                  compact
                  position="bottom-right"
                />
              </div>

              {/* Painting Live Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '0.35rem 0.2rem',
                  }}
                >
                  <div>
                    <span className="mono-badge mono-badge--dark">{active.year}</span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.78rem',
                        fontWeight: 700,
                        fontStyle: 'italic',
                        color: '#FFFDF9',
                        marginTop: '0.62rem',
                        lineHeight: 1.1,
                      }}
                    >
                      {active.emoji} {active.frenchTitle}
                    </h3>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        color: 'var(--copper-soft)',
                        fontWeight: 600,
                        marginTop: '0.26rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                      }}
                    >
                      {active.dutchLabel}
                    </div>

                    <p
                      style={{
                        fontSize: '0.95rem',
                        color: '#FAF7F2',
                        fontWeight: 600,
                        marginTop: '0.78rem',
                        lineHeight: 1.38,
                      }}
                    >
                      {active.colors}
                    </p>
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--ink-cream-soft)',
                        marginTop: '0.45rem',
                        lineHeight: 1.44,
                      }}
                    >
                      {active.description}
                    </p>
                  </div>

                  {/* Color Swatches + Museum Credit */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.48rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.65rem',
                          color: 'var(--ink-cream-dim)',
                          letterSpacing: '0.08em',
                        }}
                      >
                        PALET:
                      </span>
                      {active.swatch.map((hex) => (
                        <span
                          key={hex}
                          style={{
                            width: '1.15rem',
                            height: '1.15rem',
                            borderRadius: '999px',
                            background: hex,
                            border: '1.5px solid rgba(250,247,242,0.55)',
                          }}
                        />
                      ))}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--ink-cream-dim)',
                      }}
                    >
                      Collectie: {active.museum}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive 4-State Light Switcher Buttons */}
            <div
              role="tablist"
              aria-label="Monet Licht-Schakelaar"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '0.58rem',
                flexShrink: 0,
              }}
            >
              {MONET_MOODS.map((m, idx) => {
                const isSelected = idx === moodIdx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setMoodIdx(idx)}
                    style={{
                      padding: '0.65rem 0.6rem',
                      borderRadius: '0.72rem',
                      border: `1.5px solid ${isSelected ? 'var(--copper)' : 'var(--line-light-strong)'}`,
                      background: isSelected ? 'var(--bg-dark)' : 'var(--bg-light-elevated)',
                      color: isSelected ? '#FFFDF9' : 'var(--ink-dark)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      boxShadow: isSelected ? '0 0.45rem 1.2rem rgba(15,30,46,0.22)' : 'none',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.32rem' }}>
                      <span>{m.emoji}</span>
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {m.frenchTitle}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        color: isSelected ? 'var(--copper-soft)' : 'var(--ink-muted)',
                        marginTop: '0.16rem',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {m.dutchLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 3 Compact Story Cards for Elivia, Cédric & Mattís */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.92rem' }}>
            {stories.map((s, idx) => {
              const Icon = s.icon;
              const isMission = idx === 2;
              return (
                <motion.div
                  key={s.title}
                  className={isMission ? 'surface-card--warm' : 'surface-card'}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.14 + idx * 0.1, duration: 0.48 }}
                  style={{
                    padding: '1.15rem 1.3rem',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    border: isMission ? '1.5px solid rgba(31, 122, 122, 0.42)' : undefined,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.68rem' }}>
                    <div
                      style={{
                        width: '2.35rem',
                        height: '2.35rem',
                        borderRadius: '0.65rem',
                        background: s.tint,
                        color: s.accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={19} />
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.26rem',
                        fontWeight: 700,
                        color: 'var(--ink-dark)',
                        lineHeight: 1.18,
                      }}
                    >
                      {s.title}
                    </h3>
                  </div>

                  <p style={{ fontSize: '0.96rem', lineHeight: 1.44, color: 'var(--ink-muted)' }}>
                    {s.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
