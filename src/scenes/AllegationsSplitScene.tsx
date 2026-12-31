import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CreamCard} from '../components/CreamCard';
import {theme} from '../theme';

export const AllegationsSplitScene: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const leftIn = spring({frame: frame - 10, fps, config: theme.spring.snappy});
  const rightIn = spring({frame: frame - 350, fps, config: theme.spring.snappy});
  const quoteIn = spring({frame: frame - 555, fps, config: {damping: 12, stiffness: 180}});
  const exit = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: exit, paddingBottom: 150}}>
      <div style={{display: 'flex', gap: 44, alignItems: 'stretch', width: 1560}}>
        {/* Left: NCP / Critics */}
        <CreamCard
          style={{
            flex: 1,
            transform: `translateX(${(1 - leftIn) * -80}px)`,
            opacity: leftIn,
          }}
        >
          <div style={{fontSize: 28, fontWeight: 700, color: theme.colors.accentRed, marginBottom: 14}}>
            এনসিপি ও সমালোচকদের অভিযোগ
          </div>
          <div style={{fontSize: 32, fontWeight: 700, marginBottom: 18}}>
            হাসনাত আব্দুল্লাহ
          </div>
          <div style={{fontSize: 26, color: theme.colors.inkMuted, marginBottom: 26, lineHeight: 1.4}}>
            পুলিশের ভূমিকা ও স্বরাষ্ট্রমন্ত্রীর বিরুদ্ধে গুরুতর অভিযোগ তোলেন।
          </div>
          <div style={{borderTop: '2px solid #E5D5B7', paddingTop: 22}}>
            <div style={{fontSize: 32, fontWeight: 700, marginBottom: 8}}>
              নাহিদ ইসলাম (আহ্বায়ক, এনসিপি)
            </div>
            <div style={{fontSize: 26, color: theme.colors.inkMuted, lineHeight: 1.4}}>
              অভিযোগ করেন, পুলিশি হামলার নির্দেশ দিয়েছেন স্বরাষ্ট্রমন্ত্রী নিজেই।
            </div>
          </div>
        </CreamCard>

        {/* Right: Home Minister's Response */}
        <CreamCard
          style={{
            flex: 1,
            borderColor: theme.colors.skyWarm,
            transform: `translateX(${(1 - rightIn) * 80}px)`,
            opacity: rightIn,
          }}
        >
          <div style={{fontSize: 28, fontWeight: 700, color: theme.colors.skyMid, marginBottom: 14}}>
            স্বরাষ্ট্রমন্ত্রীর বক্তব্য
          </div>
          <div style={{fontSize: 30, fontWeight: 600, lineHeight: 1.45, marginBottom: 28}}>
            আইনশৃঙ্খলা রক্ষাকারী বাহিনীর ওপর হামলার বিষয়টিও গুরুত্ব দিয়ে দেখা উচিত।
          </div>

          {frame > 540 && (
            <div
              style={{
                backgroundColor: theme.colors.accentRed,
                color: '#FFFFFF',
                padding: '26px 30px',
                borderRadius: 16,
                transform: `scale(${quoteIn})`,
                opacity: quoteIn,
              }}
            >
              <div style={{fontSize: 22, color: theme.colors.sunGlow, fontWeight: 600}}>
                সমালোচনার জবাবে মন্তব্য
              </div>
              <div style={{fontSize: 38, fontWeight: 700, marginTop: 8, lineHeight: 1.3}}>
                “তাদের এত{' '}
                <span style={{color: theme.colors.captionHighlight, textDecoration: 'underline'}}>
                  স্ট্যাটাস
                </span>{' '}
                হয়নি যে তিনি এসব কথার জবাব দেবেন।”
              </div>
            </div>
          )}
        </CreamCard>
      </div>
    </AbsoluteFill>
  );
};
