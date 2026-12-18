import React from 'react';
import { motion } from 'framer-motion';
import { Castle, Palmtree, Utensils, Coffee, Waves, Sparkles } from 'lucide-react';

export const Slide07Day2: React.FC = () => {
  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ paddingTop: '3.75rem', paddingBottom: '2.75rem', justifyContent: 'space-between' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow eyebrow--teal">
            <span className="eyebrow-rule" />
            DAG 2 · MAANDAG 28 DECEMBER · KASTEEL BIJ DAGLICHT, JUNGLE IN DE MIDDAG
          </div>
          <h2 className="slide-title slide-title--lg" style={{ marginTop: '0.4rem' }}>
            Les Andelys, Kasteel Gaillard &amp; <em>Tropisch Biotropica</em>
          </h2>
        </motion.div>

        {/* Two Large Feature Image Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.55rem',
            marginTop: '1.1rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Card 1: Ochtend — Kasteel Gaillard & Les Andelys */}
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
            <div style={{ position: 'relative', height: '13.6rem', overflow: 'hidden', flexShrink: 0 }}>
              <img
                src="./images/chateau-gaillard.jpg"
                alt="Kasteel Gaillard op de krijtrotsen hoog boven de Seine bij Les Andelys"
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
                  top: '0.85rem',
                  left: '0.95rem',
                  right: '0.95rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="mono-badge" style={{ background: '#C98A3E', color: '#FFFDF9' }}>
                  OCHTEND · 10:00 – 13:15
                </span>
                <span className="mono-badge mono-badge--dark">29 min rijden</span>
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: '0.85rem',
                  left: '1.1rem',
                  right: '1.1rem',
                  color: '#FFFDF9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                }}
              >
                <Castle size={21} color="#DFAD6B" />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.48rem', fontWeight: 700 }}>
                  Kasteel Gaillard &amp; Les Andelys
                </span>
              </div>
            </div>

            <div
              style={{
                padding: '1rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                flex: 1,
                justifyContent: 'center',
              }}
            >
              <div style={{ fontSize: '0.98rem', lineHeight: 1.42, color: 'var(--ink-dark)' }}>
                Klim naar de indrukwekkende 12e-eeuwse kasteelruïne{' '}
                <strong>90 meter boven de Seine-bocht</strong> (buitenburcht &amp; uitzichtpunt gratis;
                prachtig in het ochtendlicht).
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.55rem',
                  padding: '0.56rem 0.8rem',
                  borderRadius: '0.58rem',
                  background: 'var(--copper-tint)',
                  color: '#7A4C15',
                  fontSize: '0.92rem',
                  lineHeight: 1.36,
                }}
              >
                <Utensils size={16} style={{ flexShrink: 0, marginTop: '0.14rem' }} />
                <span>
                  <strong>12:00 – 13:15 Lunch: Lm La Brasserie</strong> (4,7★, ma 08:00–16:00) in het
                  gezellige centrum van Les Andelys.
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
            <div style={{ position: 'relative', height: '13.6rem', overflow: 'hidden', flexShrink: 0 }}>
              <img
                src="./images/biotropica-jungle.jpg"
                alt="Biotropica Animal Gardens verwarmde tropische kas met lori's en luiaard"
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
                  top: '0.85rem',
                  left: '0.95rem',
                  right: '0.95rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="mono-badge" style={{ background: '#1F7A7A', color: '#FFFDF9' }}>
                  MIDDAG · 14:00 – 16:45
                </span>
                <span className="mono-badge mono-badge--dark">45 min vanaf Les Andelys</span>
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: '0.85rem',
                  left: '1.1rem',
                  right: '1.1rem',
                  color: '#FFFDF9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                }}
              >
                <Palmtree size={21} color="#7CDADA" />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.48rem', fontWeight: 700 }}>
                  Biotropica Animal Gardens
                </span>
              </div>
            </div>

            <div
              style={{
                padding: '1rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                flex: 1,
                justifyContent: 'center',
              }}
            >
              <div style={{ fontSize: '0.98rem', lineHeight: 1.42, color: 'var(--ink-dark)' }}>
                Zodra het buiten frisser en schemerig wordt stappen we de{' '}
                <strong>verwarmde tropische kas</strong> binnen: krokodillen, luiaards, piranha’s,
                aapjes en kleurrijke lori’s.
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.55rem',
                  padding: '0.56rem 0.8rem',
                  borderRadius: '0.58rem',
                  background: 'var(--teal-tint)',
                  color: '#145858',
                  fontSize: '0.92rem',
                  lineHeight: 1.36,
                }}
              >
                <Sparkles size={16} style={{ flexShrink: 0, marginTop: '0.14rem' }} />
                <span>
                  <strong>Buitenpark:</strong> pinguïns en rode panda’s · Val-de-Reuil · open tot{' '}
                  <strong>17:30</strong>.
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact Bottom Evening, Swim & Dining Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.5 }}
          style={{
            marginTop: '1.05rem',
            padding: '0.82rem 1.25rem',
            borderRadius: '0.85rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            display: 'grid',
            gridTemplateColumns: '0.95fr 1fr 1.2fr',
            gap: '1.1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Coffee size={18} color="var(--copper-soft)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.86rem', lineHeight: 1.32 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--copper-soft)', fontWeight: 700 }}>
                08:30 ONTBIJT
              </span>
              <div style={{ color: 'var(--ink-cream-soft)' }}>
                Resort-tray of croissants bij <em>Boulangerie aux 4 saisons</em>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              borderLeft: '1px solid rgba(250,247,242,0.16)',
              paddingLeft: '1rem',
            }}
          >
            <Waves size={18} color="#7CDADA" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.86rem', lineHeight: 1.32 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#7CDADA', fontWeight: 700 }}>
                17:15 – 18:30 ZWEMMEN
              </span>
              <div style={{ color: 'var(--ink-cream-soft)' }}>
                Plonzen &amp; bubbelbad op ons <strong style={{ color: '#FFFDF9' }}>eigen complex</strong> (23 min terug)
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              borderLeft: '1px solid rgba(250,247,242,0.16)',
              paddingLeft: '1rem',
            }}
          >
            <Utensils size={18} color="var(--copper-soft)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.86rem', lineHeight: 1.32 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--copper-soft)', fontWeight: 700 }}>
                19:00 DINER
              </span>
              <div style={{ color: 'var(--ink-cream-soft)' }}>
                <strong style={{ color: '#FFFDF9' }}>Le Comptoir du Malt</strong> (4,3★, 18 min) of{' '}
                <em>Le Moulin de Connelles</em> (150 m)
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
