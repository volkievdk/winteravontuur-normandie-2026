import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Castle, Home, Clock, Utensils, Car, Luggage } from 'lucide-react';

export const Slide09Day4: React.FC = () => {
  const [route, setRoute] = useState<'A' | 'B'>('A');

  return (
    <div className="slide slide--light">
      <div className="slide-inner" style={{ paddingTop: '3.75rem', paddingBottom: '2.75rem', justifyContent: 'space-between' }}>
        {/* Header + Interactive Route Toggle */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1.5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              DAG 4 · WOENSDAG 30 DECEMBER
            </div>
            <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.4rem' }}>
              Kasteel boven de Seine &amp; <em>Naar Huis</em>
            </h2>
          </motion.div>

          {/* Interactive Toggle Switch */}
          <div
            role="tablist"
            aria-label="Kies terugreisroute"
            style={{
              display: 'inline-flex',
              padding: '0.3rem',
              borderRadius: '999px',
              background: 'var(--bg-light-warm)',
              border: '1px solid var(--line-light-strong)',
              gap: '0.26rem',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={route === 'A'}
              onClick={() => setRoute('A')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.54rem 1.1rem',
                borderRadius: '999px',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                fontWeight: 700,
                background: route === 'A' ? 'var(--bg-dark)' : 'transparent',
                color: route === 'A' ? '#FFFDF9' : 'var(--ink-muted)',
                transition: 'all 0.22s ease',
              }}
            >
              <Castle size={16} />
              Met Kasteelstop (aanrader)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={route === 'B'}
              onClick={() => setRoute('B')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.54rem 1.1rem',
                borderRadius: '999px',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                fontWeight: 700,
                background: route === 'B' ? 'var(--teal)' : 'transparent',
                color: route === 'B' ? '#FFFDF9' : 'var(--ink-muted)',
                transition: 'all 0.22s ease',
              }}
            >
              <Home size={16} />
              Snel naar huis
            </button>
          </div>
        </div>

        {/* Main Split Content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.12fr 1fr',
            gap: '1.85rem',
            marginTop: '1.1rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Left: Panoramic Château Gaillard Photo */}
          <motion.div
            className="photo-frame"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            style={{ height: '100%' }}
          >
            <img
              src="./images/chateau-gaillard.jpg"
              alt="Kasteel Gaillard hoog op de krijtrotsen boven de bocht van de Seine bij Les Andelys"
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 56%, rgba(15,30,46,0.84) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '1.4rem',
                right: '1.4rem',
                bottom: '1.2rem',
                color: 'var(--ink-cream)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.13em',
                  color: 'var(--copper-soft)',
                }}
              >
                LES ANDELYS · 90 METER BOVEN DE SEINE
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.58rem',
                  fontWeight: 700,
                  marginTop: '0.18rem',
                }}
              >
                Château Gaillard · <em>Panoramische Finale</em>
              </div>
            </div>
          </motion.div>

          {/* Right: Morning Prep + Active Route Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem', minHeight: 0 }}>
            {/* Morning Card */}
            <div
              className="surface-card--warm"
              style={{
                padding: '0.82rem 1.15rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
              }}
            >
              <div
                style={{
                  width: '2.3rem',
                  height: '2.3rem',
                  borderRadius: '0.62rem',
                  background: 'var(--copper-tint)',
                  color: 'var(--copper)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Luggage size={18} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="mono-badge mono-badge--copper">08:30 – 09:45</span>
                  <strong style={{ fontSize: '1rem' }}>Ochtend &amp; Uitchecken</strong>
                </div>
                <div style={{ fontSize: '0.91rem', color: 'var(--ink-muted)', marginTop: '0.16rem' }}>
                  Laatste ontbijt, koffers in de rode Volvo V60 en uiterlijk <strong>10:00</strong> uitchecken.
                </div>
              </div>
            </div>

            {/* Dynamic Route A or Route B Panel */}
            <AnimatePresence mode="wait">
              {route === 'A' ? (
                <motion.div
                  key="routeA"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    flex: 1,
                    minHeight: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.68rem',
                  }}
                >
                  <div className="surface-card" style={{ padding: '0.86rem 1.15rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <Castle size={17} color="var(--copper)" />
                      <span className="mono-badge mono-badge--copper">09:45 – 11:15</span>
                      <strong style={{ fontSize: '1.02rem' }}>Kasteel Gaillard (Les Andelys · 29 min)</strong>
                    </div>
                    <p style={{ fontSize: '0.93rem', color: 'var(--ink-muted)', marginTop: '0.3rem', lineHeight: 1.38 }}>
                      Gratis buitenburcht van Richard Leeuwenhart en spectaculair uitzicht{' '}
                      <strong style={{ color: 'var(--ink-dark)' }}>90 meter boven de Seine-bocht</strong>.
                    </p>
                  </div>

                  <div className="surface-card" style={{ padding: '0.86rem 1.15rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <Utensils size={17} color="var(--terracotta)" />
                      <span className="mono-badge mono-badge--terracotta">11:30 – 12:45</span>
                      <strong style={{ fontSize: '1.02rem' }}>Afscheidslunch aan de Seine</strong>
                    </div>
                    <p style={{ fontSize: '0.93rem', color: 'var(--ink-muted)', marginTop: '0.3rem', lineHeight: 1.38 }}>
                      Nog één keer genieten bij <strong>Lm La Brasserie (4,7★)</strong> of{' '}
                      <strong>La Table Normande (4,6★)</strong>.
                    </p>
                  </div>

                  <div
                    className="surface-card"
                    style={{
                      padding: '0.86rem 1.15rem',
                      background: 'var(--bg-dark)',
                      color: 'var(--ink-cream)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <Car size={17} color="#E25258" />
                      <span className="mono-badge mono-badge--dark">12:45 – 20:00</span>
                      <strong style={{ fontSize: '1.02rem' }}>Terugreis naar Hilversum</strong>
                    </div>
                    <p style={{ fontSize: '0.92rem', color: 'var(--ink-cream-soft)', marginTop: '0.28rem', lineHeight: 1.38 }}>
                      545 km · ca. 6u 32m rijtijd in de rode Volvo V60 + korte stop onderweg.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="routeB"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="surface-card"
                  style={{
                    flex: 1,
                    minHeight: 0,
                    padding: '1.35rem 1.45rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    border: '1px solid rgba(31, 122, 122, 0.35)',
                  }}
                >
                  <div>
                    <span className="mono-badge mono-badge--teal">ROUTE B · RELAXT VÓÓR HET AVONDETEN THUIS</span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.72rem',
                        fontWeight: 700,
                        marginTop: '0.7rem',
                        color: 'var(--ink-dark)',
                      }}
                    >
                      Direct terug &amp; om 17:00 weer in Hilversum
                    </h3>
                    <p style={{ fontSize: '1rem', color: 'var(--ink-muted)', marginTop: '0.55rem', lineHeight: 1.46 }}>
                      Liever rustig uitpakken en op tijd thuis voor het avondeten? Dan slaan we de
                      kasteelstop over en rijden we direct vanuit Connelles terug.
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '0.9rem',
                      marginTop: '0.9rem',
                    }}
                  >
                    <div
                      style={{
                        padding: '0.85rem 1rem',
                        borderRadius: '0.75rem',
                        background: 'var(--teal-tint)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--teal)', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 700 }}>
                        <Clock size={15} /> 09:30 VERTREK
                      </div>
                      <div style={{ fontSize: '0.92rem', color: 'var(--ink-dark)', marginTop: '0.28rem' }}>
                        Direct vertrekken vanuit Connelles + lunchen langs de snelweg
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '0.85rem 1rem',
                        borderRadius: '0.75rem',
                        background: 'var(--bg-dark)',
                        color: 'var(--ink-cream)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--copper-soft)', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 700 }}>
                        <Home size={15} /> ROND 17:00 THUIS
                      </div>
                      <div style={{ fontSize: '0.92rem', color: 'var(--ink-cream-soft)', marginTop: '0.28rem' }}>
                        Ontspannen aankomen in Hilversum vóór het avondeten!
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
