import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ClipboardCheck, Backpack, RotateCcw, Sparkles } from 'lucide-react';
import { CHECKLIST_ITEMS } from '../data/presentationData';

const CHECKLIST_STORAGE_KEY = 'normandie2026_checklist_v1';

export const Slide11Checklist: React.FC = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore
    }
  }, [checked]);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetAll = () => setChecked({});

  const total = CHECKLIST_ITEMS.length;
  const doneCount = CHECKLIST_ITEMS.filter((i) => checked[i.id]).length;
  const pct = Math.round((doneCount / total) * 100);

  const oudersItems = CHECKLIST_ITEMS.filter((i) => i.group === 'ouders');
  const gezinItems = CHECKLIST_ITEMS.filter((i) => i.group === 'gezin');

  return (
    <div className="slide slide--light">
      <div className="slide-inner" style={{ paddingTop: '3.85rem', justifyContent: 'space-between' }}>
        {/* Header + Live Progress Counter */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '2rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="eyebrow">
              <span className="eyebrow-rule" />
              KLAAR VOOR VERTREK
            </div>
            <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.45rem' }}>
              Niet vergeten <em>vóór 27 december!</em>
            </h2>
          </motion.div>

          {/* Progress Widget */}
          <div
            className="surface-card--warm"
            style={{
              padding: '0.85rem 1.3rem',
              minWidth: '21rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  color: doneCount === total ? 'var(--teal)' : 'var(--ink-dark)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                {doneCount === total && <Sparkles size={15} color="var(--copper)" />}
                {doneCount} / {total} klaar
                {doneCount === total ? ' · Bon voyage!' : ''}
              </span>

              {doneCount > 0 && (
                <button
                  type="button"
                  onClick={resetAll}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--ink-subtle)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                  }}
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              )}
            </div>

            <div
              style={{
                width: '100%',
                height: '0.48rem',
                borderRadius: '999px',
                background: 'rgba(30, 36, 43, 0.1)',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={false}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.35 }}
                style={{
                  height: '100%',
                  borderRadius: '999px',
                  background:
                    doneCount === total
                      ? 'linear-gradient(90deg, #1F7A7A 0%, #2C9696 100%)'
                      : 'linear-gradient(90deg, #C98A3E 0%, #DFAD6B 100%)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Two Interactive Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.8rem',
            marginTop: '1.4rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {[
            {
              title: 'Nu al regelen (Ouders)',
              icon: ClipboardCheck,
              accent: '#C98A3E',
              tint: 'var(--copper-tint)',
              items: oudersItems,
            },
            {
              title: 'Inpakken (Gezin)',
              icon: Backpack,
              accent: '#1F7A7A',
              tint: 'var(--teal-tint)',
              items: gezinItems,
            },
          ].map((col, cIdx) => {
            const ColIcon = col.icon;
            return (
              <motion.div
                key={col.title}
                className="surface-card"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + cIdx * 0.1, duration: 0.5 }}
                style={{
                  padding: '1.45rem 1.55rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.7rem',
                    paddingBottom: '0.8rem',
                    borderBottom: '1px solid var(--line-light)',
                  }}
                >
                  <div
                    style={{
                      width: '2.35rem',
                      height: '2.35rem',
                      borderRadius: '0.65rem',
                      background: col.tint,
                      color: col.accent,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ColIcon size={19} />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.48rem',
                      fontWeight: 700,
                      color: 'var(--ink-dark)',
                    }}
                  >
                    {col.title}
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem', flex: 1, justifyContent: 'space-between' }}>
                  {col.items.map((item) => {
                    const isDone = !!checked[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggle(item.id)}
                        role="checkbox"
                        aria-checked={isDone}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '0.85rem 1rem',
                          borderRadius: '0.75rem',
                          border: `1px solid ${isDone ? col.accent : 'var(--line-light)'}`,
                          background: isDone ? col.tint : 'var(--bg-light)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.85rem',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <span
                          style={{
                            width: '1.55rem',
                            height: '1.55rem',
                            borderRadius: '0.45rem',
                            border: `2px solid ${isDone ? col.accent : 'rgba(30,36,43,0.28)'}`,
                            background: isDone ? col.accent : '#FFFDF8',
                            color: '#FFFDF9',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '0.08rem',
                            transition: 'all 0.18s ease',
                          }}
                        >
                          {isDone && <Check size={14} strokeWidth={3} />}
                        </span>

                        <div>
                          <div
                            style={{
                              fontSize: '1.06rem',
                              fontWeight: 700,
                              color: isDone ? 'var(--ink-muted)' : 'var(--ink-dark)',
                              textDecoration: isDone ? 'line-through' : 'none',
                              lineHeight: 1.28,
                            }}
                          >
                            {item.title}
                          </div>
                          <div
                            style={{
                              fontSize: '0.92rem',
                              color: 'var(--ink-muted)',
                              opacity: isDone ? 0.72 : 1,
                              marginTop: '0.2rem',
                              lineHeight: 1.35,
                            }}
                          >
                            {item.note}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
