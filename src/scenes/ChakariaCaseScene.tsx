import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

export const ChakariaCaseScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pinDrop = spring({frame: frame - 35, fps, config: {damping: 10, stiffness: 200}});
  const cardIn = spring({frame: frame - 75, fps, config: theme.spring.snappy});
  const ripple = (frame * 1.4) % 90;
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 90, opacity: exit, paddingBottom: 150}}>
      {/* Stylized Vector Map Pin for Cox's Bazar / Chakaria */}
      <svg width="460" height="520" viewBox="0 0 460 520">
        <path
          d="M170 50 L240 40 L285 95 L325 140 L315 215 L350 280 L330 350 L365 440 L320 480 L280 390 L245 340 L210 385 L155 340 L120 270 L100 185 L130 120 Z"
          fill={theme.colors.creamCard}
          stroke={theme.colors.accentRed}
          strokeWidth="6"
          opacity="0.92"
        />
        {/* Water ripple around Chakaria */}
        <circle
          cx="322"
          cy="398"
          r={16 + ripple * 0.65}
          fill="none"
          stroke={theme.colors.captionHighlight}
          strokeWidth="5"
          opacity={Math.max(0, 1 - ripple / 90)}
        />
        <circle cx="322" cy="398" r="10" fill={theme.colors.accentRed} />
        {/* Animated Map Pin */}
        <g transform={`translate(322 ${398 - (1 - pinDrop) * 140}) scale(${pinDrop})`}>
          <path d="M0 0 C-20 -24 -26 -42 -26 -54 A26 26 0 1 1 26 -54 C26 -42 20 -24 0 0 Z" fill={theme.colors.accentRed} />
          <circle cx="0" cy="-54" r="10" fill="#FFFFFF" />
        </g>
        <text x="195" y="425" fill="#1C1917" fontSize="28" fontWeight="700">
          চকরিয়া
        </text>
      </svg>

      {/* Details Card */}
      <CreamCard
        style={{
          width: 780,
          transform: `translateX(${(1 - cardIn) * 80}px)`,
          opacity: cardIn,
        }}
      >
        <div style={{fontSize: 28, fontWeight: 700, color: theme.colors.accentRed}}>
          ২০০৭ • কক্সবাজার
        </div>
        <div style={{fontSize: 54, fontWeight: 700, marginTop: 10, lineHeight: 1.2}}>
          চিংড়ির ঘের দখল ও মাছ লুটের অভিযোগ
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 32}}>
          <div
            style={{
              backgroundColor: theme.colors.accentRed,
              color: '#FFFFFF',
              padding: '12px 28px',
              borderRadius: 12,
              fontSize: 38,
              fontWeight: 700,
            }}
          >
            ২টি মামলা
          </div>
          <div style={{fontSize: 28, fontWeight: 600, color: theme.colors.inkMuted}}>
            দায়ের করা হয়েছিল ২০০৭ সালে
          </div>
        </div>
      </CreamCard>
    </AbsoluteFill>
  );
};
