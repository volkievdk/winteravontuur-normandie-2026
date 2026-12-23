import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Waves,
  Gamepad2,
  Coffee,
  Clock,
  Car,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ImageOff,
} from 'lucide-react';
import { CONNELLES_REAL_PHOTOS } from '../data/presentationData';
import { ImageSourceBadge } from '../components/ImageSourceBadge';

export const Slide03Resort: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});

  const activePhoto = CONNELLES_REAL_PHOTOS[activeIdx] ?? CONNELLES_REAL_PHOTOS[0];
  const isBroken = !!brokenMap[activePhoto.id];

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
      title: 'Eigen verwarmd binnenzwembad & bubbelbad',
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

  const stepPhoto = (delta: number) => {
    setActiveIdx((i) => (i + delta + CONNELLES_REAL_PHOTOS.length) % CONNELLES_REAL_PHOTOS.length);
  };

  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ paddingTop: '3.75rem', paddingBottom: '2.7rem', justifyContent: 'space-between' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.16fr 1fr',
            gap: '2.3rem',
            flex: 1,
            alignItems: 'stretch',
            minHeight: 0,
          }}
        >
          {/* Left 55%: Real Photo Gallery (Main Photo + 4 Clickable Thumbnails + Lightbox) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem', minHeight: 0 }}>
            <motion.div
              className="photo-frame"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              style={{ flex: 1, minHeight: 0, cursor: isBroken ? 'default' : 'zoom-in' }}
              onClick={() => {
                if (!isBroken) setLightboxOpen(true);
              }}
              role="button"
              tabIndex={0}
              aria-label={`Vergroot foto: ${activePhoto.title}`}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !isBroken) {
                  e.preventDefault();
                  setLightboxOpen(true);
                }
              }}
            >
              <AnimatePresence mode="wait">
                {!isBroken ? (
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.caption}
                    initial={{ opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.32 }}
                    onError={() => setBrokenMap((p) => ({ ...p, [activePhoto.id]: true }))}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <div
                    key={`placeholder-${activePhoto.id}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(145deg, #16283B 0%, #0F1E2E 100%)',
                      color: '#FAF7F2',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '2rem',
                      textAlign: 'center',
                      gap: '0.65rem',
                    }}
                  >
                    <ImageOff size={32} color="#DFAD6B" />
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                      {activePhoto.title}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--ink-cream-soft)', maxWidth: '24rem' }}>
                      Plaats de echte Booking.com-foto in{' '}
                      <code>/public/images/connelles/{activePhoto.filename}</code>
                    </div>
                  </div>
                )}
              </AnimatePresence>

              {/* Readability gradient at bottom */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  background: 'linear-gradient(180deg, transparent 54%, rgba(15, 30, 46, 0.84) 100%)',
                }}
              />

              {/* Real Photo Transparency Badge */}
              <ImageSourceBadge
                variant="real-photo"
                label="Echte foto · Connelles"
                position="top-left"
              />

              {/* Click-to-enlarge pill */}
              {!isBroken && (
                <span
                  style={{
                    position: 'absolute',
                    top: '0.65rem',
                    right: '0.65rem',
                    zIndex: 10,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.32rem',
                    padding: '0.28rem 0.6rem',
                    borderRadius: '999px',
                    background: 'rgba(15, 30, 46, 0.68)',
                    border: '1px solid rgba(250, 247, 242, 0.22)',
                    color: '#FAF7F2',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <ZoomIn size={12} />
                  Vergroot
                </span>
              )}

              {/* Caption */}
              <div
                style={{
                  position: 'absolute',
                  left: '1.2rem',
                  right: '1.2rem',
                  bottom: '0.95rem',
                  color: 'var(--ink-cream)',
                  pointerEvents: 'none',
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.28rem', fontWeight: 700 }}>
                  {activePhoto.title}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--ink-cream-soft)', marginTop: '0.14rem' }}>
                  {activePhoto.caption}
                </div>
              </div>
            </motion.div>

            {/* 4 Clickable Real Photo Thumbnails */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.6rem', height: '5.1rem', flexShrink: 0 }}>
              {CONNELLES_REAL_PHOTOS.map((photo, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      position: 'relative',
                      padding: 0,
                      borderRadius: '0.62rem',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: isActive ? '2.5px solid var(--copper)' : '1.5px solid var(--line-light)',
                      boxShadow: isActive ? '0 0 0 2px rgba(201,138,62,0.28)' : 'none',
                      background: '#0F1E2E',
                      opacity: isActive ? 1 : 0.78,
                      transition: 'all 0.18s ease',
                    }}
                    aria-label={`Toon foto: ${photo.title}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      onError={() => setBrokenMap((p) => ({ ...p, [photo.id]: true }))}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, transparent 40%, rgba(15,30,46,0.8) 100%)',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        left: '0.38rem',
                        right: '0.38rem',
                        bottom: '0.28rem',
                        color: '#FAF7F2',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.67rem',
                        fontWeight: 700,
                        textAlign: 'left',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {photo.id === 'buitenkant'
                        ? 'Landhuis'
                        : photo.id === 'zwembad'
                        ? 'Zwembad'
                        : photo.id === 'appartement'
                        ? 'Woonkamer'
                        : 'Slaapkamer'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 45%: Resort Highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 0 }}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="eyebrow">
                <span className="eyebrow-rule" />
                ONZE THUISBASIS IN CONNELLES
              </div>
              <h2 className="slide-title slide-title--lg" style={{ marginTop: '0.45rem' }}>
                Club Wyndham Normandy
              </h2>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: '1rem',
                  color: 'var(--ink-muted)',
                  marginTop: '0.35rem',
                  lineHeight: 1.38,
                }}
              >
                Karma Manoir des Deux Amants · 40B Route d’Amfreville-Sous-les-Monts, Connelles
              </p>
            </motion.div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.78rem', marginTop: '0.9rem' }}>
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    className="surface-card"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + idx * 0.08, duration: 0.48 }}
                    style={{
                      padding: '0.88rem 1.12rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.92rem',
                    }}
                  >
                    <div
                      style={{
                        width: '2.4rem',
                        height: '2.4rem',
                        borderRadius: '0.68rem',
                        background: item.tint,
                        color: item.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: '0.06rem',
                      }}
                    >
                      <Icon size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-dark)' }}>
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: '0.94rem',
                          color: 'var(--ink-muted)',
                          marginTop: '0.14rem',
                          lineHeight: 1.36,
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
          transition={{ delay: 0.42, duration: 0.5 }}
          style={{
            marginTop: '1.1rem',
            padding: '0.78rem 1.45rem',
            borderRadius: '0.8rem',
            background: 'var(--bg-dark)',
            color: 'var(--ink-cream)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.86rem',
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
            <Car size={15} color="#7CDADA" />
            <strong>Gratis parkeren</strong> op het terrein
          </span>
        </motion.div>
      </div>

      {/* Click-to-Enlarge Lightbox Modal inside the 16:9 Stage */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            style={{ zIndex: 80, padding: '1.8rem' }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activePhoto.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                width: '66rem',
                height: '38.5rem',
                borderRadius: '1.1rem',
                overflow: 'hidden',
                background: '#09131E',
                border: '1px solid rgba(250,247,242,0.22)',
                boxShadow: '0 2.5rem 5rem rgba(0,0,0,0.65)',
              }}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#09131E' }}
              />

              <ImageSourceBadge variant="real-photo" label="Echte foto · Connelles" position="top-left" />

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Sluit vergroting"
                style={{
                  position: 'absolute',
                  top: '0.85rem',
                  right: '0.85rem',
                  width: '2.4rem',
                  height: '2.4rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(250,247,242,0.28)',
                  background: 'rgba(15,30,46,0.82)',
                  color: '#FAF7F2',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>

              <button
                type="button"
                onClick={() => stepPhoto(-1)}
                aria-label="Vorige foto"
                style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '2.6rem',
                  height: '2.6rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(250,247,242,0.28)',
                  background: 'rgba(15,30,46,0.78)',
                  color: '#FAF7F2',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => stepPhoto(1)}
                aria-label="Volgende foto"
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '2.6rem',
                  height: '2.6rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(250,247,242,0.28)',
                  background: 'rgba(15,30,46,0.78)',
                  color: '#FAF7F2',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRight size={20} />
              </button>

              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: '1.1rem 1.6rem',
                  background: 'linear-gradient(180deg, transparent 0%, rgba(9,19,30,0.92) 100%)',
                  color: '#FAF7F2',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                    {activePhoto.title}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--ink-cream-soft)', marginTop: '0.16rem' }}>
                    {activePhoto.caption}
                  </div>
                </div>
                <span className="mono-badge mono-badge--dark">
                  {activeIdx + 1} / {CONNELLES_REAL_PHOTOS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
