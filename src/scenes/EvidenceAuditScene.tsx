import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

const checks = [
  {title: 'সম্পত্তির দলিল', delay: 320},
  {title: 'নির্ভরযোগ্য নথি', delay: 390},
  {title: 'স্বাধীন তদন্ত', delay: 440},
];

export const EvidenceAuditScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lawIn = spring({frame: frame - 520, fps, config: theme.spring.snappy});
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: exit, paddingBottom: 150}}>
      <div style={{fontSize: 42, fontWeight: 700, color: theme.colors.sunGlow, marginBottom: 28, textAlign: 'center'}}>
        অভিযোগের সত্যতা নির্ধারণে যা প্রয়োজন
      </div>

      {/* Checklist Row */}
      <div style={{display: 'flex', gap: 36, marginBottom: 40}}>
        {checks.map((item, i) => {
          const p = spring({frame: frame - item.delay, fps, config: theme.spring.snappy});
          return (
            <CreamCard
              key={i}
              style={{
                width: 440,
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                padding: '26px 30px',
                transform: `translateY(${(1 - p) * 50}px) scale(${0.88 + 0.12 * p})`,
                opacity: Math.max(0.28, p),
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  backgroundColor: p > 0.5 ? theme.colors.greenStamp : '#D6C7B2',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                  fontWeight: 700,
                }}
              >
                ✓
              </div>
              <div style={{fontSize: 34, fontWeight: 700}}>{item.title}</div>
            </CreamCard>
          );
        })}
      </div>

      {/* Legal Boundaries */}
      {frame > 500 && (
        <CreamCard
          style={{
            width: 1390,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 48,
            transform: `translateY(${(1 - lawIn) * 60}px)`,
            opacity: lawIn,
          }}
        >
          <div style={{flex: 1, fontSize: 32, fontWeight: 700}}>
            <span style={{color: theme.colors.accentRed}}>✕</span> কোনো রাজনৈতিক বক্তব্যই নিজে থেকে অপরাধের প্রমাণ নয়।
          </div>
          <div style={{width: 3, height: 70, backgroundColor: '#E5D5B7'}} />
          <div style={{flex: 1, fontSize: 32, fontWeight: 700}}>
            <span style={{color: theme.colors.accentRed}}>✕</span> ভাঙচুরের অভিযোগ অতিরিক্ত বল প্রয়োগের বৈধতা প্রতিষ্ঠা করে না।
          </div>
        </CreamCard>
      )}
    </AbsoluteFill>
  );
};
