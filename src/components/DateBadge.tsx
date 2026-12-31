import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from '../theme';

export const DateBadge: React.FC<{label: string}> = ({label}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: theme.spring.snappy});

  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left: 72,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 28px',
        borderRadius: 999,
        backgroundColor: theme.colors.accentRed,
        border: `2px solid ${theme.colors.creamCard}`,
        boxShadow: '0 10px 28px rgba(0,0,0,0.42)',
        transform: `translateY(${(1 - p) * -28}px) scale(${0.86 + 0.14 * p})`,
        opacity: p,
        zIndex: 40,
      }}
    >
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: theme.colors.captionHighlight,
        }}
      />
      <span
        style={{
          fontFamily: theme.fonts.bengali,
          fontWeight: 700,
          fontSize: 28,
          color: '#FFFFFF',
          letterSpacing: 0.4,
        }}
      >
        {label}
      </span>
    </div>
  );
};
