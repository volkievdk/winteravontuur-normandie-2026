import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Route, Waves, UtensilsCrossed, Compass } from 'lucide-react';

function useCountUp(target: number, durationMs = 1100, delayMs = 200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(target * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [target, durationMs, delayMs]);

  return value;
}

export const Slide02Metrics: React.FC = () => {
  const days = useCountUp(4, 900, 150);
  const nights = useCountUp(3, 900, 260);
  const km = useCountUp(544, 1300, 220);

  const metrics = [
    {
      id: 'days',
      icon: CalendarDays,
      accent: 'var(--copper)',
      tint: 'var(--copper-tint)',
      figure: (
        <>
          <span>{days}</span>
          <span style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--ink-muted)' }}>
            {' '}dagen /{' '}
          </span>
          <span>{nights}</span>
          <span style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--ink-muted)' }}>
            {' '}nachten
          </span>
        </>
      ),
      label: 'Tussen kerst & oud & nieuw',
      detail: 'Zondag 27 t/m woensdag 30 december 2026',
    },
    {
      id: 'km',
      icon: Route,
      accent: 'var(--bg-dark)',
      tint: 'rgba(15, 30, 46, 0.09)',
      figure: (
        <>
          <span>{km}</span>
          <span style={{ fontSize: '1.65rem', fontWeight: 600, color: 'var(--ink-muted)' }}>
            {' '}km
          </span>
        </>
      ),
      label: 'Roadtrip naar de bocht van de Seine',
      detail: 'Van Hilversum via de A29 naar ons landhuis in Connelles',
    },
    {
      id: 'swims',
      icon: Waves,
      accent: 'var(--teal)',
      tint: 'var(--teal-tint)',
      figure: (
        <>
          <span>Elke dag</span>
          <span style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--ink-muted)' }}>
            {' '}zwemmen
          </span>
        </>
      ),
      label: 'Onbeperkt op ons eigen complex',
      detail: 'Verwarmd binnenzwembad & bubbelbad (elke dag 09:00–21:00, gratis)',
    },
    {
      id: 'cook',
      icon: UtensilsCrossed,
      accent: 'var(--terracotta)',
      tint: 'var(--terracotta-tint)',
      figure: (
        <>
          <span>0×</span>
          <span style={{ fontSize: '1.6rem', fontWeight: 600, color: 'var(--ink-muted)' }}>
            {' '}koken
          </span>
        </>
      ),
      label: '100% culinair vakantiegevoel',
      detail: 'Vier dagen lang ontbijten, lunchen en dineren buiten de deur',
    },
  ];

  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ justifyContent: 'space-between', paddingTop: '3.75rem', paddingBottom: '2.75rem' }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}
        >
          <div>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              DE REIS IN CIJFERS
            </div>
            <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.45rem' }}>
              Ons tripje in <em>één oogopslag</em>
            </h2>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              background: 'var(--bg-light-elevated)',
              border: '1px solid var(--line-light)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: 'var(--ink-muted)',
            }}
          >
            <Compass size={16} color="var(--copper)" />
            <span>Hilversum → Connelles · 5 reizigers</span>
          </div>
        </motion.div>

        {/* 2×2 Spacious Metric Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1.1rem',
            marginTop: '1.15rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.id}
                className="surface-card"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.09, duration: 0.55 }}
                style={{
                  padding: '1.25rem 1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      width: '2.7rem',
                      height: '2.7rem',
                      borderRadius: '0.78rem',
                      background: m.tint,
                      color: m.accent,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={22} strokeWidth={2} />
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      letterSpacing: '0.12em',
                      color: 'var(--ink-subtle)',
                    }}
                  >
                    0{i + 1}
                  </span>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.85rem',
                      fontWeight: 700,
                      lineHeight: 1.04,
                      color: m.accent,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {m.figure}
                  </div>
                  <div
                    style={{
                      fontSize: '1.12rem',
                      fontWeight: 700,
                      color: 'var(--ink-dark)',
                      marginTop: '0.38rem',
                    }}
                  >
                    {m.label}
                  </div>
                  <div
                    style={{
                      fontSize: '0.96rem',
                      color: 'var(--ink-muted)',
                      marginTop: '0.16rem',
                    }}
                  >
                    {m.detail}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Roadtrip Ribbon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          style={{
            marginTop: '0.95rem',
            padding: '0.72rem 1.35rem',
            borderRadius: '0.78rem',
            background: 'var(--bg-light-warm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem',
            color: 'var(--ink-dark)',
          }}
        >
          <span style={{ fontWeight: 600 }}>HILVERSUM</span>
          <span style={{ color: 'var(--ink-subtle)' }}>· · · Antwerpen · · · Lille · · · Amiens (A29) · · ·</span>
          <span style={{ fontWeight: 700, color: 'var(--copper)' }}>CONNELLES · SEINE</span>
        </motion.div>
      </div>
    </div>
  );
};
