import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

const toBn = (n: number) =>
  String(Math.round(n)).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export const ShillongJourneyScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const outDraw = interpolate(frame, [130, 240], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const returnDraw = interpolate(frame, [330, 430], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const yearCounter = interpolate(frame, [240, 390], [2015, 2024], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const podiumIn = spring({frame: frame - 480, fps, config: theme.spring.snappy});
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: exit, paddingBottom: 150}}>
      {/* Route Visual: Dhaka -> Shillong -> Dhaka */}
      <svg width="1180" height="320" viewBox="0 0 1180 320" style={{marginBottom: 32}}>
        {/* Outgoing Arc */}
        <path
          d="M210 220 Q590 30 970 150"
          fill="none"
          stroke={theme.colors.captionHighlight}
          strokeWidth="8"
          strokeDasharray="900"
          strokeDashoffset={900 * (1 - outDraw)}
          strokeLinecap="round"
        />
        {/* Return Arc */}
        <path
          d="M970 170 Q590 295 210 235"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeDasharray="16 12"
          opacity={returnDraw}
        />
        {/* Dhaka Node */}
        <circle cx="210" cy="226" r="24" fill={theme.colors.accentRed} stroke="#FFFFFF" strokeWidth="5" />
        <text x="155" y="290" fill="#FFFFFF" fontSize="38" fontWeight="700">
          ঢাকা
        </text>
        {/* Shillong Node */}
        <circle cx="970" cy="160" r="24" fill={theme.colors.skyGold} stroke="#FFFFFF" strokeWidth="5" />
        <text x="875" y="110" fill="#FFFFFF" fontSize="38" fontWeight="700">
          শিলং (ভারত)
        </text>
        {/* Year Pill Center */}
        <rect x="495" y="128" width="190" height="72" rx="36" fill={theme.colors.creamCard} stroke={theme.colors.accentRed} strokeWidth="4" />
        <text x="590" y="177" textAnchor="middle" fill={theme.colors.accentRed} fontSize="42" fontWeight="700">
          {toBn(yearCounter)}
        </text>
      </svg>

      {/* Podium Transition Card */}
      <div style={{display: 'flex', gap: 40}}>
        <CreamCard style={{width: 520, textAlign: 'center'}}>
          <div style={{fontSize: 26, color: theme.colors.inkMuted, fontWeight: 600}}>দীর্ঘ অবস্থান</div>
          <div style={{fontSize: 64, color: theme.colors.accentRed, fontWeight: 700, marginTop: 6}}>
            ৯+ বছর
          </div>
          <div style={{fontSize: 26, fontWeight: 600, marginTop: 4}}>২০১৫ নিখোঁজ → আগস্ট ২০২৪ প্রত্যাবর্তন</div>
        </CreamCard>

        {frame > 460 && (
          <CreamCard
            style={{
              width: 620,
              textAlign: 'center',
              backgroundColor: theme.colors.accentRed,
              color: '#FFFFFF',
              borderColor: theme.colors.creamCard,
              transform: `scale(${podiumIn})`,
              opacity: podiumIn,
            }}
          >
            <div style={{fontSize: 26, color: theme.colors.sunGlow, fontWeight: 600}}>বর্তমান পরিচয়</div>
            <div style={{fontSize: 68, fontWeight: 700, marginTop: 8}}>
              স্বরাষ্ট্রমন্ত্রী
            </div>
            <div style={{fontSize: 28, fontWeight: 600, marginTop: 4}}>বাংলাদেশ সরকার</div>
          </CreamCard>
        )}
      </div>
    </AbsoluteFill>
  );
};
