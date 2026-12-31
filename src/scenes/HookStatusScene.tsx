import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

export const HookStatusScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const slam = spring({frame: frame - 34, fps, config: {damping: 10, stiffness: 190}});
  const cardIn = spring({frame: frame - 190, fps, config: theme.spring.snappy});
  const scaleSwing = Math.sin(frame / 22) * 8 * interpolate(frame, [200, 260], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shock = interpolate(frame, [38, 72], [0.2, 2.4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shockOp = interpolate(frame, [38, 72], [0.75, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: exit, paddingBottom: 150}}>
      {/* Shockwave ring when "স্ট্যাটাস" is spoken at ~1.38s */}
      <div
        style={{
          position: 'absolute',
          width: 420,
          height: 420,
          borderRadius: '50%',
          border: `6px solid ${theme.colors.captionHighlight}`,
          transform: `scale(${shock})`,
          opacity: shockOp,
        }}
      />

      {/* Giant word "স্ট্যাটাস" */}
      <div
        style={{
          textAlign: 'center',
          transform: `translateY(${cardIn * -120}px) scale(${0.7 + 0.3 * Math.max(0, slam)})`,
          opacity: interpolate(frame, [0, 16], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <div
          style={{
            fontSize: 38,
            fontWeight: 600,
            color: theme.colors.sunGlow,
            marginBottom: 8,
            letterSpacing: 1,
          }}
        >
          একটি শব্দ
        </div>
        <div
          style={{
            fontSize: 168,
            fontWeight: 700,
            color: '#FFFFFF',
            textShadow: `0 10px 40px rgba(0,0,0,0.6), 0 0 0 ${theme.colors.accentRed}`,
            lineHeight: 1.05,
            borderBottom: frame >= 38 ? `10px solid ${theme.colors.accentRed}` : 'none',
            paddingBottom: 8,
          }}
        >
          “স্ট্যাটাস”
        </div>
      </div>

      {/* Tilted Hook Card entering at ~7.87s (frame ~236) */}
      {frame > 180 && (
        <CreamCard
          style={{
            position: 'absolute',
            bottom: 210,
            maxWidth: 1180,
            display: 'flex',
            alignItems: 'center',
            gap: 44,
            transform: `translateY(${(1 - cardIn) * 120}px) rotate(-1.5deg)`,
            opacity: cardIn,
          }}
        >
          <svg width="160" height="120" viewBox="0 0 160 120">
            <rect x="74" y="20" width="12" height="86" rx="4" fill={theme.colors.ink} />
            <rect x="44" y="102" width="72" height="10" rx="5" fill={theme.colors.accentRed} />
            <g transform={`rotate(${scaleSwing} 80 30)`}>
              <line x1="20" y1="30" x2="140" y2="30" stroke={theme.colors.ink} strokeWidth="7" strokeLinecap="round" />
              <circle cx="80" cy="30" r="8" fill={theme.colors.accentRed} />
              <path d="M22 30 L8 68 L36 68 Z" fill={theme.colors.skyWarm} opacity="0.88" />
              <path d="M138 30 L124 68 L152 68 Z" fill={theme.colors.accentRed} opacity="0.88" />
            </g>
          </svg>
          <div style={{fontSize: 42, fontWeight: 700, lineHeight: 1.3}}>
            একজন নাগরিকের প্রশ্নের জবাব পাওয়ার অধিকার কি তার{' '}
            <span style={{color: theme.colors.accentRed}}>সামাজিক বা রাজনৈতিক মর্যাদার</span> ওপর নির্ভর করে?
          </div>
        </CreamCard>
      )}
    </AbsoluteFill>
  );
};
