import React from 'react';
import { motion } from 'framer-motion';
import { Route, KeyRound, Waves, Flame, Sparkles, CheckCircle2 } from 'lucide-react';
import { ImageSourceBadge } from '../components/ImageSourceBadge';

const TIMELINE = [
  {
    time: '08:30 – 15:30',
    title: 'Roadtrip Hilversum → Connelles',
    desc: '544 km (~5u 35m rijtijd + 2 relaxte stops & lunch onderweg).',
    icon: Route,
    accent: 'var(--bg-dark)',
    tint: 'rgba(15, 30, 46, 0.09)',
    confirmed: false,
  },
  {
    time: '16:00 – 16:30',
    title: 'Inchecken Club Wyndham Normandy',
    desc: 'Poort met bord Club Wyndham of Karma (Big K), ~150 m voorbij het oude molenhotel aan de Seine.',
    icon: KeyRound,
    accent: 'var(--copper)',
    tint: 'var(--copper-tint)',
    confirmed: false,
  },
  {
    time: '16:30 – 18:00',
    title: 'Zwemmen op ons eigen complex',
    desc: 'Direct de benen strekken in het verwarmde binnenzwembad & bubbelbad (open tot 21:00).',
    icon: Waves,
    accent: 'var(--teal)',
    tint: 'var(--teal-tint)',
    confirmed: false,
  },
  {
    time: '19:00',
    title: 'Diner: Auberge Les Canisses',
    desc: 'Saint-Pierre-la-Garenne (33 min) — Knus restaurant direct aan de Seine met gerechten gegrild op het open haardvuur.',
    icon: Flame,
    accent: 'var(--terracotta)',
    tint: 'var(--terracotta-tint)',
    confirmed: true,
  },
];

export const Slide06Day1: React.FC = () => {
  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ paddingTop: '3.75rem', paddingBottom: '2.7rem', justifyContent: 'space-between' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            DAG 1 · ZONDAG 27 DECEMBER
          </div>
          <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.4rem' }}>
            Roadtrip, Eerste Duik &amp; <em>Haardvuur</em>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.22fr 1fr',
            gap: '2rem',
            marginTop: '1.2rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Left: Vertical Timeline */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              paddingLeft: '1.25rem',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '1.23rem',
                top: '1.5rem',
                bottom: '1.5rem',
                width: '2px',
                background: 'linear-gradient(180deg, var(--bg-dark) 0%, var(--copper) 38%, var(--teal) 70%, var(--terracotta) 100%)',
                opacity: 0.35,
              }}
            />

            {TIMELINE.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.time}
                  className="surface-card"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.09, duration: 0.48 }}
                  style={{
                    padding: '0.95rem 1.25rem',
                    marginLeft: '1.1rem',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.95rem',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: '-1.55rem',
                      top: '1.4rem',
                      width: '0.86rem',
                      height: '0.86rem',
                      borderRadius: '999px',
                      background: item.accent,
                      border: '2px solid var(--bg-light)',
                      boxShadow: '0 0 0 2px rgba(30,36,43,0.1)',
                    }}
                  />

                  <div
                    style={{
                      width: '2.4rem',
                      height: '2.4rem',
                      borderRadius: '0.68rem',
                      background: item.tint,
                      color: item.accent,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={19} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                      <span className="mono-badge" style={{ background: item.tint, color: item.accent }}>
                        {item.time}
                      </span>
                      <span style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--ink-dark)' }}>
                        {item.title}
                      </span>
                      {item.confirmed && (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.28rem',
                            padding: '0.2rem 0.52rem',
                            borderRadius: '999px',
                            background: 'rgba(26, 127, 86, 0.14)',
                            color: '#146243',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.68rem',
                            fontWeight: 700,
                          }}
                        >
                          <CheckCircle2 size={12} />
                          GERESERVEERD
                        </span>
                      )}
                    </div>
                    <p
                      style={{
                        fontSize: '0.95rem',
                        color: 'var(--ink-muted)',
                        marginTop: '0.3rem',
                        lineHeight: 1.38,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Normandy Roadtrip AI Visual + Rouen Sunday Bonus Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', minHeight: 0 }}>
            <motion.div
              className="photo-frame"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65 }}
              style={{ flex: 1, minHeight: 0 }}
            >
              <img
                src="./images/normandy-roadtrip.jpg"
                alt="Winterse weg door de Normandische Seine-vallei met krijtrotsen"
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 58%, rgba(15,30,46,0.82) 100%)',
                }}
              />
              <ImageSourceBadge variant="ai" position="top-right" />
              <div
                style={{
                  position: 'absolute',
                  bottom: '0.9rem',
                  left: '1.15rem',
                  right: '1.15rem',
                  color: 'var(--ink-cream)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.15rem' }}>
                  Onderweg naar de Seine-vallei
                </span>
                <span className="mono-badge mono-badge--dark">544 km · A29</span>
              </div>
            </motion.div>

            {/* Christmas Gold Bonus Stop Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.55 }}
              style={{
                padding: '1.2rem 1.4rem',
                borderRadius: '0.95rem',
                background: 'linear-gradient(135deg, #16293D 0%, #0F1E2E 100%)',
                color: 'var(--ink-cream)',
                border: '1px solid rgba(201, 138, 62, 0.55)',
                boxShadow: 'var(--shadow-elevated)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.45rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: 'var(--copper-soft)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.38rem',
                    textTransform: 'uppercase',
                  }}
                >
                  <Sparkles size={14} />
                  ROUEN-BONUS OP ZONDAG 27 DEC
                </span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.24rem',
                  fontWeight: 700,
                  color: '#FFFDF9',
                }}
              >
                Kerstmarkt <em>Rouen Givrée</em> &amp; gratis Monet-museum
              </div>
              <p
                style={{
                  fontSize: '0.92rem',
                  lineHeight: 1.42,
                  color: 'var(--ink-cream-soft)',
                  marginTop: '0.35rem',
                }}
              >
                De kerstmarkt heeft zijn <strong style={{ color: 'var(--copper-soft)' }}>allerlaatste dag</strong>{' '}
                (11:00–20:00) én het gratis <strong style={{ color: '#FFFDF9' }}>Musée des Beaux-Arts</strong> (met
                het échte Monet-doek van de kathedraal!) is zondag open van 10:00–18:00 (dinsdag gesloten).
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
