import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

export const KakrailClashScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const shakeX = frame > 230 && frame < 340 ? Math.sin(frame * 1.9) * 8 : 0;
  const shakeY = frame > 230 && frame < 340 ? Math.cos(frame * 2.3) * 5 : 0;
  const sirenPulse = (Math.sin(frame / 5) + 1) / 2;
  const injuryCard = spring({frame: frame - 410, fps, config: theme.spring.snappy});
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        opacity: exit,
        paddingBottom: 150,
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Subtle siren strobe glow sweep */}
      {frame > 210 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at ${20 + sirenPulse * 60}% 45%, rgba(220,38,38,0.22), rgba(0,0,0,0) 46%)`,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Stylized Building Facade + Clash Visual */}
      <svg width="980" height="320" viewBox="0 0 980 320" style={{marginBottom: 26}}>
        <rect x="270" y="70" width="440" height="220" rx="10" fill={theme.colors.creamCard} stroke={theme.colors.accentRed} strokeWidth="6" />
        <rect x="250" y="54" width="480" height="26" rx="6" fill={theme.colors.accentRed} />
        {/* Windows with animated fracture lines */}
        {[315, 420, 525, 620].map((x, idx) => (
          <g key={idx}>
            <rect x={x} y="110" width="52" height="58" rx="4" fill="#3A251B" />
            {frame > 240 && idx % 2 === 0 && (
              <path
                d={`M${x + 12} 112 L${x + 28} 138 L${x + 18} 165`}
                stroke={theme.colors.captionHighlight}
                strokeWidth="3"
                fill="none"
              />
            )}
          </g>
        ))}
        <rect x="440" y="206" width="100" height="84" rx="4" fill="#2A120A" />
        <text x="490" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="700">
          ঢাকা • কাকরাইল — জাতীয় পার্টির কেন্দ্রীয় কার্যালয়
        </text>
      </svg>

      {/* Event Cards */}
      <div style={{display: 'flex', gap: 40}}>
        <CreamCard style={{width: 580}}>
          <div style={{fontSize: 26, fontWeight: 700, color: theme.colors.accentRed}}>
            ডিসেম্বর ২০২৬-এর শেষ দিকে
          </div>
          <div style={{fontSize: 38, fontWeight: 700, marginTop: 8}}>
            বিক্ষোভ, ভাঙচুর ও পুলিশের সঙ্গে সংঘর্ষ
          </div>
        </CreamCard>

        {frame > 395 && (
          <CreamCard
            style={{
              width: 640,
              borderColor: theme.colors.accentRedDark,
              transform: `translateX(${(1 - injuryCard) * 70}px)`,
              opacity: injuryCard,
            }}
          >
            <div style={{fontSize: 26, fontWeight: 700, color: theme.colors.accentRed}}>
              আহত
            </div>
            <div style={{fontSize: 38, fontWeight: 700, marginTop: 8}}>
              নাসিরউদ্দিন পাটোয়ারী
            </div>
            <div style={{fontSize: 26, color: theme.colors.inkMuted, fontWeight: 600, marginTop: 4}}>
              নেতা, জাতীয় নাগরিক পার্টি (এনসিপি)
            </div>
          </CreamCard>
        )}
      </div>
    </AbsoluteFill>
  );
};
