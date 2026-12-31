import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

const pillars = [
  {label: 'সত্য', delay: 300},
  {label: 'প্রমাণ', delay: 345},
  {label: 'আইন', delay: 390},
];

export const DemocracyFinaleScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerIn = spring({frame: frame - 10, fps, config: theme.spring.smooth});
  const closingIn = spring({frame: frame - 460, fps, config: theme.spring.smooth});
  const fadeOut = interpolate(frame, [durationInFrames - 45, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: fadeOut, paddingBottom: 150}}>
      <div
        style={{
          fontSize: 52,
          fontWeight: 700,
          color: '#FFFFFF',
          textAlign: 'center',
          maxWidth: 1380,
          lineHeight: 1.3,
          marginBottom: 44,
          opacity: headerIn,
          transform: `translateY(${(1 - headerIn) * 30}px)`,
        }}
      >
        গণতন্ত্রে জবাবদিহি কোনো ব্যক্তির <span style={{color: theme.colors.captionHighlight}}>স্ট্যাটাসের</span> ওপর নির্ভর করে না
      </div>

      {/* Three Rising Pillars: সত্য, প্রমাণ, আইন */}
      <div style={{display: 'flex', gap: 56, alignItems: 'flex-end', height: 220, marginBottom: 42}}>
        {pillars.map((item, i) => {
          const p = spring({frame: frame - item.delay, fps, config: theme.spring.snappy});
          return (
            <div
              key={i}
              style={{
                width: 280,
                height: 110 + p * 85,
                backgroundColor: theme.colors.creamCard,
                border: `4px solid ${theme.colors.accentRed}`,
                borderBottomWidth: 12,
                borderRadius: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 54,
                fontWeight: 700,
                color: theme.colors.accentRed,
                boxShadow: '0 22px 50px rgba(0,0,0,0.42)',
                opacity: p,
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>

      {/* Closing Statement Banner */}
      {frame > 440 && (
        <CreamCard
          style={{
            width: 1360,
            textAlign: 'center',
            backgroundColor: theme.colors.accentRed,
            color: '#FFFFFF',
            borderColor: theme.colors.creamCard,
            transform: `scale(${0.92 + 0.08 * closingIn})`,
            opacity: closingIn,
          }}
        >
          <div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.35}}>
            রাষ্ট্রের ভবিষ্যৎ নির্ধারিত হয় ক্ষমতায় আসার পর তারা জনগণের কাছে{' '}
            <span style={{color: theme.colors.captionHighlight}}>কতটা জবাবদিহি</span> করেন তা দিয়ে।
          </div>
        </CreamCard>
      )}
    </AbsoluteFill>
  );
};
