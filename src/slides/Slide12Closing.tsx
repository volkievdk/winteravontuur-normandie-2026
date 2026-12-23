import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, LayoutGrid } from 'lucide-react';
import { FAMILY_MEMBERS } from '../data/presentationData';
import { ImageSourceBadge } from '../components/ImageSourceBadge';

interface Slide12Props {
  onRestart: () => void;
  onOpenOverview: () => void;
}

const STARS = [
  { left: '12%', top: '14%', size: '0.28rem', dur: '3.4s', delay: '0.2s' },
  { left: '24%', top: '22%', size: '0.2rem', dur: '4.1s', delay: '1.1s' },
  { left: '36%', top: '11%', size: '0.24rem', dur: '3.8s', delay: '0.5s' },
  { left: '52%', top: '16%', size: '0.3rem', dur: '2.9s', delay: '1.4s' },
  { left: '66%', top: '12%', size: '0.22rem', dur: '4.4s', delay: '0.8s' },
  { left: '78%', top: '20%', size: '0.28rem', dur: '3.2s', delay: '0.1s' },
  { left: '88%', top: '15%', size: '0.24rem', dur: '3.9s', delay: '1.7s' },
  { left: '19%', top: '34%', size: '0.18rem', dur: '4.6s', delay: '0.9s' },
  { left: '83%', top: '36%', size: '0.2rem', dur: '3.7s', delay: '2.0s' },
  { left: '43%', top: '27%', size: '0.18rem', dur: '4.2s', delay: '1.3s' },
  { left: '61%', top: '29%', size: '0.22rem', dur: '3.5s', delay: '0.4s' },
  { left: '31%', top: '82%', size: '0.22rem', dur: '3.6s', delay: '0.6s' },
  { left: '70%', top: '80%', size: '0.24rem', dur: '4.0s', delay: '1.2s' },
];

export const Slide12Closing: React.FC<Slide12Props> = ({ onRestart, onOpenOverview }) => {
  return (
    <div className="slide slide--dark">
      {/* Full-bleed AI Seine winter night background */}
      <motion.img
        src="./images/outro-seine-night.jpg"
        alt="Sfeerimpressie van een stille winternacht langs de bocht van de Seine in Normandië"
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      />

      {/* Deep Seine-night editorial overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(15, 30, 46, 0.56) 0%, rgba(9, 19, 30, 0.86) 100%)',
        }}
      />

      {/* Transparent AI-generated background badge */}
      <ImageSourceBadge variant="ai" offset={{ bottom: '2.1rem', right: '4rem' }} />

      {/* Subtle twinkling winter stars & warm holiday lights */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        {STARS.map((s, idx) => (
          <span
            key={idx}
            className="star-dot"
            style={
              {
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                '--dur': s.dur,
                '--delay': s.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Centered Serene Closing Composition */}
      <div
        className="slide-inner"
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <motion.div
          className="eyebrow eyebrow--light"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          <span className="eyebrow-rule" />
          HILVERSUM → NORMANDIË
          <span className="eyebrow-rule" />
        </motion.div>

        <motion.h2
          className="slide-title slide-title--hero"
          style={{ marginTop: '1.1rem', maxWidth: '54rem', fontSize: '3.95rem' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.7 }}
        >
          Op naar een heerlijke <em>jaarafsluiting!</em>
        </motion.h2>

        {/* Subtle Copper Hairline Accent */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.44, duration: 0.75 }}
          style={{
            width: '10rem',
            height: '2px',
            marginTop: '1.5rem',
            background: 'linear-gradient(90deg, transparent, var(--copper), transparent)',
          }}
        />

        <motion.p
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '1.48rem',
            color: 'var(--ink-cream-soft)',
            marginTop: '1.35rem',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.52, duration: 0.65 }}
        >
          27 t/m 30 december 2026 · Club Wyndham Normandy
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.62, duration: 0.65 }}
          style={{
            marginTop: '1.1rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.86rem',
            color: 'var(--ink-cream-dim)',
            letterSpacing: '0.1em',
          }}
        >
          <span>{FAMILY_MEMBERS.join('  ·  ')}</span>
        </motion.div>

        {/* Interactive Actions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.74, duration: 0.6 }}
          style={{
            marginTop: '2.35rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <button
            type="button"
            className="btn-editorial btn-editorial--copper"
            onClick={onRestart}
          >
            <RotateCcw size={17} />
            Bekijk nog een keer
          </button>

          <button
            type="button"
            className="btn-editorial btn-editorial--glass"
            onClick={onOpenOverview}
          >
            <LayoutGrid size={17} />
            Open Overzicht
          </button>
        </motion.div>
      </div>
    </div>
  );
};
