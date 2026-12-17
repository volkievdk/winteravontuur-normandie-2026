import React from 'react';
import { motion } from 'framer-motion';
import { X, LayoutGrid } from 'lucide-react';
import { SLIDES } from '../data/presentationData';

interface SlideGridModalProps {
  currentIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideGridModal: React.FC<SlideGridModalProps> = ({
  currentIndex,
  onSelectSlide,
  onClose,
}) => {
  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-panel"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.35rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <LayoutGrid size={21} color="var(--copper)" />
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                  fontWeight: 700,
                  lineHeight: 1.1,
                }}
              >
                Slide-overzicht · Winteravontuur Normandië
              </h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: '0.18rem' }}>
                Klik op een slide om direct te springen · Druk op G of Esc om te sluiten
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit overzicht"
            style={{
              width: '2.4rem',
              height: '2.4rem',
              borderRadius: '999px',
              border: '1px solid var(--line-light-strong)',
              background: '#FFFDF8',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--ink-dark)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* 4×3 Thumbnail Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.95rem',
            flex: 1,
          }}
        >
          {SLIDES.map((s, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onSelectSlide(idx);
                  onClose();
                }}
                style={{
                  textAlign: 'left',
                  padding: 0,
                  borderRadius: '0.75rem',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: active ? '2px solid var(--copper)' : '1px solid var(--line-light)',
                  background: '#FFFDF8',
                  boxShadow: active ? '0 0 0 3px rgba(201,138,62,0.22)' : 'var(--shadow-editorial)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ position: 'relative', height: '5.5rem', width: '100%', overflow: 'hidden' }}>
                  <img
                    src={s.thumbnail}
                    alt={s.shortTitle}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(15,30,46,0.22) 0%, rgba(15,30,46,0.72) 100%)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '0.45rem',
                      left: '0.5rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      padding: '0.16rem 0.45rem',
                      borderRadius: '0.3rem',
                      background: active ? 'var(--copper)' : 'rgba(15,30,46,0.76)',
                      color: '#FFFDF9',
                    }}
                  >
                    {String(s.id).padStart(2, '0')} · {s.dayBadge}
                  </span>
                </div>

                <div style={{ padding: '0.58rem 0.72rem' }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      color: 'var(--ink-dark)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {s.shortTitle}
                  </div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      color: 'var(--ink-muted)',
                      marginTop: '0.12rem',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {s.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};
