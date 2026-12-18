import React from 'react';
import { motion } from 'framer-motion';
import { Car, KeyRound, Waves, Utensils, Sparkles } from 'lucide-react';

const TIMELINE = [
  {
    time: '08:30 – 15:30',
    title: 'Roadtrip Hilversum → Connelles',
    desc: '544 km in de rode Volvo V60 (~5u 35m rijtijd + 2 relaxte stops & lunch onderweg).',
    icon: Car,
    accent: 'var(--volvo-red)',
    tint: 'var(--volvo-red-tint)',
  },
  {
    time: '16:00 – 16:30',
    title: 'Inchecken Club Wyndham Normandy',
    desc: 'Rijd alleen de poort binnen met Club Wyndham of Karma (Big K), ~150 m voorbij Le Moulin de Connelles.',
    icon: KeyRound,
    accent: 'var(--copper)',
    tint: 'var(--copper-tint)',
  },
  {
    time: '16:30 – 18:00',
    title: 'Zwemmen op ons eigen complex',
    desc: 'Direct de benen strekken in het verwarmde binnenzwembad & bubbelbad (open tot 21:00).',
    icon: Waves,
    accent: 'var(--teal)',
    tint: 'var(--teal-tint)',
  },
  {
    time: '18:30 – 20:15',
    title: 'Diner: Au Bureau (Val-de-Reuil · 17 min)',
    desc: 'Zondag doorlopend open (11:30–23:00, 4,4★): burgers, fish & chips, flammekueche & kindermenu’s. Liever lopen? Le Moulin de Connelles (4,7★) op 150 m.',
    icon: Utensils,
    accent: 'var(--terracotta)',
    tint: 'var(--terracotta-tint)',
  },
];

export const Slide06Day1: React.FC = () => {
  return (
    <div className="slide slide--light">
      <div className="slide-inner" style={{ paddingTop: '3.9rem', justifyContent: 'space-between' }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            DAG 1 · ZONDAG 27 DECEMBER
          </div>
          <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.45rem' }}>
            Roadtrip, Inchecken &amp; <em>Eerste Duik</em>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.22fr 1fr',
            gap: '2.1rem',
            marginTop: '1.45rem',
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
              paddingLeft: '1.3rem',
            }}
          >
            {/* Vertical Connector Line */}
            <div
              style={{
                position: 'absolute',
                left: '1.28rem',
                top: '1.5rem',
                bottom: '1.5rem',
                width: '2px',
                background: 'linear-gradient(180deg, var(--volvo-red) 0%, var(--copper) 38%, var(--teal) 70%, var(--terracotta) 100%)',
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
                    padding: '1rem 1.3rem',
                    marginLeft: '1.15rem',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                  }}
                >
                  {/* Node Dot on Line */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-1.6rem',
                      top: '1.45rem',
                      width: '0.88rem',
                      height: '0.88rem',
                      borderRadius: '999px',
                      background: item.accent,
                      border: '2px solid var(--bg-light)',
                      boxShadow: '0 0 0 2px rgba(30,36,43,0.1)',
                    }}
                  />

                  <div
                    style={{
                      width: '2.45rem',
                      height: '2.45rem',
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                      <span className="mono-badge" style={{ background: item.tint, color: item.accent }}>
                        {item.time}
                      </span>
                      <span style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--ink-dark)' }}>
                        {item.title}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: '0.98rem',
                        color: 'var(--ink-muted)',
                        marginTop: '0.35rem',
                        lineHeight: 1.4,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Red Volvo V60 Editorial Visual + Gold Bonus Stop Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', minHeight: 0 }}>
            <motion.div
              className="photo-frame"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65 }}
              style={{ flex: 1, minHeight: 0 }}
            >
              <img
                src="./images/volvo-v60-roadtrip.jpg"
                alt="Rode Volvo V60 op een schilderachtige Normandische weg langs de Seine"
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 58%, rgba(15,30,46,0.82) 100%)',
                }}
              />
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
                <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.18rem' }}>
                  Onderweg door de Seine-vallei
                </span>
                <span className="mono-badge mono-badge--dark">Volvo V60 · 544 km</span>
              </div>
            </motion.div>

            {/* Christmas Gold Bonus Stop Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.55 }}
              style={{
                padding: '1.35rem 1.5rem',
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
                  marginBottom: '0.55rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    letterSpacing: '0.13em',
                    color: 'var(--copper-soft)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    textTransform: 'uppercase',
                  }}
                >
                  <Sparkles size={14} />
                  BONUSSTOP-OPTIE · KERSTGOUD
                </span>
                <span className="mono-badge mono-badge--dark">11:00–20:00</span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.32rem',
                  fontWeight: 700,
                  color: '#FFFDF9',
                }}
              >
                Kerstmarkt <em>Rouen Givrée</em>
              </div>
              <p
                style={{
                  fontSize: '0.98rem',
                  lineHeight: 1.45,
                  color: 'var(--ink-cream-soft)',
                  marginTop: '0.4rem',
                }}
              >
                De sfeervolle kerstmarkt bij de kathedraal heeft op{' '}
                <strong style={{ color: 'var(--copper-soft)' }}>zondag 27 december zijn allerlaatste dag</strong>.
                Onderweg een uurtje winterse sfeer proeven is mogelijk!
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
