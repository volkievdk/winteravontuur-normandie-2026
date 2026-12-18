import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, ArrowRight, Sparkles, Car } from 'lucide-react';
import { DEPARTURE_ISO, FAMILY_MEMBERS } from '../data/presentationData';

interface Slide01Props {
  onStartWithMusic: () => void;
  isMusicPlaying: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

function calcTimeLeft(): TimeLeft {
  const diff = new Date(DEPARTURE_ISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, started: false };
}

export const Slide01Opening: React.FC<Slide01Props> = ({ onStartWithMusic, isMusicPlaying }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calcTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (v: number) => String(v).padStart(2, '0');

  return (
    <div className="slide slide--dark">
      {/* Full-bleed Normandy Manor + Red Volvo V60 background with subtle Ken Burns */}
      <motion.img
        src="./images/hero-manoir-seine.jpg"
        alt="Verlicht Normandisch landhuis aan de Seine met de rode Volvo V60 op de oprijlaan"
        initial={{ scale: 1.08, opacity: 0.75 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 56%',
          zIndex: 0,
        }}
      />

      {/* Cinematic readability gradient leaving the manor & red Volvo V60 glowing on the right */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(102deg, rgba(9, 19, 30, 0.90) 0%, rgba(15, 30, 46, 0.72) 48%, rgba(15, 30, 46, 0.28) 78%, rgba(9, 19, 30, 0.45) 100%), linear-gradient(180deg, rgba(9, 19, 30, 0.55) 0%, transparent 28%, rgba(9, 19, 30, 0.72) 100%)',
        }}
      />

      <div
        className="slide-inner"
        style={{ justifyContent: 'space-between', paddingTop: '4.4rem', paddingBottom: '2.7rem' }}
      >
        {/* Top/Center Editorial Hero Copy */}
        <div style={{ maxWidth: '47rem' }}>
          <motion.div
            className="eyebrow eyebrow--light"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
          >
            <span className="eyebrow-rule" />
            KERSTVAKANTIE 2026 · 27 T/M 30 DECEMBER
          </motion.div>

          <motion.h1
            className="slide-title slide-title--hero"
            style={{ marginTop: '1.05rem' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.7 }}
          >
            Winteravontuur in <em>Normandië</em>
          </motion.h1>

          <motion.p
            className="slide-subtitle slide-subtitle--light"
            style={{ marginTop: '1.15rem', maxWidth: '43rem', fontSize: '1.2rem' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.65 }}
          >
            Vier dagen samen op pad · Kasteelruïnes, tropische dieren, middeleeuws Rouen, elke dag
            zwemmen op ons eigen resort &amp; elke avond uit eten.
          </motion.p>

          {/* Family Crew & Red Volvo V60 Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.6 }}
            style={{
              marginTop: '1.75rem',
              display: 'inline-flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.65rem',
              padding: '0.62rem 1.15rem',
              borderRadius: '999px',
              background: 'rgba(15, 30, 46, 0.56)',
              border: '1px solid rgba(250, 247, 242, 0.22)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.98rem',
                fontWeight: 600,
                color: 'var(--ink-cream)',
                letterSpacing: '0.02em',
              }}
            >
              {FAMILY_MEMBERS.join('  ·  ')}
            </span>
            <span
              style={{
                width: '1px',
                height: '1rem',
                background: 'rgba(250, 247, 242, 0.25)',
                margin: '0 0.2rem',
              }}
            />
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: '#F6C7C9',
                fontWeight: 600,
              }}
            >
              <Car size={15} color="#E25258" />
              Rode Volvo V60
            </span>
          </motion.div>
        </div>

        {/* Bottom Row: Live Countdown + Start with French Music CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.58, duration: 0.7 }}
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          {/* Countdown Glass Card */}
          <div
            className="surface-glass"
            style={{
              padding: '1.15rem 1.65rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.75rem',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--copper-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <Sparkles size={13} />
                {timeLeft.started ? 'Het avontuur is begonnen!' : 'Aftellen tot vertrek'}
              </div>
              <div
                style={{
                  fontSize: '0.94rem',
                  color: 'var(--ink-cream-soft)',
                  marginTop: '0.2rem',
                }}
              >
                Zondag 27 december 2026 · 08:30
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {[
                { label: 'Dagen', value: pad(timeLeft.days) },
                { label: 'Uren', value: pad(timeLeft.hours) },
                { label: 'Minuten', value: pad(timeLeft.minutes) },
                { label: 'Seconden', value: pad(timeLeft.seconds) },
              ].map((unit, idx) => (
                <React.Fragment key={unit.label}>
                  <div style={{ textAlign: 'center', minWidth: '3.65rem' }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '1.95rem',
                        fontWeight: 700,
                        lineHeight: 1.05,
                        color: 'var(--ink-cream)',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {unit.value}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.64rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--ink-cream-dim)',
                        marginTop: '0.22rem',
                      }}
                    >
                      {unit.label}
                    </div>
                  </div>
                  {idx < 3 && (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '1.45rem',
                        color: 'var(--copper-soft)',
                        opacity: 0.7,
                        marginBottom: '0.9rem',
                      }}
                    >
                      :
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Start Presentation / Music Action */}
          <button
            type="button"
            className="btn-editorial btn-editorial--copper"
            onClick={onStartWithMusic}
            style={{ padding: '0.92rem 1.65rem', fontSize: '1.02rem' }}
          >
            <Volume2 size={18} />
            {isMusicPlaying ? 'Naar het overzicht' : 'Start met Franse muziek'}
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </div>
  );
};
