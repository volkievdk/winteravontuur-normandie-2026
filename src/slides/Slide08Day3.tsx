import React from 'react';
import { motion } from 'framer-motion';
import { Car, Footprints, Waves, Utensils } from 'lucide-react';

const STOPS = [
  {
    num: '1',
    time: '10:15 – 11:45',
    title: "Historial Jeanne d'Arc",
    desc: 'Geen stoffig museum, maar 5 verdiepingen vol hologrammen, filmprojecties en meeslepende verhalen over Jeanne d’Arc.',
    accent: '#C98A3E',
  },
  {
    num: '2',
    time: '12:00 – 13:30',
    title: 'Lunch bij Les Fils à Maman',
    desc: 'Beroemd om huisgemaakte cordon bleu, burgers, krokante kroketjes & grote desserts (alternatief: Brasserie Chéri).',
    accent: '#B85D43',
  },
  {
    num: '3',
    time: '13:45 – 15:45',
    title: 'Wandelronde Oud Rouen',
    desc: 'Cathédrale Notre-Dame (hoogste kerktoren van Frankrijk) → Gros-Horloge (klim langs het raderwerk!) → Place du Vieux Marché (vakwerkhuizen & warme wafel).',
    accent: '#1F7A7A',
  },
];

export const Slide08Day3: React.FC = () => {
  return (
    <div className="slide slide--light">
      <div className="slide-inner" style={{ paddingTop: '3.8rem', justifyContent: 'space-between' }}>
        {/* Top Split: Header + Rouen Hero Photo */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.08fr 1fr',
            gap: '1.8rem',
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
              DAG 3 · DINSDAG 29 DECEMBER · HOOGTEPUNT VAN DE TRIP
            </div>
            <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.45rem' }}>
              Middeleeuws Rouen &amp; <em>Avondduik</em>
            </h2>

            <div
              className="surface-card--warm"
              style={{
                marginTop: '1rem',
                padding: '0.85rem 1.15rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
              }}
            >
              <Car size={19} color="var(--volvo-red)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
              <div style={{ fontSize: '0.95rem', lineHeight: 1.42, color: 'var(--ink-dark)' }}>
                <strong>09:05 vertrek (50 min):</strong> Parkeren midden in het centrum bij{' '}
                <em>Parking de la Cathédrale en sous-sol</em>.{' '}
                <span style={{ color: 'var(--ink-muted)' }}>
                  (Optie: ontbijten/brunchen bij <strong>Café crème</strong>, 4,8★)
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="photo-frame"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{ height: '13.4rem' }}
          >
            <img
              src="./images/rouen-medieval.jpg"
              alt="Middeleeuws Rouen met vakwerkhuizen, kerstlichtjes, Gros-Horloge en kathedraal"
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 52%, rgba(15,30,46,0.82) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '0.8rem',
                left: '1.1rem',
                right: '1.1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#FFFDF9',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.94rem', fontWeight: 600 }}>
                <Footprints size={16} color="var(--copper-soft)" />
                Compacte, vlakke wandelroute · 1,5 km
              </span>
              <span className="mono-badge mono-badge--dark">Gros-Horloge &amp; Kathedraal</span>
            </div>
          </motion.div>
        </div>

        {/* 3 Numbered Walking Stops Connected Horizontally */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.25rem',
            marginTop: '1.25rem',
            position: 'relative',
          }}
        >
          {STOPS.map((stop, idx) => (
            <motion.div
              key={stop.num}
              className="surface-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 + idx * 0.1, duration: 0.5 }}
              style={{
                padding: '1.15rem 1.3rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                  style={{
                    width: '2.15rem',
                    height: '2.15rem',
                    borderRadius: '999px',
                    background: stop.accent,
                    color: '#FFFDF9',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.96rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {stop.num}
                </div>
                <span className="mono-badge">{stop.time}</span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  color: 'var(--ink-dark)',
                  lineHeight: 1.15,
                  marginTop: '0.15rem',
                }}
              >
                {stop.title}
              </h3>

              <p style={{ fontSize: '0.96rem', lineHeight: 1.42, color: 'var(--ink-muted)' }}>
                {stop.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Evening Back at Resort Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.5 }}
          style={{
            marginTop: '1.2rem',
            padding: '0.92rem 1.45rem',
            borderRadius: '0.85rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Waves size={19} color="#7CDADA" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.94rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#7CDADA', fontWeight: 700 }}>
                16:45 – 18:15
              </span>{' '}
              Opwarmen in het binnenzwembad &amp; bubbelbad op het resort
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              borderLeft: '1px solid rgba(250,247,242,0.18)',
              paddingLeft: '1.35rem',
            }}
          >
            <Utensils size={19} color="var(--copper-soft)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.94rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--copper-soft)', fontWeight: 700 }}>
                19:00 DINER
              </span>{' '}
              <strong>La Crêperie des Drapiers</strong> (galettes &amp; crêpes) of houtovenpizza’s bij{' '}
              <strong>QENTINA (4,9★)</strong>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
