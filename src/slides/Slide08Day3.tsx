import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Footprints, Waves, CakeSlice, CheckCircle2 } from 'lucide-react';
import { ImageSourceBadge } from '../components/ImageSourceBadge';

const STOPS = [
  {
    num: '1',
    time: '10:45 – 11:50',
    title: 'Kathedraal & Monet-uitkijkpunt',
    desc: 'Gratis (09:00–12:00 & 14:00–18:00; na de 10:00-mis rustig). Hoogste kerktoren van Frankrijk + Monet-lichtcheck (zie volgende slide!). Optie: kassa Historial Jeanne d’Arc (vrije inloop).',
    accent: '#C98A3E',
    confirmed: false,
  },
  {
    num: '2',
    time: '12:00 – 13:45',
    title: 'Lunch: Le Boom Boom',
    desc: 'Warme, knusse bistro in het hart van Rouen met top bistro-gerechten en een heerlijk kindermenu.',
    accent: '#B85D43',
    confirmed: true,
  },
  {
    num: '3',
    time: '14:00 – 16:00',
    title: 'Vlakke wandelronde (1,5 km)',
    desc: 'Gros-Horloge (klim langs het enorme middeleeuwse raderwerk omhoog, open 14:00–17:00) → Place du Vieux Marché met de beroemde scheve vakwerkhuizen.',
    accent: '#1F7A7A',
    confirmed: false,
  },
];

export const Slide08Day3: React.FC = () => {
  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ paddingTop: '3.65rem', paddingBottom: '2.65rem', justifyContent: 'space-between' }}
      >
        {/* Top Split: Header + Rouen Hero Photo */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.12fr 1fr',
            gap: '1.65rem',
            alignItems: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="eyebrow eyebrow--terracotta">
              <span className="eyebrow-rule" />
              DAG 3 · DINSDAG 29 DECEMBER · KNUS &amp; HISTORISCH ROUEN
            </div>
            <h2 className="slide-title slide-title--lg" style={{ marginTop: '0.38rem' }}>
              Kathedraal, Le Boom Boom &amp; <em>Oud Rouen</em>
            </h2>

            <div
              className="surface-card--warm"
              style={{
                marginTop: '0.8rem',
                padding: '0.76rem 1.05rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.68rem',
              }}
            >
              <Coffee size={18} color="var(--copper)" style={{ flexShrink: 0, marginTop: '0.14rem' }} />
              <div style={{ fontSize: '0.9rem', lineHeight: 1.4, color: 'var(--ink-dark)' }}>
                <strong>08:45 vertrek (50 min):</strong> Parkeren in <em>Parking de la Cathédrale en sous-sol</em>.
                Starten om <strong>09:40</strong> met topkoffie, smoothies &amp; vers gebak bij{' '}
                <strong>Artefact</strong> <span style={{ color: 'var(--ink-muted)' }}>(Le Fooding-favoriet, 2 min lopen)</span>.
              </div>
            </div>
          </motion.div>

          <motion.div
            className="photo-frame"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{ height: '12.1rem' }}
          >
            <img
              src="./images/rouen-medieval.jpg"
              alt="Sfeerimpressie van middeleeuws Rouen met vakwerkhuizen, Gros-Horloge en kathedraal"
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 52%, rgba(15,30,46,0.82) 100%)',
              }}
            />
            <ImageSourceBadge variant="ai" compact position="top-right" />
            <div
              style={{
                position: 'absolute',
                bottom: '0.72rem',
                left: '1rem',
                right: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#FFFDF9',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                <Footprints size={15} color="var(--copper-soft)" />
                Compacte, vlakke wandelroute · 1,5 km
              </span>
              <span className="mono-badge mono-badge--dark">Gros-Horloge &amp; Kathedraal</span>
            </div>
          </motion.div>
        </div>

        {/* 3 Numbered Walking Stops */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.15rem',
            marginTop: '0.95rem',
          }}
        >
          {STOPS.map((stop, idx) => (
            <motion.div
              key={stop.num}
              className="surface-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 + idx * 0.09, duration: 0.48 }}
              style={{
                padding: '0.95rem 1.15rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
                <div
                  style={{
                    width: '1.95rem',
                    height: '1.95rem',
                    borderRadius: '999px',
                    background: stop.accent,
                    color: '#FFFDF9',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {stop.num}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  {stop.confirmed && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.22rem',
                        padding: '0.18rem 0.46rem',
                        borderRadius: '999px',
                        background: 'rgba(26, 127, 86, 0.14)',
                        color: '#146243',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.64rem',
                        fontWeight: 700,
                      }}
                    >
                      <CheckCircle2 size={11} />
                      GERESERVEERD
                    </span>
                  )}
                  <span className="mono-badge" style={{ fontSize: '0.78rem' }}>{stop.time}</span>
                </div>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--ink-dark)',
                  lineHeight: 1.15,
                  marginTop: '0.1rem',
                }}
              >
                {stop.title}
              </h3>

              <p style={{ fontSize: '0.89rem', lineHeight: 1.38, color: 'var(--ink-muted)' }}>
                {stop.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Afsluiter & Avond Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.5 }}
          style={{
            marginTop: '0.95rem',
            padding: '0.82rem 1.25rem',
            borderRadius: '0.88rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            display: 'grid',
            gridTemplateColumns: '1.22fr 0.92fr',
            gap: '1.15rem',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.68rem' }}>
            <CakeSlice size={18} color="var(--copper-soft)" style={{ flexShrink: 0, marginTop: '0.12rem' }} />
            <div style={{ fontSize: '0.86rem', lineHeight: 1.36 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--copper-soft)', fontWeight: 700 }}>
                16:00 – 17:15 · DAME CAKES (+ OPT. LA RÉGALIÈRE)
              </span>
              <div style={{ color: 'var(--ink-cream-soft)', marginTop: '0.1rem' }}>
                Opwarmen met huisgemaakte taart en warme chocolademelk in de bloemrijke salon de thé{' '}
                <strong style={{ color: '#FFFDF9' }}>Dame Cakes</strong> (of vroeg &amp; licht crêpes bij{' '}
                <em>La Régalière</em>).
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.68rem',
              borderLeft: '1px solid rgba(250,247,242,0.16)',
              paddingLeft: '1.1rem',
            }}
          >
            <Waves size={18} color="#7CDADA" style={{ flexShrink: 0, marginTop: '0.12rem' }} />
            <div style={{ fontSize: '0.86rem', lineHeight: 1.36 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#7CDADA', fontWeight: 700 }}>
                18:30 – 20:30 · AVONDDUIK OP EIGEN COMPLEX
              </span>
              <div style={{ color: 'var(--ink-cream-soft)', marginTop: '0.1rem' }}>
                Terug in Connelles voor een lange avondduik in het verwarmde binnenzwembad &amp; bubbelbad.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
