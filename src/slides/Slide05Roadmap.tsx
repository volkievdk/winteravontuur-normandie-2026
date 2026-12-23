import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ImageSourceBadge } from '../components/ImageSourceBadge';

interface Slide05Props {
  onJumpToSlide: (index: number) => void;
}

const DAYS = [
  {
    slideIndex: 5, // Slide 6
    day: 'DAG 1 · ZO 27 DEC',
    title: 'Roadtrip & Haardvuur',
    accent: '#C98A3E',
    image: './images/normandy-roadtrip.jpg',
    imageSource: 'ai' as const,
    confirmedBadge: 'Auberge Les Canisses',
    items: [
      'Rit naar Connelles (+ evt. laatste dag kerstmarkt Rouen / gratis Musée des Beaux-Arts)',
      'Eerste duik op ons eigen complex',
      'Diner: Auberge Les Canisses',
    ],
  },
  {
    slideIndex: 6, // Slide 7
    day: 'DAG 2 · MA 28 DEC',
    title: 'Kasteel, Jungle & Burgers',
    accent: '#1F7A7A',
    image: './images/chateau-gaillard.jpg',
    imageSource: 'ai' as const,
    confirmedBadge: 'BIG BEEF ROUEN',
    items: [
      'Ochtend: Kasteel Gaillard & broodjes bij Le Fournil du Bord de Seine',
      'Middag: Tropische kas Biotropica & eigen zwembad',
      'Diner: BIG BEEF ROUEN',
    ],
  },
  {
    slideIndex: 7, // Slide 8
    day: 'DAG 3 · DI 29 DEC',
    title: 'Knus Rouen & Monet',
    accent: '#B85D43',
    image: './images/rouen-medieval.jpg',
    imageSource: 'ai' as const,
    confirmedBadge: 'Le Boom Boom',
    items: [
      'Artefact, Kathedraal & Monets 30 schilderijen (+ opt. Historial)',
      'Lunch: Le Boom Boom · Gros-Horloge, vakwerkplein & Dame Cakes',
      'Avondduik op ons eigen complex',
    ],
  },
  {
    slideIndex: 9, // Slide 10 (after Slide 9 Monet)
    day: 'DAG 4 · WO 30 DEC',
    title: 'Relaxt Naar Huis',
    accent: '#0F1E2E',
    image: './images/connelles/zwembad.jpg',
    imageSource: 'real-photo' as const,
    confirmedBadge: null,
    items: [
      'Laatste ontbijt & optionele ochtendduik (09:00)',
      'Uitchecken om 10:00 zonder haast',
      'Relaxte terugreis naar Hilversum (~17:30 thuis)',
    ],
  },
];

export const Slide05Roadmap: React.FC<Slide05Props> = ({ onJumpToSlide }) => {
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
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}
        >
          <div>
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              OVERZICHT VAN ALLE 4 DAGEN
            </div>
            <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.4rem' }}>
              Het grote <em>4-dagenplan</em>
            </h2>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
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
            gap: '1.2rem',
            marginTop: '1.25rem',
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
              initial={{ opacity: 0, y: 22 }}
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
              <div style={{ position: 'relative', height: '9.6rem', width: '100%', overflow: 'hidden', flexShrink: 0 }}>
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
                    top: '0.72rem',
                    left: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.09em',
                    padding: '0.26rem 0.58rem',
                    borderRadius: '0.35rem',
                    background: d.accent,
                    color: '#FFFDF9',
                  }}
                >
                  {d.day}
                </span>

                <ImageSourceBadge
                  variant={d.imageSource}
                  label={d.imageSource === 'real-photo' ? 'Echte foto' : 'AI'}
                  compact
                  position="bottom-right"
                />
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '1rem 1.12rem 1.05rem',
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
                      fontSize: '1.38rem',
                      fontWeight: 700,
                      color: 'var(--ink-dark)',
                      lineHeight: 1.14,
                    }}
                  >
                    {d.title}
                  </h3>

                  {d.confirmedBadge && (
                    <div
                      style={{
                        marginTop: '0.52rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        padding: '0.2rem 0.52rem',
                        borderRadius: '999px',
                        background: 'rgba(26, 127, 86, 0.13)',
                        color: '#146243',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.67rem',
                        fontWeight: 700,
                      }}
                    >
                      <CheckCircle2 size={12} />
                      Bevestigd: {d.confirmedBadge}
                    </div>
                  )}

                  <ul
                    style={{
                      listStyle: 'none',
                      marginTop: '0.72rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.58rem',
                    }}
                  >
                    {d.items.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.48rem',
                          fontSize: '0.9rem',
                          lineHeight: 1.34,
                          color: 'var(--ink-muted)',
                        }}
                      >
                        <span
                          style={{
                            width: '0.38rem',
                            height: '0.38rem',
                            borderRadius: '999px',
                            background: d.accent,
                            flexShrink: 0,
                            marginTop: '0.4rem',
                          }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    marginTop: '0.75rem',
                    paddingTop: '0.62rem',
                    borderTop: '1px solid var(--line-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    color: d.accent,
                  }}
                >
                  <span>BEKIJK DAGPLAN</span>
                  <ArrowUpRight size={15} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
