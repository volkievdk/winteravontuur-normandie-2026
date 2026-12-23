import React from 'react';
import { motion } from 'framer-motion';
import { Castle, Palmtree, Utensils, Waves, CheckCircle2, Croissant, Ticket } from 'lucide-react';
import { ImageSourceBadge } from '../components/ImageSourceBadge';

export const Slide07Day2: React.FC = () => {
  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ paddingTop: '3.7rem', paddingBottom: '2.7rem', justifyContent: 'space-between' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow eyebrow--teal">
            <span className="eyebrow-rule" />
            DAG 2 · MAANDAG 28 DECEMBER · KASTEEL, JUNGLE &amp; CÉDRIC’S BURGERAVOND
          </div>
          <h2 className="slide-title slide-title--lg" style={{ marginTop: '0.38rem' }}>
            Kasteel Gaillard, Tropisch Biotropica &amp; <em>BIG BEEF</em>
          </h2>
        </motion.div>

        {/* Two Large Feature Image Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.5rem',
            marginTop: '1rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Card 1: Ochtend — Kasteel Gaillard & Lunch bij Le Fournil */}
          <motion.div
            className="surface-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              minHeight: 0,
            }}
          >
            <div style={{ position: 'relative', height: '12.6rem', overflow: 'hidden', flexShrink: 0 }}>
              <img
                src="./images/chateau-gaillard.jpg"
                alt="Sfeerimpressie van Kasteel Gaillard op de krijtrotsen hoog boven de Seine"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(15,30,46,0.14) 0%, rgba(15,30,46,0.78) 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '0.8rem',
                  left: '0.9rem',
                  right: '0.9rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="mono-badge" style={{ background: '#C98A3E', color: '#FFFDF9' }}>
                  OCHTEND · 09:30 – 12:15
                </span>
                <span className="mono-badge mono-badge--dark">Les Andelys · 29 min</span>
              </div>
              <ImageSourceBadge variant="ai" compact position="bottom-right" />
              <div
                style={{
                  position: 'absolute',
                  bottom: '0.78rem',
                  left: '1rem',
                  right: '4.5rem',
                  color: '#FFFDF9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <Castle size={20} color="#DFAD6B" />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.44rem', fontWeight: 700 }}>
                  Kasteel Gaillard &amp; Bakkerijlunch
                </span>
              </div>
            </div>

            <div
              style={{
                padding: '0.95rem 1.2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.58rem',
                flex: 1,
                justifyContent: 'center',
              }}
            >
              <div style={{ fontSize: '0.95rem', lineHeight: 1.4, color: 'var(--ink-dark)' }}>
                <strong>Gratis buitenburcht</strong> en spectaculair uitzicht{' '}
                <strong>90 meter boven de Seine</strong> in het frisse ochtendlicht.
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.55rem',
                  padding: '0.58rem 0.8rem',
                  borderRadius: '0.58rem',
                  background: 'var(--copper-tint)',
                  color: '#7A4C15',
                  fontSize: '0.9rem',
                  lineHeight: 1.36,
                }}
              >
                <Croissant size={17} style={{ flexShrink: 0, marginTop: '0.12rem' }} />
                <span>
                  <strong>12:15 – 13:15 Lunch: Le Fournil du Bord de Seine</strong> — Knapperig
                  stokbrood, verse belegde broodjes, warme quiches &amp; patisserie{' '}
                  <strong>(open tot 13:30!)</strong>.
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Middag — Biotropica Animal Gardens */}
          <motion.div
            className="surface-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              minHeight: 0,
            }}
          >
            <div style={{ position: 'relative', height: '12.6rem', overflow: 'hidden', flexShrink: 0 }}>
              <img
                src="./images/biotropica-jungle.jpg"
                alt="Sfeerimpressie van de verwarmde tropische kas van Biotropica"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(15,30,46,0.14) 0%, rgba(15,30,46,0.78) 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '0.8rem',
                  left: '0.9rem',
                  right: '0.9rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="mono-badge" style={{ background: '#1F7A7A', color: '#FFFDF9' }}>
                  MIDDAG · 13:45 – 16:30
                </span>
                <span className="mono-badge mono-badge--dark">45 min vanaf Les Andelys</span>
              </div>
              <ImageSourceBadge variant="ai" compact position="bottom-right" />
              <div
                style={{
                  position: 'absolute',
                  bottom: '0.78rem',
                  left: '1rem',
                  right: '4.5rem',
                  color: '#FFFDF9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <Palmtree size={20} color="#7CDADA" />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.44rem', fontWeight: 700 }}>
                  Biotropica Animal Gardens
                </span>
              </div>
            </div>

            <div
              style={{
                padding: '0.95rem 1.2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.58rem',
                flex: 1,
                justifyContent: 'center',
              }}
            >
              <div style={{ fontSize: '0.95rem', lineHeight: 1.4, color: 'var(--ink-dark)' }}>
                Opwarmen in de <strong>tropische kas</strong> (krokodillen, luiaards, aapjes,
                lori’s) + buitenpark (pinguïns, rode panda’s).
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.55rem',
                  padding: '0.58rem 0.8rem',
                  borderRadius: '0.58rem',
                  background: 'var(--teal-tint)',
                  color: '#145858',
                  fontSize: '0.89rem',
                  lineHeight: 1.36,
                }}
              >
                <Ticket size={16} style={{ flexShrink: 0, marginTop: '0.14rem' }} />
                <span>
                  Open 10:00–17:30 (kassa tot 16:00) · <strong>Geen vooraf boeken nodig</strong>{' '}
                  (kassa of <code>biotropica.fr</code> · parkeren € 6 ter plaatse).
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Evening Bar: Own Resort Swim + Confirmed BIG BEEF ROUEN */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.5 }}
          style={{
            marginTop: '1rem',
            padding: '0.84rem 1.3rem',
            borderRadius: '0.85rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            display: 'grid',
            gridTemplateColumns: '0.88fr 1.32fr',
            gap: '1.25rem',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.72rem' }}>
            <Waves size={19} color="#7CDADA" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.89rem', lineHeight: 1.34 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#7CDADA', fontWeight: 700 }}>
                17:00 – 18:00 · EIGEN COMPLEX
              </span>
              <div style={{ color: 'var(--ink-cream-soft)' }}>
                Zwemmen in ons eigen binnenzwembad &amp; bubbelbad (23 min terugrijden)
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              borderLeft: '1px solid rgba(250,247,242,0.16)',
              paddingLeft: '1.2rem',
            }}
          >
            <Utensils size={19} color="var(--copper-soft)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.89rem', lineHeight: 1.34 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--copper-soft)', fontWeight: 700 }}>
                  19:00 DINER · BIG BEEF ROUEN (Le Grand-Quevilly · 38 min)
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.24rem',
                    padding: '0.14rem 0.48rem',
                    borderRadius: '999px',
                    background: 'rgba(56, 193, 134, 0.2)',
                    border: '1px solid rgba(56, 193, 134, 0.45)',
                    color: '#7CEBB8',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    fontWeight: 700,
                  }}
                >
                  <CheckCircle2 size={11} />
                  GERESERVEERD
                </span>
              </div>
              <div style={{ color: 'var(--ink-cream-soft)', marginTop: '0.12rem' }}>
                Ambachtelijke slagersburgers &amp; verse friet voor Cédric, top-steaks voor de rest van het gezin!
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
