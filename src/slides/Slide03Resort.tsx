import React from 'react';
import { motion } from 'framer-motion';
import { Home, Waves, Gamepad2, Coffee, Clock, Car, MapPin } from 'lucide-react';

export const Slide03Resort: React.FC = () => {
  const highlights = [
    {
      icon: Home,
      color: 'var(--copper)',
      tint: 'var(--copper-tint)',
      title: 'Ruim 2-slaapkamerappartement',
      desc: 'Alle ruimte voor ons vijf na een volle dag op pad.',
    },
    {
      icon: Waves,
      color: 'var(--teal)',
      tint: 'var(--teal-tint)',
      title: 'Ons eigen verwarmde binnenzwembad & bubbelbad',
      desc: 'Gratis op het resort, elke dag open van 09:00 tot 21:00.',
    },
    {
      icon: Gamepad2,
      color: 'var(--terracotta)',
      tint: 'var(--terracotta-tint)',
      title: 'Spelletjesruimte (Games Room)',
      desc: 'Ideaal voor een gezellig potje voor het avondeten.',
    },
    {
      icon: Coffee,
      color: 'var(--copper)',
      tint: 'var(--copper-tint)',
      title: 'Ontbijtservice mogelijk',
      desc: 'Vanaf 08:30 een ontbijttray (€ 7,50 p.p.) of verse croissants bij de bakker.',
    },
  ];

  return (
    <div className="slide slide--light">
      <div className="slide-inner" style={{ paddingTop: '3.9rem', justifyContent: 'space-between' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.14fr 1fr',
            gap: '2.6rem',
            flex: 1,
            alignItems: 'stretch',
            minHeight: 0,
          }}
        >
          {/* Left 55% Visual */}
          <motion.div
            className="photo-frame"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: '100%' }}
          >
            <img
              src="./images/resort-pool-manor.jpg"
              alt="Verwarmd binnenzwembad en bubbelbad in een sfeervol Normandisch landhuis"
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, transparent 58%, rgba(15, 30, 46, 0.84) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '1.5rem',
                right: '1.5rem',
                bottom: '1.4rem',
                color: 'var(--ink-cream)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.14em',
                  color: 'var(--copper-soft)',
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <MapPin size={13} />
                DIRECT AAN DE SEINE · CONNELLES
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.45rem',
                  fontStyle: 'italic',
                  marginTop: '0.25rem',
                }}
              >
                Karma Manoir des Deux Amants
              </div>
            </div>
          </motion.div>

          {/* Right 45% Highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="eyebrow">
                <span className="eyebrow-rule" />
                ONZE THUISBASIS IN CONNELLES
              </div>
              <h2 className="slide-title slide-title--lg" style={{ marginTop: '0.55rem' }}>
                Club Wyndham Normandy
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: '1.05rem',
                  color: 'var(--ink-muted)',
                  marginTop: '0.4rem',
                  lineHeight: 1.4,
                }}
              >
                Karma Manoir des Deux Amants · 40B Route d’Amfreville-Sous-les-Monts, Connelles
              </p>
            </motion.div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.88rem', marginTop: '1.1rem' }}>
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    className="surface-card"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.14 + idx * 0.08, duration: 0.5 }}
                    style={{
                      padding: '0.95rem 1.2rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '1rem',
                    }}
                  >
                    <div
                      style={{
                        width: '2.55rem',
                        height: '2.55rem',
                        borderRadius: '0.7rem',
                        background: item.tint,
                        color: item.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: '0.1rem',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--ink-dark)' }}>
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: '0.98rem',
                          color: 'var(--ink-muted)',
                          marginTop: '0.18rem',
                          lineHeight: 1.38,
                        }}
                      >
                        {item.desc}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Practical Bottom Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          style={{
            marginTop: '1.35rem',
            padding: '0.85rem 1.5rem',
            borderRadius: '0.8rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.88rem',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={15} color="var(--copper-soft)" />
            Inchecken: <strong>zo 16:00–21:00</strong>
          </span>
          <span style={{ opacity: 0.35 }}>|</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={15} color="var(--copper-soft)" />
            Uitchecken: <strong>wo 07:00–10:00</strong>
          </span>
          <span style={{ opacity: 0.35 }}>|</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Car size={15} color="#E25258" />
            <strong>Gratis parkeren</strong> voor de rode Volvo V60
          </span>
        </motion.div>
      </div>
    </div>
  );
};
