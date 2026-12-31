import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

const toBn = (n: number) =>
  String(Math.round(n)).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export const CourtVerdictScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const card1 = spring({frame: frame - 150, fps, config: theme.spring.snappy});
  const card2 = spring({frame: frame - 460, fps, config: theme.spring.snappy});
  const years1 = interpolate(frame, [260, 320], [0, 7], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const years2 = interpolate(frame, [590, 650], [0, 13], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const gavelSwing = interpolate(Math.sin(frame / 14), [-1, 1], [-18, 8]);
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: exit, paddingBottom: 150}}>
      {/* Header + Animated Gavel */}
      <div style={{display: 'flex', alignItems: 'center', gap: 28, marginBottom: 42}}>
        <svg width="110" height="90" viewBox="0 0 110 90">
          <g transform={`rotate(${gavelSwing} 80 70)`}>
            <rect x="18" y="14" width="46" height="24" rx="6" fill={theme.colors.creamCard} stroke={theme.colors.accentRed} strokeWidth="4" />
            <rect x="38" y="38" width="10" height="44" rx="4" fill={theme.colors.sunGlow} />
          </g>
          <rect x="8" y="76" width="90" height="10" rx="5" fill={theme.colors.accentRed} />
        </svg>
        <div>
          <div style={{fontSize: 54, fontWeight: 700, color: '#FFFFFF'}}>
            সালাউদ্দিন আহমেদ
          </div>
          <div style={{fontSize: 28, fontWeight: 600, color: theme.colors.sunGlow}}>
            সাবেক যোগাযোগ প্রতিমন্ত্রী, বিএনপি — ২০০৮ সালের দুই রায়
          </div>
        </div>
      </div>

      {/* Two Verdict Cards */}
      <div style={{display: 'flex', gap: 48}}>
        <CreamCard
          style={{
            width: 680,
            transform: `translateY(${(1 - card1) * 70}px) scale(${0.9 + 0.1 * card1})`,
            opacity: card1,
          }}
        >
          <div style={{fontSize: 26, fontWeight: 700, color: theme.colors.accentRed}}>
            ১০ ফেব্রুয়ারি ২০০৮
          </div>
          <div style={{fontSize: 34, fontWeight: 700, marginTop: 8}}>
            ১ কোটি টাকা ঘুষ গ্রহণের মামলা
          </div>
          <div style={{display: 'flex', gap: 36, marginTop: 28, alignItems: 'baseline'}}>
            <div>
              <div style={{fontSize: 96, fontWeight: 700, color: theme.colors.accentRed, lineHeight: 1}}>
                {toBn(years1)} বছর
              </div>
              <div style={{fontSize: 26, fontWeight: 600, color: theme.colors.inkMuted}}>সশ্রম কারাদণ্ড</div>
            </div>
            <div style={{borderLeft: '3px solid #E2CEAE', paddingLeft: 30}}>
              <div style={{fontSize: 52, fontWeight: 700, color: theme.colors.ink}}>১ কোটি</div>
              <div style={{fontSize: 24, fontWeight: 600, color: theme.colors.inkMuted}}>টাকা জরিমানা</div>
            </div>
          </div>
        </CreamCard>

        {frame > 440 && (
          <CreamCard
            style={{
              width: 680,
              transform: `translateY(${(1 - card2) * 70}px) scale(${0.9 + 0.1 * card2})`,
              opacity: card2,
            }}
          >
            <div style={{fontSize: 26, fontWeight: 700, color: theme.colors.accentRed}}>
              ৩ জুন ২০০৮
            </div>
            <div style={{fontSize: 34, fontWeight: 700, marginTop: 8}}>
              অবৈধ সম্পদ অর্জন ও তথ্য গোপন
            </div>
            <div style={{marginTop: 28}}>
              <div style={{fontSize: 96, fontWeight: 700, color: theme.colors.accentRed, lineHeight: 1}}>
                {toBn(years2)} বছর
              </div>
              <div style={{fontSize: 26, fontWeight: 600, color: theme.colors.inkMuted}}>
                পৃথক দুই ধারায় মোট কারাদণ্ড
              </div>
            </div>
          </CreamCard>
        )}
      </div>
    </AbsoluteFill>
  );
};
