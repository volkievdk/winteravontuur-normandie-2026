import React from 'react';
import { motion } from 'framer-motion';
import { Waves, KeyRound, Route, Home, Sparkles, Utensils } from 'lucide-react';
import { ImageSourceBadge } from '../components/ImageSourceBadge';

const STEPS = [
  {
    time: '08:30 – 09:45',
    title: 'Laatste ontbijt & optionele afscheidsduik',
    desc: 'Het zwembad opent om 09:00 voor wie nog één keer wil plonzen; spullen inpakken en appartement netjes opleveren.',
    icon: Waves,
    accent: 'var(--teal)',
    tint: 'var(--teal-tint)',
  },
  {
    time: '10:00',
    title: 'Uitchecken bij Club Wyndham Normandy',
    desc: 'Sleutels inleveren, koffers in de auto en rustig op weg naar huis.',
    icon: KeyRound,
    accent: 'var(--copper)',
    tint: 'var(--copper-tint)',
  },
  {
    time: '10:00 – 17:30',
    title: 'Terugreis Connelles → Hilversum',
    desc: '545 km (~6u 32m rijtijd + een relaxte lunchstop onderweg). Netjes rond etenstijd weer thuis!',
    icon: Route,
    accent: 'var(--bg-dark)',
    tint: 'rgba(15, 30, 46, 0.09)',
  },
];

export const Slide09Day4: React.FC = () => {
  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ paddingTop: '3.75rem', paddingBottom: '2.75rem', justifyContent: 'space-between' }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            DAG 4 · WOENSDAG 30 DECEMBER · GEEN HAAST
          </div>
          <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.4rem' }}>
            Ochtendduik, Uitchecken &amp; <em>Op Tijd Thuis</em>
          </h2>
        </motion.div>

        {/* Warm Explanation Strip */}
        <motion.div
          className="surface-card--warm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          style={{
            marginTop: '0.95rem',
            padding: '0.88rem 1.3rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
          }}
        >
          <Sparkles size={19} color="var(--copper)" style={{ flexShrink: 0 }} />
          <p style={{ fontSize: '1.02rem', color: 'var(--ink-dark)', lineHeight: 1.4 }}>
            <strong>Waarom deze dag zo fijn is:</strong> Doordat we Les Andelys al op maandag hebben
            gezien, hoeven we op woensdag niet te haasten én zijn we{' '}
            <strong>ruim vóór het avondeten weer thuis in Hilversum!</strong>
          </p>
        </motion.div>

        {/* Main Split: Left 3-Step Timeline + Right Photo & Arrival Indicator */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.16fr 1fr',
            gap: '1.9rem',
            marginTop: '1.15rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Left: Clean 3-Step Timeline */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '0.9rem',
              position: 'relative',
              paddingLeft: '1.2rem',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '1.18rem',
                top: '1.8rem',
                bottom: '1.8rem',
                width: '2px',
                background: 'linear-gradient(180deg, var(--teal) 0%, var(--copper) 50%, var(--bg-dark) 100%)',
                opacity: 0.35,
              }}
            />

            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.time}
                  className="surface-card"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.14 + idx * 0.1, duration: 0.48 }}
                  style={{
                    padding: '1.08rem 1.28rem',
                    marginLeft: '1.1rem',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.95rem',
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: '-1.55rem',
                      top: '1.55rem',
                      width: '0.88rem',
                      height: '0.88rem',
                      borderRadius: '999px',
                      background: step.accent,
                      border: '2px solid var(--bg-light)',
                      boxShadow: '0 0 0 2px rgba(30,36,43,0.1)',
                    }}
                  />

                  <div
                    style={{
                      width: '2.55rem',
                      height: '2.55rem',
                      borderRadius: '0.7rem',
                      background: step.tint,
                      color: step.accent,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                      <span className="mono-badge" style={{ background: step.tint, color: step.accent }}>
                        {step.time}
                      </span>
                      <strong style={{ fontSize: '1.08rem', color: 'var(--ink-dark)' }}>{step.title}</strong>
                    </div>
                    <p style={{ fontSize: '0.96rem', color: 'var(--ink-muted)', marginTop: '0.35rem', lineHeight: 1.42 }}>
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Calm Visual + Arrival Indicator Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem', minHeight: 0 }}>
            <motion.div
              className="photo-frame"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              style={{ flex: 1, minHeight: 0 }}
            >
              <img
                src="./images/connelles/zwembad.jpg"
                alt="Het echte verwarmde binnenzwembad van Club Wyndham Normandy in Connelles"
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 54%, rgba(15,30,46,0.84) 100%)',
                }}
              />
              <ImageSourceBadge variant="real-photo" label="Echte foto · Connelles" position="top-left" />
              <div
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1.2rem',
                  right: '1.2rem',
                  color: 'var(--ink-cream)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.16rem' }}>
                  Nog één frisse ochtendduik om 09:00
                </span>
                <span className="mono-badge mono-badge--dark">545 km</span>
              </div>
            </motion.div>

            {/* Arrival Indicator Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.55 }}
              style={{
                padding: '1.15rem 1.4rem',
                borderRadius: '0.95rem',
                background: 'linear-gradient(135deg, #15283C 0%, #0F1E2E 100%)',
                color: 'var(--ink-cream)',
                border: '1px solid rgba(201, 138, 62, 0.45)',
                boxShadow: 'var(--shadow-elevated)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.13em',
                  color: 'var(--copper-soft)',
                  marginBottom: '0.7rem',
                }}
              >
                AANKOMST-INDICATOR · WOENSDAG 30 DECEMBER
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 700 }}>10:00</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-cream-soft)' }}>Connelles</div>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.28rem' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: '#7CDADA',
                    }}
                  >
                    <Utensils size={12} /> Lunchstop onderweg
                  </span>
                  <div
                    style={{
                      width: '100%',
                      height: '3px',
                      borderRadius: '999px',
                      background: 'linear-gradient(90deg, var(--copper) 0%, #7CDADA 50%, var(--copper-soft) 100%)',
                    }}
                  />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--ink-cream-dim)' }}>
                    ~6u 32m rijtijd · geen haast
                  </span>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: 'var(--copper-soft)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <Home size={17} /> ~17:30
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-cream-soft)' }}>Hilversum</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
