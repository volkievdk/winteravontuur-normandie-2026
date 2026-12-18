import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Navigation, MapPin, CheckCircle2 } from 'lucide-react';
import { MAP_LOCATIONS, type MapLocation } from '../data/presentationData';

const ACCENT_HEX: Record<MapLocation['accent'], string> = {
  copper: '#C98A3E',
  teal: '#1F7A7A',
  terracotta: '#B85D43',
  volvo: '#B8292F',
};

export const Slide04Map: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('connelles');
  const active = MAP_LOCATIONS.find((l) => l.id === selectedId) ?? MAP_LOCATIONS[1];
  const base = MAP_LOCATIONS.find((l) => l.id === 'connelles')!;

  return (
    <div className="slide slide--light">
      <div className="slide-inner" style={{ paddingTop: '3.8rem', justifyContent: 'space-between' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}
        >
          <div>
            <div className="eyebrow eyebrow--teal">
              <span className="eyebrow-rule" />
              INTERACTIEVE REGIOKAART · KLIK OP EEN BESTEMMING
            </div>
            <h2 className="slide-title slide-title--lg" style={{ marginTop: '0.45rem' }}>
              Alles binnen handbereik
            </h2>
          </div>
          <p
            style={{
              maxWidth: '30rem',
              textAlign: 'right',
              fontSize: '1rem',
              color: 'var(--ink-muted)',
              lineHeight: 1.4,
            }}
          >
            Geen drukke omwegen: vanaf onze thuisbasis aan de Seine ligt elk hoogtepunt op{' '}
            <strong style={{ color: 'var(--ink-dark)' }}>17 tot 50 minuten</strong> rijden.
          </p>
        </motion.div>

        {/* Main Split: Stylized Editorial SVG Map + Active Pin Info Card */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.42fr 1fr',
            gap: '1.8rem',
            marginTop: '1.25rem',
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Left: Stylized SVG Map */}
          <div
            className="surface-card"
            style={{
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(155deg, #FBF8F1 0%, #EFE7D6 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <svg
              viewBox="0 0 760 410"
              style={{ width: '100%', height: '100%', display: 'block' }}
              role="img"
              aria-label="Interactieve routekaart van Hilversum naar Connelles en uitjes in Normandië"
            >
              <defs>
                <radialGradient id="normandyGlow" cx="45%" cy="62%" r="52%">
                  <stop offset="0%" stopColor="#1F7A7A" stopOpacity="0.11" />
                  <stop offset="100%" stopColor="#1F7A7A" stopOpacity="0" />
                </radialGradient>
                <filter id="pinShadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0F1E2E" floodOpacity="0.22" />
                </filter>
              </defs>

              {/* Soft regional glow & subtle topographic rings around Connelles */}
              <rect width="760" height="410" fill="url(#normandyGlow)" />
              <circle cx={base.x} cy={base.y} r="95" fill="none" stroke="rgba(31,122,122,0.16)" strokeDasharray="4 6" />
              <circle cx={base.x} cy={base.y} r="175" fill="none" stroke="rgba(201,138,62,0.16)" strokeDasharray="4 8" />

              {/* Subtle Compass & Region labels */}
              <text
                x="32"
                y="42"
                fill="rgba(30,36,43,0.34)"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
                letterSpacing="2.5"
              >
                NORMANDIË · SEINE-VALLEI
              </text>
              <text
                x="560"
                y="34"
                fill="rgba(30,36,43,0.34)"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
                letterSpacing="2"
              >
                NEDERLAND · START
              </text>

              {/* Meandering Seine River */}
              <path
                d="M 48 92 C 110 112, 132 162, 185 158 C 235 154, 240 218, 294 238 C 332 252, 344 282, 392 268 C 438 254, 464 316, 514 312 C 562 308, 614 345, 705 362"
                fill="none"
                stroke="#1F7A7A"
                strokeOpacity="0.28"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M 48 92 C 110 112, 132 162, 185 158 C 235 154, 240 218, 294 238 C 332 252, 344 282, 392 268 C 438 254, 464 316, 514 312 C 562 308, 614 345, 705 362"
                fill="none"
                stroke="#1F7A7A"
                strokeOpacity="0.65"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <text
                x="558"
                y="346"
                fill="#1F7A7A"
                opacity="0.72"
                fontFamily="Playfair Display, Georgia, serif"
                fontStyle="italic"
                fontSize="15"
              >
                La Seine
              </text>

              {/* Main A29 Roadtrip Curve: Hilversum -> Connelles */}
              <path
                d="M 648 66 C 590 132, 512 168, 356 262"
                fill="none"
                stroke="#B8292F"
                strokeOpacity="0.45"
                strokeWidth="3.2"
                strokeDasharray="8 6"
                strokeLinecap="round"
              />
              <text
                x="498"
                y="138"
                fill="#8E2328"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
                fontWeight="600"
              >
                544 km · A29
              </text>

              {/* Local Trip Spokes from Connelles to outings */}
              {MAP_LOCATIONS.filter((l) => !l.isBase && l.id !== 'hilversum').map((loc) => {
                const isSelected = loc.id === active.id;
                return (
                  <line
                    key={loc.id}
                    x1={base.x}
                    y1={base.y}
                    x2={loc.x}
                    y2={loc.y}
                    stroke={isSelected ? ACCENT_HEX[loc.accent] : 'rgba(30,36,43,0.2)'}
                    strokeWidth={isSelected ? 3.2 : 1.6}
                    strokeDasharray={isSelected ? 'none' : '4 5'}
                  />
                );
              })}

              {/* Animated Miniature Red Volvo V60 gliding to the active pin */}
              <motion.g
                initial={false}
                animate={{ x: active.x, y: active.y - 31 }}
                transition={{ type: 'spring', stiffness: 110, damping: 18 }}
                style={{ pointerEvents: 'none' }}
              >
                <g transform="translate(-19, -11)">
                  <rect x="2" y="6" width="34" height="10" rx="3.5" fill="#B8292F" />
                  <path d="M 8 6 L 13 1 L 27 1 L 32 6 Z" fill="#D23B41" />
                  <path d="M 13.5 2.5 L 18.5 2.5 L 18.5 6 L 10.5 6 Z" fill="#D8E8F2" />
                  <path d="M 20 2.5 L 26 2.5 L 29.5 6 L 20 6 Z" fill="#D8E8F2" />
                  <circle cx="9.5" cy="16" r="3.2" fill="#1E242B" />
                  <circle cx="9.5" cy="16" r="1.4" fill="#D4D9DF" />
                  <circle cx="28.5" cy="16" r="3.2" fill="#1E242B" />
                  <circle cx="28.5" cy="16" r="1.4" fill="#D4D9DF" />
                  <rect x="34.5" y="8" width="2.2" height="3" rx="0.8" fill="#FFE8A3" />
                </g>
              </motion.g>

              {/* Clickable Destination Pins */}
              {MAP_LOCATIONS.map((loc) => {
                const isSelected = loc.id === active.id;
                const color = ACCENT_HEX[loc.accent];
                const labelOffsetY = loc.id === 'val-de-reuil' ? -18 : 27;
                const labelOffsetX = loc.id === 'val-de-reuil' ? -52 : loc.id === 'hilversum' ? -26 : 0;

                return (
                  <g
                    key={loc.id}
                    transform={`translate(${loc.x}, ${loc.y})`}
                    onClick={() => setSelectedId(loc.id)}
                    style={{ cursor: 'pointer' }}
                    role="button"
                    tabIndex={0}
                    aria-label={`${loc.name}: ${loc.driveTime}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(loc.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle r="21" fill={color} fillOpacity="0.2">
                        <animate attributeName="r" values="14;23;14" dur="2.1s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.32;0.08;0.32" dur="2.1s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle
                      r={loc.isBase ? 13 : isSelected ? 11.5 : 9}
                      fill={isSelected ? color : '#FFFDF8'}
                      stroke={color}
                      strokeWidth={isSelected ? 3.5 : 3}
                      filter="url(#pinShadow)"
                    />
                    <circle
                      r={loc.isBase ? 4.5 : 3.5}
                      fill={isSelected ? '#FFFDF8' : color}
                    />
                    <g transform={`translate(${labelOffsetX}, ${labelOffsetY})`}>
                      <rect
                        x="-58"
                        y="-12"
                        width="116"
                        height="22"
                        rx="6"
                        fill={isSelected ? '#0F1E2E' : 'rgba(255, 253, 248, 0.92)'}
                        stroke={isSelected ? color : 'rgba(30,36,43,0.14)'}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="3"
                        textAnchor="middle"
                        fill={isSelected ? '#FAF7F2' : '#1E242B'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontSize="11.5"
                        fontWeight="700"
                      >
                        {loc.name}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* Quick Tap Selector Strip for S23 Ultra & TV Remote */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.7rem 0.95rem',
                background: 'rgba(255, 253, 248, 0.85)',
                borderTop: '1px solid var(--line-light)',
                flexWrap: 'wrap',
              }}
            >
              {MAP_LOCATIONS.map((loc) => {
                const isSelected = loc.id === active.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedId(loc.id)}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: '999px',
                      border: `1px solid ${isSelected ? ACCENT_HEX[loc.accent] : 'var(--line-light)'}`,
                      background: isSelected ? ACCENT_HEX[loc.accent] : 'var(--bg-light-elevated)',
                      color: isSelected ? '#FFFDF9' : 'var(--ink-dark)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {loc.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Location Detail Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="surface-card--warm"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              style={{
                padding: '1.7rem 1.85rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                  <span
                    className="mono-badge"
                    style={{
                      background: ACCENT_HEX[active.accent],
                      color: '#FFFDF9',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <Clock size={13} />
                    {active.driveTime}
                  </span>
                  {active.distance && (
                    <span className="mono-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Navigation size={12} />
                      {active.distance}
                    </span>
                  )}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.1rem',
                    fontWeight: 700,
                    color: 'var(--ink-dark)',
                    marginTop: '1rem',
                    lineHeight: 1.1,
                  }}
                >
                  {active.name}
                </h3>
                <div
                  style={{
                    fontSize: '0.96rem',
                    fontWeight: 600,
                    color: ACCENT_HEX[active.accent],
                    marginTop: '0.3rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.38rem',
                  }}
                >
                  <MapPin size={15} />
                  {active.subtitle}
                </div>

                <p
                  style={{
                    fontSize: '1.08rem',
                    lineHeight: 1.5,
                    color: 'var(--ink-dark)',
                    marginTop: '1.05rem',
                  }}
                >
                  {active.highlight}
                </p>

                <div
                  style={{
                    marginTop: '1.25rem',
                    paddingTop: '1.05rem',
                    borderTop: '1px solid var(--line-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.68rem',
                  }}
                >
                  {active.details.map((d) => (
                    <div
                      key={d}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.55rem',
                        fontSize: '0.98rem',
                        color: 'var(--ink-muted)',
                        lineHeight: 1.38,
                      }}
                    >
                      <CheckCircle2
                        size={17}
                        color={ACCENT_HEX[active.accent]}
                        style={{ flexShrink: 0, marginTop: '0.16rem' }}
                      />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  marginTop: '1rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  color: 'var(--ink-subtle)',
                  letterSpacing: '0.06em',
                }}
              >
                TIP: TIK OP EEN PIN OP DE KAART OF HIERNAST OM DE RODE VOLVO V60 TE LATEN RIJDEN
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
