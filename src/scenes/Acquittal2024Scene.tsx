import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

export const Acquittal2024Scene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const stamp = spring({frame: frame - 190, fps, config: {damping: 10, stiffness: 220}});
  const noteIn = spring({frame: frame - 350, fps, config: theme.spring.snappy});
  const auditIn = spring({frame: frame - 480, fps, config: theme.spring.snappy});
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: exit, paddingBottom: 150}}>
      <div style={{fontSize: 44, fontWeight: 700, color: theme.colors.sunGlow, marginBottom: 28}}>
        ২৬ সেপ্টেম্বর ২০২৪ — মামলার পরবর্তী অধ্যায়
      </div>

      <div style={{display: 'flex', gap: 44, alignItems: 'stretch'}}>
        {/* Acquitted Files Card */}
        <CreamCard style={{width: 680, position: 'relative'}}>
          <div style={{fontSize: 36, fontWeight: 700, marginBottom: 18}}>
            মাছের ঘের সংক্রান্ত ২টি মামলা
          </div>
          <div style={{fontSize: 28, color: theme.colors.inkMuted, lineHeight: 1.45}}>
            আদালত কার্যক্রম বন্ধ করে সালাউদ্দিন আহমেদকে অব্যাহতি দেন।
          </div>
          {frame > 180 && (
            <div
              style={{
                position: 'absolute',
                right: 36,
                bottom: 28,
                padding: '10px 30px',
                border: `6px solid ${theme.colors.greenStamp}`,
                color: theme.colors.greenStamp,
                borderRadius: 12,
                fontSize: 52,
                fontWeight: 700,
                transform: `rotate(-11deg) scale(${stamp})`,
                backgroundColor: 'rgba(255,248,235,0.94)',
              }}
            >
              অব্যাহতি
            </div>
          )}
        </CreamCard>

        {/* Right Side: Claim + Record Evaluation */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 28, width: 680}}>
          {frame > 330 && (
            <CreamCard style={{padding: '24px 32px', transform: `translateY(${(1 - noteIn) * 40}px)`, opacity: noteIn}}>
              <div style={{fontSize: 24, fontWeight: 700, color: theme.colors.accentRed}}>
                আইনজীবীদের দাবি
              </div>
              <div style={{fontSize: 30, fontWeight: 600, marginTop: 6}}>
                মামলাগুলো রাজনৈতিক হয়রানির উদ্দেশ্যে করা হয়েছিল।
              </div>
            </CreamCard>
          )}
          {frame > 460 && (
            <CreamCard
              style={{
                padding: '24px 32px',
                borderColor: theme.colors.tealSoft,
                transform: `translateY(${(1 - auditIn) * 40}px)`,
                opacity: auditIn,
              }}
            >
              <div style={{fontSize: 24, fontWeight: 700, color: theme.colors.tealSoft}}>
                দুর্নীতির মামলার অবস্থা
              </div>
              <div style={{fontSize: 30, fontWeight: 600, marginTop: 6}}>
                সর্বশেষ বিচারিক অবস্থা পূর্ণাঙ্গ আদালতের নথির ভিত্তিতে মূল্যায়ন প্রয়োজন।
              </div>
            </CreamCard>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
