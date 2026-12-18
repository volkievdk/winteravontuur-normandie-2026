import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Car, Footprints, Waves, Utensils } from 'lucide-react';

const STOPS = [
  {
    num: '1',
    time: '10:15 – 11:45',
    title: "Historial Jeanne d'Arc",
    desc: 'Geen stoffig museum, maar 5 verdiepingen vol hologrammen, filmprojecties en meeslepende verhalen over Jeanne d’Arc (open 10:00–19:00).',
    accent: '#C98A3E',
  },
  {
    num: '2',
    time: '12:00 – 13:30',
    title: 'Lunch bij Les Fils à Maman',
    desc: 'Beroemd om huisgemaakte cordon bleu, burgers, krokante kroketjes & grote desserts (alternatief: Crêperie Rouennaise, 4,7★).',
    accent: '#B85D43',
  },
  {
    num: '3',
    time: '13:45 – 15:45',
    title: 'Wandelronde Oud Rouen',
    desc: 'Cathédrale Notre-Dame (hoogste kerktoren) → Gros-Horloge (klim langs het raderwerk, open 14:00–17:00!) → Place du Vieux Marché (vakwerkhuizen & warme wafel).',
    accent: '#1F7A7A',
  },
];

export const Slide08Day3: React.FC = () => {
  const [eveningOption, setEveningOption] = useState<'A' | 'B'>('A');

  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ paddingTop: '3.7rem', paddingBottom: '2.7rem', justifyContent: 'space-between' }}
      >
        {/* Top Split: Header + Rouen Hero Photo */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.08fr 1fr',
            gap: '1.7rem',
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
            <h2 className="slide-title slide-title--lg" style={{ marginTop: '0.4rem' }}>
              Middeleeuws Rouen &amp; <em>Avondduik</em>
            </h2>

            <div
              className="surface-card--warm"
              style={{
                marginTop: '0.85rem',
                padding: '0.78rem 1.05rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.7rem',
              }}
            >
              <Car size={18} color="var(--volvo-red)" style={{ flexShrink: 0, marginTop: '0.14rem' }} />
              <div style={{ fontSize: '0.92rem', lineHeight: 1.4, color: 'var(--ink-dark)' }}>
                <strong>09:00 vertrek (50 min):</strong> Parkeren midden in het centrum bij{' '}
                <em>Parking de la Cathédrale en sous-sol</em>.{' '}
                <span style={{ color: 'var(--ink-muted)' }}>
                  (Optie: ontbijten/brunchen bij <strong>Café crème</strong>, 4,8★, vanaf 08:00)
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="photo-frame"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{ height: '12.6rem' }}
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
                bottom: '0.75rem',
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
                  gap: '0.42rem',
                  fontSize: '0.9rem',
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
            marginTop: '1rem',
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
                padding: '1rem 1.2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.48rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                  style={{
                    width: '2rem',
                    height: '2rem',
                    borderRadius: '999px',
                    background: stop.accent,
                    color: '#FFFDF9',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.92rem',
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
                  fontSize: '1.28rem',
                  fontWeight: 700,
                  color: 'var(--ink-dark)',
                  lineHeight: 1.15,
                  marginTop: '0.1rem',
                }}
              >
                {stop.title}
              </h3>

              <p style={{ fontSize: '0.92rem', lineHeight: 1.38, color: 'var(--ink-muted)' }}>
                {stop.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Evening Choice Strip: Optie A vs Optie B */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.5 }}
          style={{
            marginTop: '1rem',
            padding: '0.78rem 1rem',
            borderRadius: '0.88rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.9rem',
          }}
        >
          <button
            type="button"
            onClick={() => setEveningOption('A')}
            style={{
              textAlign: 'left',
              cursor: 'pointer',
              padding: '0.62rem 0.9rem',
              borderRadius: '0.65rem',
              border: `1px solid ${eveningOption === 'A' ? 'rgba(124,218,218,0.6)' : 'rgba(250,247,242,0.14)'}`,
              background: eveningOption === 'A' ? 'rgba(31, 122, 122, 0.24)' : 'rgba(250,247,242,0.04)',
              color: 'var(--ink-cream)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.65rem',
              transition: 'all 0.2s ease',
            }}
          >
            <Waves size={18} color="#7CDADA" style={{ flexShrink: 0, marginTop: '0.14rem' }} />
            <div style={{ fontSize: '0.86rem', lineHeight: 1.36 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#7CDADA', fontWeight: 700 }}>
                AVOND OPTIE A · TERUG + ZWEMMEN + DICHTBIJ
              </div>
              <div style={{ color: 'var(--ink-cream-soft)', marginTop: '0.14rem' }}>
                <strong style={{ color: '#FFFDF9' }}>16:45–18:15</strong> Eigen zwembad →{' '}
                <strong style={{ color: '#FFFDF9' }}>18:45</strong> <strong>Le Moulin de Connelles</strong> (150 m,
                4,7★) of Thais bij <strong>Le Sabaidee</strong> (4,7★).
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setEveningOption('B')}
            style={{
              textAlign: 'left',
              cursor: 'pointer',
              padding: '0.62rem 0.9rem',
              borderRadius: '0.65rem',
              border: `1px solid ${eveningOption === 'B' ? 'rgba(223,173,107,0.6)' : 'rgba(250,247,242,0.14)'}`,
              background: eveningOption === 'B' ? 'rgba(201, 138, 62, 0.22)' : 'rgba(250,247,242,0.04)',
              color: 'var(--ink-cream)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.65rem',
              transition: 'all 0.2s ease',
            }}
          >
            <Utensils size={18} color="var(--copper-soft)" style={{ flexShrink: 0, marginTop: '0.14rem' }} />
            <div style={{ fontSize: '0.86rem', lineHeight: 1.36 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--copper-soft)', fontWeight: 700 }}>
                AVOND OPTIE B · CRÊPES IN ROUEN + AVONDDUIK
              </div>
              <div style={{ color: 'var(--ink-cream-soft)', marginTop: '0.14rem' }}>
                <strong style={{ color: '#FFFDF9' }}>17:30</strong> <strong>La Régalière</strong> (tot 22:00) of{' '}
                <strong style={{ color: '#FFFDF9' }}>19:00</strong> <strong>Crêperie Rouennaise</strong> → afsluitende
                duik op het resort (tot 21:00).
              </div>
            </div>
          </button>
        </motion.div>
      </div>
    </div>
  );
};
