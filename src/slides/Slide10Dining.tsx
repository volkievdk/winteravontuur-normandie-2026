import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronDown, ChevronUp, Star, UtensilsCrossed } from 'lucide-react';
import { RESTAURANTS, type RestaurantCardData } from '../data/presentationData';

const VOTES_STORAGE_KEY = 'normandie2026_restaurant_votes_v1';

const ACCENT_STYLES: Record<RestaurantCardData['accent'], { bg: string; fg: string; tint: string }> = {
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
    return { 'au-bureau': 0, '55-signature': 0, 'creperie-drapiers': 0 };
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
      <div className="slide-inner" style={{ paddingTop: '3.85rem', justifyContent: 'space-between' }}>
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
            <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.45rem' }}>
              Waar gaan we <em>lekker eten?</em>
            </h2>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: 'var(--ink-muted)',
              textAlign: 'right',
            }}
          >
            Tik op het hartje om te stemmen (max 5 gezinsleden) · Klik op Plan B voor alternatieven
          </div>
        </motion.div>

        {/* 3 Interactive Restaurant Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.35rem',
            marginTop: '1.3rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {RESTAURANTS.map((r, idx) => {
            const style = ACCENT_STYLES[r.accent];
            const isExpanded = expandedId === r.id;
            const voteCount = votes[r.id] ?? 0;

            return (
              <motion.div
                key={r.id}
                className="surface-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.09, duration: 0.5 }}
                style={{
                  padding: '1.15rem 1.3rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: 0,
                  overflow: 'hidden',
                }}
              >
                <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
                  {/* Day & Rating Row */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span
                      className="mono-badge"
                      style={{ background: style.bg, color: style.fg }}
                    >
                      {r.dayLabel}
                    </span>
                    <span
                      className="mono-badge"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}
                    >
                      <Star size={13} fill="#C98A3E" color="#C98A3E" />
                      {r.rating.replace('★', '')}
                    </span>
                  </div>

                  {/* Restaurant Name */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: 'var(--ink-dark)',
                      marginTop: '0.68rem',
                      lineHeight: 1.12,
                    }}
                  >
                    {r.name}
                  </h3>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      color: style.bg,
                      fontWeight: 600,
                      marginTop: '0.2rem',
                    }}
                  >
                    {r.location} · {r.mealLabel}
                  </div>

                  {/* Expandable Content Area */}
                  <AnimatePresence mode="wait">
                    {!isExpanded ? (
                      <motion.div
                        key="main"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        style={{ marginTop: '0.72rem' }}
                      >
                        <div
                          style={{
                            fontSize: '0.98rem',
                            fontWeight: 600,
                            color: 'var(--ink-dark)',
                            lineHeight: 1.38,
                          }}
                        >
                          {r.dishes}
                        </div>
                        <p
                          style={{
                            fontSize: '0.92rem',
                            color: 'var(--ink-muted)',
                            marginTop: '0.45rem',
                            lineHeight: 1.38,
                          }}
                        >
                          {r.whyGreat}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="alt"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        style={{
                          marginTop: '0.62rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.45rem',
                        }}
                      >
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            letterSpacing: '0.1em',
                            color: style.bg,
                            fontWeight: 700,
                          }}
                        >
                          PLAN B &amp; ALTERNATIEVEN
                        </div>
                        {r.alternatives.map((alt) => (
                          <div
                            key={alt.name}
                            style={{
                              padding: '0.46rem 0.68rem',
                              borderRadius: '0.52rem',
                              background: style.tint,
                              fontSize: '0.84rem',
                              lineHeight: 1.32,
                            }}
                          >
                            <strong style={{ color: 'var(--ink-dark)' }}>{alt.name}</strong>
                            <div style={{ color: 'var(--ink-muted)', marginTop: '0.08rem' }}>{alt.note}</div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Card Controls: Vote Heart + Plan B Expand Button */}
                <div
                  style={{
                    marginTop: '0.72rem',
                    paddingTop: '0.7rem',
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
                    onClick={() => handleVote(r.id)}
                    aria-label={`Stem op ${r.name}, nu ${voteCount} van 5 stemmen`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.45rem 0.85rem',
                      borderRadius: '999px',
                      border: `1px solid ${voteCount > 0 ? '#C93B4B' : 'var(--line-light-strong)'}`,
                      background: voteCount > 0 ? 'rgba(201, 59, 75, 0.1)' : 'var(--bg-light)',
                      color: voteCount > 0 ? '#B52B3B' : 'var(--ink-dark)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Heart
                      size={16}
                      fill={voteCount > 0 ? '#C93B4B' : 'none'}
                      color={voteCount > 0 ? '#C93B4B' : 'currentColor'}
                    />
                    <span>{voteCount}/5</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : r.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.45rem 0.85rem',
                      borderRadius: '999px',
                      border: '1px solid var(--line-light-strong)',
                      background: isExpanded ? 'var(--bg-dark)' : 'var(--bg-light-elevated)',
                      color: isExpanded ? '#FFFDF9' : 'var(--ink-dark)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {isExpanded ? 'Hoofdkeuze' : 'Plan B & opties'}
                    {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Lunch Strip with Culinary Photo Accent */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.5 }}
          style={{
            marginTop: '1.15rem',
            borderRadius: '0.9rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '11rem 1fr 1fr 1fr',
            alignItems: 'center',
          }}
        >
          <div style={{ position: 'relative', height: '100%', minHeight: '5.1rem' }}>
            <img
              src="./images/normandy-dining.jpg"
              alt="Normandische galettes, burger en warme chocolademelk"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, transparent 50%, #0F1E2E 100%)',
              }}
            />
          </div>

          <div style={{ padding: '0.75rem 1rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: '#7CDADA', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <UtensilsCrossed size={12} /> MAANDAGLUNCH
            </div>
            <div style={{ fontSize: '0.94rem', fontWeight: 700, marginTop: '0.18rem' }}>The Factory Sports Café</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-cream-soft)' }}>Val-de-Reuil · burgers &amp; croques</div>
          </div>

          <div style={{ padding: '0.75rem 1rem', borderLeft: '1px solid rgba(250,247,242,0.14)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--copper-soft)', fontWeight: 700 }}>
              DINSDAGLUNCH · 4,5★
            </div>
            <div style={{ fontSize: '0.94rem', fontWeight: 700, marginTop: '0.18rem' }}>Les Fils à Maman</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-cream-soft)' }}>Rouen · comfort food &amp; desserts</div>
          </div>

          <div style={{ padding: '0.75rem 1rem', borderLeft: '1px solid rgba(250,247,242,0.14)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--copper-soft)', fontWeight: 700 }}>
              WOENSDAGLUNCH · LES ANDELYS
            </div>
            <div style={{ fontSize: '0.94rem', fontWeight: 700, marginTop: '0.18rem' }}>Lm La Brasserie (4,7★)</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-cream-soft)' }}>of La Table Normande (4,6★)</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
