import React from 'react';
import { Sparkles, Camera, Palette } from 'lucide-react';

export type ImageBadgeVariant = 'ai' | 'real-photo' | 'real-painting';

interface ImageSourceBadgeProps {
  variant: ImageBadgeVariant;
  label?: string;
  compact?: boolean;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  offset?: { bottom?: string; top?: string; right?: string; left?: string };
}

export const ImageSourceBadge: React.FC<ImageSourceBadgeProps> = ({
  variant,
  label,
  compact = false,
  position = 'bottom-right',
  offset,
}) => {
  const posStyle: React.CSSProperties =
    offset ??
    (position === 'bottom-right'
      ? { bottom: '0.65rem', right: '0.65rem' }
      : position === 'bottom-left'
      ? { bottom: '0.65rem', left: '0.65rem' }
      : position === 'top-right'
      ? { top: '0.65rem', right: '0.65rem' }
      : { top: '0.65rem', left: '0.65rem' });

  if (variant === 'ai') {
    return (
      <span
        title="Door AI gegenereerde sfeerimpressie"
        aria-label="Door AI gegenereerde sfeerimpressie"
        style={{
          position: 'absolute',
          ...posStyle,
          zIndex: 12,
          display: 'inline-flex',
          alignItems: 'center',
          gap: compact ? '0.24rem' : '0.34rem',
          padding: compact ? '0.18rem 0.44rem' : '0.26rem 0.62rem',
          borderRadius: '999px',
          background: 'rgba(9, 19, 30, 0.72)',
          border: '1px solid rgba(250, 247, 242, 0.24)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          color: '#FAF7F2',
          fontFamily: 'var(--font-mono)',
          fontSize: compact ? '0.6rem' : '0.68rem',
          fontWeight: 600,
          letterSpacing: '0.07em',
          lineHeight: 1,
          pointerEvents: 'auto',
          cursor: 'help',
          boxShadow: '0 0.2rem 0.7rem rgba(0, 0, 0, 0.28)',
        }}
      >
        <Sparkles size={compact ? 10 : 12} color="#DFAD6B" />
        <span>{label ?? (compact ? 'AI' : 'AI-beeld')}</span>
      </span>
    );
  }

  if (variant === 'real-painting') {
    return (
      <span
        title="Origineel schilderij van Claude Monet (publiek domein · Wikimedia Commons)"
        aria-label="Origineel schilderij van Claude Monet"
        style={{
          position: 'absolute',
          ...posStyle,
          zIndex: 12,
          display: 'inline-flex',
          alignItems: 'center',
          gap: compact ? '0.24rem' : '0.35rem',
          padding: compact ? '0.2rem 0.46rem' : '0.3rem 0.68rem',
          borderRadius: '999px',
          background: 'rgba(15, 30, 46, 0.80)',
          border: '1px solid rgba(223, 173, 107, 0.5)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          color: '#FAF7F2',
          fontFamily: 'var(--font-mono)',
          fontSize: compact ? '0.62rem' : '0.7rem',
          fontWeight: 600,
          letterSpacing: '0.04em',
          lineHeight: 1,
          boxShadow: '0 0.2rem 0.75rem rgba(0, 0, 0, 0.32)',
        }}
      >
        <Palette size={compact ? 10 : 12} color="#DFAD6B" />
        <span>{label ?? 'Echt schilderij'}</span>
      </span>
    );
  }

  return (
    <span
      title="Echte foto (geen AI-generatie)"
      aria-label={label ?? 'Echte foto'}
      style={{
        position: 'absolute',
        ...posStyle,
        zIndex: 12,
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '0.24rem' : '0.35rem',
        padding: compact ? '0.2rem 0.46rem' : '0.3rem 0.68rem',
        borderRadius: '999px',
        background: 'rgba(15, 30, 46, 0.78)',
        border: '1px solid rgba(124, 218, 218, 0.48)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        color: '#FAF7F2',
        fontFamily: 'var(--font-mono)',
        fontSize: compact ? '0.6rem' : '0.7rem',
        fontWeight: 600,
        letterSpacing: '0.04em',
        lineHeight: 1,
        boxShadow: '0 0.2rem 0.75rem rgba(0, 0, 0, 0.3)',
      }}
    >
      <Camera size={compact ? 10 : 12} color="#7CDADA" />
      <span>{label ?? 'Echte foto'}</span>
    </span>
  );
};
