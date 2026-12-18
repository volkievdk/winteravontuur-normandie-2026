import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface Slide05Props {
  onJumpToSlide: (index: number) => void;
}

const DAYS = [
  {
    slideIndex: 5, // Slide 6
    day: 'DAG 1 · ZO 27 DEC',
    title: 'Roadtrip & Plons',
    accent: '#C98A3E',
    image: './images/volvo-v60-roadtrip.jpg',
    items: [
      'Rit Hilversum → Connelles (+ evt. laatste dag kerstmarkt Rouen)',
      'Eerste duik op ons eigen complex',
      'Diner: Au Bureau (Val-de-Reuil) of Le Moulin de Connelles',
    ],
  },
  {
    slideIndex: 6, // Slide 7
    day: 'DAG 2 · MA 28 DEC',
    title: 'Kasteel & Jungle',
    accent: '#1F7A7A',
    image: './images/chateau-gaillard.jpg',
    items: [
      'Ochtend: Kasteel Gaillard & lunch in Les Andelys',
      'Middag: Tropische kas Biotropica (Val-de-Reuil)',
      'Eigen zwembad & diner bij Le Comptoir du Malt',
    ],
  },
  {
    slideIndex: 7, // Slide 8
    day: 'DAG 3 · DI 29 DEC',
    title: 'Middeleeuws Rouen',
    accent: '#B85D43',
    image: './images/rouen-medieval.jpg',
    items: [
      'Historial Jeanne d’Arc, Kathedraal & Gros-Horloge',
      'Opwarmen in ons eigen zwembad & bubbelbad',
      'Afsluitingsdiner: Crêpes in Rouen, Le Moulin de Connelles of Le Sabaidee',
    ],
  },
  {
    slideIndex: 8, // Slide 9
    day: 'DAG 4 · WO 30 DEC',
    title: 'Relaxt Naar Huis',
    accent: '#0F1E2E',
    image: './images/resort-pool-manor.jpg',
    items: [
      'Optioneel korte ochtendduik (09:00) & uitchecken (10:00)',
      'Relaxte terugreis met lunchstop onderweg',
      'Ruim vóór het avondeten weer thuis in Hilversum (~17:30)',
    ],
  },
];

export const Slide05Roadmap: React.FC<Slide05Props> = ({ onJumpToSlide }) => {
  return (
    <div className="slide slide--light">
      <div className="slide-inner" style={{ paddingTop: '3.85rem', paddingBottom: '2.8rem', justifyContent: 'space-between' }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}
        >
          <div>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              OVERZICHT VAN ALLE 4 DAGEN
            </div>
            <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.45rem' }}>
              Het grote <em>4-dagenplan</em>
            </h2>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: 'var(--ink-muted)',
            }}
          >
            Klik op een dag om direct naar de dagslide te springen →
          </span>
        </motion.div>

        {/* 4 Clickable Day Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
            marginTop: '1.35rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {DAYS.map((d, idx) => (
            <motion.button
              key={d.day}
              type="button"
              onClick={() => onJumpToSlide(d.slideIndex)}
              className="surface-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ delay: 0.1 + idx * 0.08, duration: 0.5 }}
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                padding: 0,
                height: '100%',
              }}
            >
              {/* Photo Header */}
              <div style={{ position: 'relative', height: '10.2rem', width: '100%', overflow: 'hidden', flexShrink: 0 }}>
                <img
                  src={d.image}
                  alt={d.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(15,30,46,0.18) 0%, rgba(15,30,46,0.72) 100%)',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '0.8rem',
                    left: '0.85rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.09em',
                    padding: '0.28rem 0.62rem',
                    borderRadius: '0.35rem',
                    background: d.accent,
                    color: '#FFFDF9',
                  }}
                >
                  {d.day}
                </span>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '1.1rem 1.2rem 1.15rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  flex: 1,
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.44rem',
                      fontWeight: 700,
                      color: 'var(--ink-dark)',
                      lineHeight: 1.15,
                    }}
                  >
                    {d.title}
                  </h3>

                  <ul
                    style={{
                      listStyle: 'none',
                      marginTop: '0.88rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.68rem',
                    }}
                  >
                    {d.items.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.52rem',
                          fontSize: '0.94rem',
                          lineHeight: 1.36,
                          color: 'var(--ink-muted)',
                        }}
                      >
                        <span
                          style={{
                            width: '0.4rem',
                            height: '0.4rem',
                            borderRadius: '999px',
                            background: d.accent,
                            flexShrink: 0,
                            marginTop: '0.42rem',
                          }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    marginTop: '0.85rem',
                    paddingTop: '0.7rem',
                    borderTop: '1px solid var(--line-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    color: d.accent,
                  }}
                >
                  <span>BEKIJK DAGPLAN</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
