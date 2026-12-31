import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

const toBn = (n: number) =>
  String(Math.round(n)).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export const TimeRewindScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const year = interpolate(frame, [20, 145], [2026, 2007], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stampIn = spring({frame: frame - 185, fps, config: {damping: 11, stiffness: 200}});
  const dossierIn = spring({frame: frame - 310, fps, config: theme.spring.snappy});
  const lensX = interpolate(Math.sin(frame / 18), [-1, 1], [-80, 120]);
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: exit, paddingBottom: 150}}>
      {/* Giant Rewind Year */}
      <div style={{textAlign: 'center', marginBottom: 40}}>
        <div style={{fontSize: 34, fontWeight: 600, color: theme.colors.sunGlow, marginBottom: 10}}>
          প্রায় দুই দশক আগের বাংলাদেশ
        </div>
        <div
          style={{
            fontSize: 184,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1,
            textShadow: '0 12px 38px rgba(0,0,0,0.55)',
          }}
        >
          {toBn(year)}
        </div>
        {/* Horizontal Timeline Track */}
        <div style={{width: 980, height: 10, backgroundColor: 'rgba(255,248,235,0.25)', borderRadius: 99, margin: '24px auto 0', overflow: 'hidden'}}>
          <div
            style={{
              height: '100%',
              width: `${interpolate(frame, [20, 145], [100, 12], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}%`,
              backgroundColor: theme.colors.captionHighlight,
              borderRadius: 99,
            }}
          />
        </div>
      </div>

      {/* 1/11 and Anti-Corruption Dossier Row */}
      <div style={{display: 'flex', gap: 44, alignItems: 'center'}}>
        {frame > 170 && (
          <CreamCard
            style={{
              width: 480,
              textAlign: 'center',
              transform: `scale(${stampIn}) rotate(-2.5deg)`,
              opacity: stampIn,
            }}
          >
            <div style={{fontSize: 82, fontWeight: 700, color: theme.colors.accentRed, lineHeight: 1.05}}>
              ১/১১
            </div>
            <div style={{fontSize: 30, fontWeight: 700, marginTop: 10}}>
              সেনা সমর্থিত তত্ত্বাবধায়ক সরকার
            </div>
          </CreamCard>
        )}

        {frame > 290 && (
          <CreamCard
            style={{
              width: 560,
              position: 'relative',
              overflow: 'hidden',
              transform: `translateX(${(1 - dossierIn) * 80}px)`,
              opacity: dossierIn,
            }}
          >
            <div style={{fontSize: 36, fontWeight: 700, color: theme.colors.ink, marginBottom: 14}}>
              দুর্নীতিবিরোধী অভিযান
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
              {[0.92, 0.78, 0.86].map((w, i) => (
                <div
                  key={i}
                  style={{
                    height: 14,
                    width: `${w * 100}%`,
                    backgroundColor: '#E5D5B7',
                    borderRadius: 6,
                  }}
                />
              ))}
            </div>
            {/* Animated Magnifying Glass */}
            <svg
              width="90"
              height="90"
              viewBox="0 0 90 90"
              style={{
                position: 'absolute',
                top: 28,
                left: 220 + lensX,
              }}
            >
              <circle cx="38" cy="38" r="26" fill="rgba(250,204,21,0.22)" stroke={theme.colors.accentRed} strokeWidth="7" />
              <line x1="58" y1="58" x2="80" y2="80" stroke={theme.colors.ink} strokeWidth="9" strokeLinecap="round" />
            </svg>
          </CreamCard>
        )}
      </div>
    </AbsoluteFill>
  );
};
