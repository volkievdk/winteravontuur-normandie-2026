import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Tv, Smartphone, Wifi, Check, Copy, Maximize2, ShieldCheck } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface SamsungTvModalProps {
  onClose: () => void;
  onEnterFullscreen: () => void;
  wakeLockActive: boolean;
}

export const SamsungTvModal: React.FC<SamsungTvModalProps> = ({
  onClose,
  onEnterFullscreen,
  wakeLockActive,
}) => {
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // fallback ignore
    }
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-panel modal-panel--dark"
        role="dialog"
        aria-modal="true"
        aria-label="Afspelen op Samsung QE50Q7FA 4K TV"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '64rem' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.3rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              style={{
                width: '2.8rem',
                height: '2.8rem',
                borderRadius: '0.75rem',
                background: 'rgba(201, 138, 62, 0.2)',
                color: 'var(--copper-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Tv size={22} />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.14em',
                  color: 'var(--copper-soft)',
                }}
              >
                SAMSUNG GALAXY S23 ULTRA → SAMSUNG QE50Q7FA (50&quot; 4K QLED 2025)
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, marginTop: '0.15rem' }}>
                Afspelen op de woonkamer-tv in 4K
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit TV-gids"
            style={{
              width: '2.4rem',
              height: '2.4rem',
              borderRadius: '999px',
              border: '1px solid rgba(250,247,242,0.2)',
              background: 'rgba(250,247,242,0.08)',
              color: '#FAF7F2',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 0.85fr', gap: '1.5rem' }}>
          {/* Left: 3 Tailored Samsung Playback Methods */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div
              style={{
                padding: '1rem 1.2rem',
                borderRadius: '0.85rem',
                background: 'rgba(201, 138, 62, 0.14)',
                border: '1px solid rgba(201, 138, 62, 0.42)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.02rem', color: '#FFFDF9' }}>
                <Smartphone size={17} color="var(--copper-soft)" />
                1. Draadloze Samsung DeX (Aanrader · Scherpste 16:9 beeld)
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-cream-soft)', marginTop: '0.35rem', lineHeight: 1.44 }}>
                Veeg op je <strong>Samsung S23 Ultra</strong> omlaag → tik op <strong>DeX</strong> →
                kies <strong>QE50Q7FA</strong>. Open deze link op het tv-scherm en druk op{' '}
                <strong>Volledig scherm</strong>. Je S23 Ultra werkt direct als draadloze touchpad én
                de Franse muziek speelt via de QLED-speakers!
              </p>
            </div>

            <div
              style={{
                padding: '1rem 1.2rem',
                borderRadius: '0.85rem',
                background: 'rgba(250, 247, 242, 0.06)',
                border: '1px solid rgba(250, 247, 242, 0.14)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.02rem', color: '#FFFDF9' }}>
                <Wifi size={17} color="#7CDADA" />
                2. Samsung Smart View (Snelste · 1 tik)
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-cream-soft)', marginTop: '0.35rem', lineHeight: 1.44 }}>
                Veeg omlaag op je S23 Ultra → tik op <strong>Smart View</strong> → kies je{' '}
                <strong>Samsung QE50Q7FA</strong>. Draai je telefoon horizontaal (16:9) en tik op{' '}
                <strong>Volledig scherm</strong>. Scherm-wakkerhoudstand voorkomt dat je telefoon
                dimt.
              </p>
            </div>

            <div
              style={{
                padding: '1rem 1.2rem',
                borderRadius: '0.85rem',
                background: 'rgba(250, 247, 242, 0.06)',
                border: '1px solid rgba(250, 247, 242, 0.14)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.02rem', color: '#FFFDF9' }}>
                <Tv size={17} color="#DFAD6B" />
                3. Direct in Samsung Internet op de QE50Q7FA
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-cream-soft)', marginTop: '0.35rem', lineHeight: 1.44 }}>
                Open de link direct in de <strong>Internet-browser op de tv</strong> (of via
                SmartThings). Blader ontspannen met de <strong>SolarCell-afstandsbediening</strong>{' '}
                (<code>◀</code> / <code>▶</code> / <code>OK</code>).
              </p>
            </div>
          </div>

          {/* Right: QR Code + Fullscreen & Copy Controls */}
          <div
            style={{
              padding: '1.3rem',
              borderRadius: '0.9rem',
              background: 'rgba(250, 247, 242, 0.06)',
              border: '1px solid rgba(250, 247, 242, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                padding: '0.85rem',
                borderRadius: '0.8rem',
                background: '#FFFDF8',
              }}
            >
              <QRCodeSVG value={currentUrl || 'https://normandie-2026.vercel.app'} size={150} fgColor="#0F1E2E" bgColor="#FFFDF8" />
            </div>

            <div style={{ marginTop: '0.75rem' }}>
              <div style={{ fontSize: '0.92rem', fontWeight: 700 }}>Scan met je S23 Ultra</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-cream-soft)', marginTop: '0.2rem' }}>
                Of kopieer de link om te delen via WhatsApp / SmartThings
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', width: '100%', marginTop: '0.9rem' }}>
              <button
                type="button"
                className="btn-editorial btn-editorial--copper"
                onClick={() => {
                  onEnterFullscreen();
                  onClose();
                }}
                style={{ width: '100%', padding: '0.68rem 1rem', fontSize: '0.9rem' }}
              >
                <Maximize2 size={15} />
                Start Volledig Scherm (TV)
              </button>

              <button
                type="button"
                className="btn-editorial btn-editorial--glass"
                onClick={copyLink}
                style={{ width: '100%', padding: '0.62rem 1rem', fontSize: '0.86rem' }}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Link gekopieerd!' : 'Kopieer presentatielink'}
              </button>
            </div>

            <div
              style={{
                marginTop: '0.75rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: wakeLockActive ? '#7CDADA' : 'var(--ink-cream-dim)',
              }}
            >
              <ShieldCheck size={13} />
              {wakeLockActive ? 'SCHERM-WAKKERHOUDSTAND ACTIEF' : '4K 16:9 · TOUCH & REMOTE GEREED'}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
