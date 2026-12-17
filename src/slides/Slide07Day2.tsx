import React from 'react';
import { motion } from 'framer-motion';
import { Palmtree, Waves, AlertCircle, Coffee, Utensils, Sparkles } from 'lucide-react';

export const Slide07Day2: React.FC = () => {
  return (
    <div className="slide slide--light">
      <div className="slide-inner" style={{ paddingTop: '3.85rem', justifyContent: 'space-between' }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="eyebrow eyebrow--teal">
            <span className="eyebrow-rule" />
            DAG 2 · MAANDAG 28 DECEMBER · ALLES BINNEN 25 MINUTEN
          </div>
          <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.45rem' }}>
            Tropische Jungle &amp; <em>Groot Zwemfestijn</em>
          </h2>
        </motion.div>

        {/* Two Large Feature Image Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.65rem',
            marginTop: '1.3rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Card 1: Biotropica */}
          <motion.div
            className="surface-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', height: '14.2rem', overflow: 'hidden' }}>
              <img
                src="./images/biotropica-jungle.jpg"
                alt="Biotropica Animal Gardens verwarmde tropische kas met lori's en luiaard"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(15,30,46,0.12) 0%, rgba(15,30,46,0.72) 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '0.9rem',
                  left: '1rem',
                  right: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="mono-badge" style={{ background: '#1F7A7A', color: '#FFFDF9' }}>
                  OCHTEND · 10:00 – 13:00
                </span>
                <span className="mono-badge mono-badge--dark">Val-de-Reuil · 23 min</span>
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: '0.9rem',
                  left: '1.15rem',
                  right: '1.15rem',
                  color: '#FFFDF9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                }}
              >
                <Palmtree size={21} color="#DFAD6B" />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.52rem', fontWeight: 700 }}>
                  Biotropica Animal Gardens
                </span>
              </div>
            </div>

            <div
              style={{
                padding: '1.15rem 1.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.68rem',
                flex: 1,
                justifyContent: 'center',
              }}
            >
              <div style={{ fontSize: '1.03rem', lineHeight: 1.44, color: 'var(--ink-dark)' }}>
                <strong>Enorme verwarmde tropische kas</strong> midden in de winter: krokodillen,
                luiaards, piranha’s, aapjes en kleurrijke lori’s voeren.
              </div>
              <div style={{ fontSize: '1.01rem', lineHeight: 1.42, color: 'var(--ink-muted)' }}>
                <strong>Buitenpark:</strong> pinguïns, wallaby’s en rode panda’s op een compacte,
                overzichtelijke route.
              </div>
            </div>
          </motion.div>

          {/* Card 2: Caséo */}
          <motion.div
            className="surface-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative', height: '14.2rem', overflow: 'hidden' }}>
              <img
                src="./images/caseo-aquatic.jpg"
                alt="Complexe aquatique Caséo overdekt recreatiezwembad in Louviers"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(15,30,46,0.12) 0%, rgba(15,30,46,0.72) 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '0.9rem',
                  left: '1rem',
                  right: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="mono-badge" style={{ background: '#C98A3E', color: '#FFFDF9' }}>
                  MIDDAG · 14:30 – 17:00
                </span>
                <span className="mono-badge mono-badge--dark">Louviers · 20 min</span>
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: '0.9rem',
                  left: '1.15rem',
                  right: '1.15rem',
                  color: '#FFFDF9',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                }}
              >
                <Waves size={21} color="#7CDADA" />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.52rem', fontWeight: 700 }}>
                  Complexe aquatique Caséo
                </span>
              </div>
            </div>

            <div
              style={{
                padding: '1.15rem 1.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.72rem',
                flex: 1,
                justifyContent: 'center',
              }}
            >
              <div style={{ fontSize: '1.03rem', lineHeight: 1.44, color: 'var(--ink-dark)' }}>
                Groot recreatiebad (<em>bassin ludique</em>) + 25-meterbad, speciaal in de
                kerstvakantie open van <strong>09:30 tot 20:00</strong>.
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                  padding: '0.62rem 0.85rem',
                  borderRadius: '0.6rem',
                  background: 'var(--terracotta-tint)',
                  color: '#7E3520',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  lineHeight: 1.36,
                }}
              >
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '0.12rem' }} />
                <span>
                  Belangrijke Franse regel: strakke zwembroek (slip of strakke boxer) verplicht voor
                  mannen en jongens!
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact Dining & Schedule Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          style={{
            marginTop: '1.2rem',
            padding: '0.88rem 1.35rem',
            borderRadius: '0.85rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <Coffee size={18} color="var(--copper-soft)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.9rem', lineHeight: 1.35 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--copper-soft)', fontWeight: 600 }}>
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
              gap: '0.7rem',
              borderLeft: '1px solid rgba(250,247,242,0.16)',
              paddingLeft: '1.1rem',
            }}
          >
            <Utensils size={18} color="#7CDADA" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.9rem', lineHeight: 1.35 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: '#7CDADA', fontWeight: 600 }}>
                13:15 LUNCH
              </span>
              <div style={{ color: 'var(--ink-cream-soft)' }}>
                <strong style={{ color: '#FFFDF9' }}>The Factory Sports Café</strong> · burgers, croques &amp; salades
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.7rem',
              borderLeft: '1px solid rgba(250,247,242,0.16)',
              paddingLeft: '1.1rem',
            }}
          >
            <Sparkles size={18} color="var(--copper-soft)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.9rem', lineHeight: 1.35 }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--copper-soft)', fontWeight: 600 }}>
                18:30 DINER
              </span>
              <div style={{ color: 'var(--ink-cream-soft)' }}>
                <strong style={{ color: '#FFFDF9' }}>55 Signature (4,9★)</strong> of pizza bij <em>PIZZA FACTORY</em>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
