import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

const questions = [
  {num: '০১', text: 'সেদিন পুলিশের পদক্ষেপ কি আইনসম্মত ও পরিস্থিতির সঙ্গে সামঞ্জস্যপূর্ণ ছিল?', delay: 25},
  {num: '০২', text: 'কার নির্দেশে কী সিদ্ধান্ত নেওয়া হয়েছিল?', delay: 215},
  {num: '০৩', text: 'সম্পত্তির প্রকৃত মালিক কে?', delay: 290},
  {num: '০৪', text: 'রাজনৈতিক প্রভাবের কোনো ভূমিকা ছিল কি?', delay: 350},
];

export const FourQuestionsScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: exit, paddingBottom: 150}}>
      <div style={{fontSize: 46, fontWeight: 700, color: '#FFFFFF', marginBottom: 34}}>
        তাহলে প্রশ্ন থেকে যায় —
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 34,
          width: 1480,
        }}
      >
        {questions.map((q, i) => {
          const p = spring({frame: frame - q.delay, fps, config: theme.spring.snappy});
          return (
            <CreamCard
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                padding: '28px 34px',
                transform: `scale(${0.86 + 0.14 * p}) translateY(${(1 - p) * 36}px)`,
                opacity: p,
              }}
            >
              <div
                style={{
                  minWidth: 74,
                  height: 74,
                  borderRadius: 16,
                  backgroundColor: theme.colors.accentRed,
                  color: theme.colors.captionHighlight,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 36,
                  fontWeight: 700,
                }}
              >
                {q.num}
              </div>
              <div style={{fontSize: 32, fontWeight: 700, lineHeight: 1.32}}>{q.text}</div>
            </CreamCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
