import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ClipboardCheck, Backpack, RotateCcw, Sparkles } from 'lucide-react';
import { CHECKLIST_ITEMS } from '../data/presentationData';

const CHECKLIST_STORAGE_KEY = 'normandie2026_checklist_v3';

function getDefaultChecked(): Record<string, boolean> {
  const initial: Record<string, boolean> = {};
  for (const item of CHECKLIST_ITEMS) {
    if (item.defaultChecked) initial[item.id] = true;
  }
  return initial;
}

export const Slide11Checklist: React.FC = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return getDefaultChecked();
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

  const resetToDefault = () => setChecked(getDefaultChecked());

  const total = CHECKLIST_ITEMS.length;
  const doneCount = CHECKLIST_ITEMS.filter((i) => checked[i.id]).length;
  const pct = Math.round((doneCount / total) * 100);

  const oudersItems = CHECKLIST_ITEMS.filter((i) => i.group === 'ouders');
  const gezinItems = CHECKLIST_ITEMS.filter((i) => i.group === 'gezin');

  return (
    <div className="slide slide--light">
      <div
        className="slide-inner"
        style={{ paddingTop: '3.65rem', paddingBottom: '2.65rem', justifyContent: 'space-between' }}
      >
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
            <h2 className="slide-title slide-title--xl" style={{ marginTop: '0.38rem' }}>
              Niet vergeten <em>vóór 27 december!</em>
            </h2>
          </motion.div>

          {/* Progress Widget */}
          <div
            className="surface-card--warm"
            style={{
              padding: '0.78rem 1.25rem',
              minWidth: '21rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.42rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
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

              <button
                type="button"
                onClick={resetToDefault}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--ink-subtle)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.28rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                }}
              >
                <RotateCcw size={12} />
                Reset
              </button>
            </div>

            <div
              style={{
                width: '100%',
                height: '0.46rem',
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
            gridTemplateColumns: '1.08fr 1fr',
            gap: '1.65rem',
            marginTop: '1.1rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {[
            {
              title: 'Geregelde & resterende zaken (Ouders)',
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
                  padding: '1.15rem 1.35rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.72rem',
                  minHeight: 0,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    paddingBottom: '0.62rem',
                    borderBottom: '1px solid var(--line-light)',
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: '2.15rem',
                      height: '2.15rem',
                      borderRadius: '0.6rem',
                      background: col.tint,
                      color: col.accent,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ColIcon size={18} />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.34rem',
                      fontWeight: 700,
                      color: 'var(--ink-dark)',
                    }}
                  >
                    {col.title}
                  </h3>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.52rem',
                    flex: 1,
                    justifyContent: 'space-between',
                  }}
                >
                  {col.items.map((item) => {
                    const isDone = !!checked[item.id];
                    const doneAccent = item.defaultChecked ? '#1A7F56' : col.accent;
                    const doneBg = item.defaultChecked ? 'rgba(26, 127, 86, 0.1)' : col.tint;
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
                          padding: col.items.length > 4 ? '0.58rem 0.85rem' : '0.76rem 0.95rem',
                          borderRadius: '0.68rem',
                          border: `1px solid ${isDone ? doneAccent : 'var(--line-light)'}`,
                          background: isDone ? doneBg : 'var(--bg-light)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.75rem',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <span
                          style={{
                            width: '1.4rem',
                            height: '1.4rem',
                            borderRadius: '0.4rem',
                            border: `2px solid ${isDone ? doneAccent : 'rgba(30,36,43,0.28)'}`,
                            background: isDone ? doneAccent : '#FFFDF8',
                            color: '#FFFDF9',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '0.08rem',
                            transition: 'all 0.18s ease',
                          }}
                        >
                          {isDone && <Check size={13} strokeWidth={3} />}
                        </span>

                        <div>
                          <div
                            style={{
                              fontSize: col.items.length > 4 ? '0.94rem' : '1rem',
                              fontWeight: 700,
                              color: isDone ? 'var(--ink-muted)' : 'var(--ink-dark)',
                              textDecoration: isDone ? 'line-through' : 'none',
                              lineHeight: 1.24,
                            }}
                          >
                            {item.title}
                          </div>
                          <div
                            style={{
                              fontSize: col.items.length > 4 ? '0.82rem' : '0.88rem',
                              color: 'var(--ink-muted)',
                              opacity: isDone ? 0.76 : 1,
                              marginTop: '0.14rem',
                              lineHeight: 1.3,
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
