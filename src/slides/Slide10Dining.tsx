import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronDown, ChevronUp, CheckCircle2, UtensilsCrossed } from 'lucide-react';
import { DINING_DAYS, type DiningDayCard } from '../data/presentationData';
import { ImageSourceBadge } from '../components/ImageSourceBadge';

const VOTES_STORAGE_KEY = 'normandie2026_restaurant_votes_v3';

const ACCENT_STYLES: Record<DiningDayCard['accent'], { bg: string; fg: string; tint: string }> = {
  copper: { bg: '#C98A3E', fg: '#FFFDF9', tint: 'rgba(201, 138, 62, 0.13)' },
  teal: { bg: '#1F7A7A', fg: '#FFFDF9', tint: 'rgba(31, 122, 122, 0.12)' },
  terracotta: { bg: '#B85D43', fg: '#FFFDF9', tint: 'rgba(184, 93, 67, 0.12)' },
};

export const Slide10Dining: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [votes, setVotes] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(VOTES_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return {
      'zondag-canisses': 0,
      'maandag-big-beef': 0,
      'dinsdag-boom-boom': 0,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(VOTES_STORAGE_KEY, JSON.stringify(votes));
    } catch {
      // ignore
    }
  }, [votes]);

  const handleVote = (id: string) => {
    setVotes((prev) => {
      const current = prev[id] ?? 0;
      return { ...prev, [id]: current >= 5 ? 0 : current + 1 };
    });
  };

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
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}
        >
          <div>
            <div className="eyebrow eyebrow--terracotta">
              <span className="eyebrow-rule" />
              CULINAIR OVERZICHT · 100% VAKANTIE · 0× KOKEN
            </div>
            <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.4rem' }}>
              Waar gaan we <em>lekker eten?</em>
            </h2>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--ink-muted)',
              textAlign: 'right',
            }}
          >
            Alle 3 hoofdetentjes staan vast · Tik op het hartje om je favoriet te stemmen!
          </div>
        </motion.div>

        {/* 3 Definitive Day Cards with Green Bevestigd Badges & Family Heart Votes */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.3rem',
            marginTop: '1.1rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {DINING_DAYS.map((day, idx) => {
            const style = ACCENT_STYLES[day.accent];
            const isExpanded = expandedId === day.id;
            const voteCount = votes[day.id] ?? 0;
            const res = day.confirmedRestaurant;

            return (
              <motion.div
                key={day.id}
                className="surface-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.09, duration: 0.5 }}
                style={{
                  padding: '1.1rem 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: 0,
                  overflow: 'hidden',
                }}
              >
                <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
                  {/* Day & Green Bevestigd Row */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.45rem' }}>
                    <span className="mono-badge" style={{ background: style.bg, color: style.fg }}>
                      {day.dayLabel}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.26rem',
                        padding: '0.24rem 0.56rem',
                        borderRadius: '999px',
                        background: 'rgba(26, 127, 86, 0.14)',
                        border: '1px solid rgba(26, 127, 86, 0.32)',
                        color: '#146243',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                      }}
                    >
                      <CheckCircle2 size={13} />
                      Bevestigd
                    </span>
                  </div>

                  {/* Confirmed Restaurant Name */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.46rem',
                      fontWeight: 700,
                      color: 'var(--ink-dark)',
                      marginTop: '0.62rem',
                      lineHeight: 1.12,
                    }}
                  >
                    {res.name}
                  </h3>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: style.bg,
                      fontWeight: 600,
                      marginTop: '0.18rem',
                    }}
                  >
                    {res.time} · {res.location}
                  </div>

                  {/* Expandable Main vs Overdag/Extra Stops */}
                  <AnimatePresence mode="wait">
                    {!isExpanded ? (
                      <motion.div
                        key="main"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        style={{ marginTop: '0.68rem', display: 'flex', flexDirection: 'column', gap: '0.52rem' }}
                      >
                        <p style={{ fontSize: '0.94rem', color: 'var(--ink-dark)', lineHeight: 1.4 }}>
                          {res.desc}
                        </p>
                        {day.extraStops[0] && (
                          <div
                            style={{
                              padding: '0.5rem 0.7rem',
                              borderRadius: '0.54rem',
                              background: style.tint,
                              fontSize: '0.84rem',
                              lineHeight: 1.32,
                            }}
                          >
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 700, color: style.bg }}>
                              {day.extraStops[0].time} · {day.extraStops[0].label}
                            </span>
                            <div style={{ fontWeight: 700, color: 'var(--ink-dark)', marginTop: '0.08rem' }}>
                              {day.extraStops[0].name}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="extra"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        style={{
                          marginTop: '0.58rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.42rem',
                        }}
                      >
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.68rem',
                            letterSpacing: '0.1em',
                            color: style.bg,
                            fontWeight: 700,
                          }}
                        >
                          OVERDAG &amp; EXTRA ADRESJES
                        </div>
                        {day.extraStops.map((st) => (
                          <div
                            key={st.name}
                            style={{
                              padding: '0.44rem 0.65rem',
                              borderRadius: '0.5rem',
                              background: style.tint,
                              fontSize: '0.82rem',
                              lineHeight: 1.3,
                            }}
                          >
                            <strong style={{ color: 'var(--ink-dark)' }}>
                              {st.time} · {st.name}
                            </strong>
                            <div style={{ color: 'var(--ink-muted)', marginTop: '0.06rem' }}>{st.note}</div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Card Controls: Vote Heart + Overdag/Details Toggle */}
                <div
                  style={{
                    marginTop: '0.65rem',
                    paddingTop: '0.62rem',
                    borderTop: '1px solid var(--line-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    flexShrink: 0,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleVote(day.id)}
                    aria-label={`Stem op ${res.name}, nu ${voteCount} van 5 stemmen`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '999px',
                      border: `1px solid ${voteCount > 0 ? '#C93B4B' : 'var(--line-light-strong)'}`,
                      background: voteCount > 0 ? 'rgba(201, 59, 75, 0.1)' : 'var(--bg-light)',
                      color: voteCount > 0 ? '#B52B3B' : 'var(--ink-dark)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Heart
                      size={15}
                      fill={voteCount > 0 ? '#C93B4B' : 'none'}
                      color={voteCount > 0 ? '#C93B4B' : 'currentColor'}
                    />
                    <span>{voteCount}/5</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : day.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '999px',
                      border: '1px solid var(--line-light-strong)',
                      background: isExpanded ? 'var(--bg-dark)' : 'var(--bg-light-elevated)',
                      color: isExpanded ? '#FFFDF9' : 'var(--ink-dark)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {isExpanded ? 'Hoofdkeuze' : 'Overdag & tips'}
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Culinary Highlights Strip with AI Dining Photo */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.5 }}
          style={{
            marginTop: '1.05rem',
            borderRadius: '0.9rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '10.5rem 1fr 1fr 1fr',
            alignItems: 'center',
          }}
        >
          <div style={{ position: 'relative', height: '100%', minHeight: '5.1rem' }}>
            <img
              src="./images/normandy-dining.jpg"
              alt="Sfeerimpressie van een gezellige Normandische eettafel"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, transparent 50%, #0F1E2E 100%)',
              }}
            />
            <ImageSourceBadge variant="ai" compact position="bottom-left" />
          </div>

          <div style={{ padding: '0.7rem 0.95rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: '#7CDADA',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <UtensilsCrossed size={12} /> MAANDAG · 12:15 (TOT 13:30)
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '0.16rem' }}>
              Le Fournil du Bord de Seine
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--ink-cream-soft)' }}>
              Les Andelys · stokbrood, quiches &amp; patisserie
            </div>
          </div>

          <div style={{ padding: '0.7rem 0.95rem', borderLeft: '1px solid rgba(250,247,242,0.14)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--copper-soft)', fontWeight: 700 }}>
              DINSDAG · 09:40 KOFFIE
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '0.16rem' }}>Artefact (Rouen)</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--ink-cream-soft)' }}>
              Le Fooding-adres · koffie, smoothies &amp; gebak
            </div>
          </div>

          <div style={{ padding: '0.7rem 0.95rem', borderLeft: '1px solid rgba(250,247,242,0.14)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--copper-soft)', fontWeight: 700 }}>
              DINSDAG · 16:00 AFSLUITER
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '0.16rem' }}>Dame Cakes</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--ink-cream-soft)' }}>
              Taart &amp; chocomel (+ opt. La Régalière crêpes)
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
