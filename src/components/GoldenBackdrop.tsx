import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {theme} from '../theme';

export const GoldenBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const sunY = interpolate(Math.sin(frame / 180), [-1, 1], [34, 40]);
  const farShift = -((frame * 0.18) % 400);
  const midShift = -((frame * 0.42) % 400);
  const glowPulse = interpolate(Math.sin(frame / 65), [-1, 1], [0.58, 0.78]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${theme.colors.skyDeep} 0%, ${theme.colors.skyMid} 42%, ${theme.colors.skyWarm} 78%, ${theme.colors.skyGold} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Horizon sun glow */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: `${sunY}%`,
          width: 1180,
          height: 1180,
          transform: 'translate(-50%, -25%)',
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(253,230,138,${glowPulse}) 0%, rgba(245,158,11,0.32) 32%, rgba(124,45,18,0) 70%)`,
        }}
      />

      {/* Subtle architectural grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,248,235,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,248,235,0.035) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          opacity: 0.7,
        }}
      />

      {/* Layer 2: Far parallax skyline silhouette */}
      <svg
        width="2400"
        height="340"
        viewBox="0 0 2400 340"
        style={{position: 'absolute', bottom: 90, left: farShift, opacity: 0.32}}
      >
        <path
          d="M0 340 L0 210 L80 210 L80 155 L140 155 L140 210 L240 210 L240 120 L310 120 L310 210 L400 210 L400 170 L500 170 L500 110 L580 110 L580 190 L690 190 L690 140 L760 140 L760 210 L860 210 L860 165 L970 165 L970 95 L1080 95 L1080 210 L1200 210 L1200 150 L1320 150 L1320 210 L1440 210 L1440 125 L1540 125 L1540 210 L1660 210 L1660 165 L1780 165 L1780 105 L1880 105 L1880 210 L2020 210 L2020 145 L2120 145 L2120 210 L2260 210 L2260 175 L2400 175 L2400 340 Z"
          fill="#2A120A"
        />
      </svg>

      {/* Layer 3: Midground silhouette */}
      <svg
        width="2400"
        height="220"
        viewBox="0 0 2400 220"
        style={{position: 'absolute', bottom: 0, left: midShift, opacity: 0.62}}
      >
        <path
          d="M0 220 L0 130 L120 130 L120 90 L220 90 L220 140 L360 140 L360 80 L480 80 L480 135 L620 135 L620 98 L780 98 L780 140 L940 140 L940 72 L1100 72 L1100 130 L1280 130 L1280 92 L1440 92 L1440 138 L1620 138 L1620 82 L1780 82 L1780 132 L1980 132 L1980 94 L2140 94 L2140 136 L2400 136 L2400 220 Z"
          fill="#1C0C06"
        />
      </svg>

      {/* Floating warm dust motes */}
      {Array.from({length: 18}).map((_, i) => {
        const x = random(`dust-x-${i}`) * 1920;
        const baseY = random(`dust-y-${i}`) * 1080;
        const speed = 0.25 + random(`dust-s-${i}`) * 0.5;
        const y = ((baseY - frame * speed) % 1080 + 1080) % 1080;
        const size = 3 + random(`dust-r-${i}`) * 5;
        const op = 0.16 + random(`dust-o-${i}`) * 0.28;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              backgroundColor: theme.colors.sunGlow,
              opacity: op,
            }}
          />
        );
      })}

      {/* Warm cinematic vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 48%, rgba(20,8,4,0.68) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
