import React, {useMemo} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import wordData from '../word_timestamps.json';
import {theme} from '../theme';

type WordItem = {word: string; start: number; end: number};

const GROUP_SIZE = 4;

export const CaptionBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const chunks = useMemo(() => {
    const words = wordData.words as WordItem[];
    const list: WordItem[][] = [];
    for (let i = 0; i < words.length; i += GROUP_SIZE) {
      list.push(words.slice(i, i + GROUP_SIZE));
    }
    return list;
  }, []);

  const activeChunk = chunks.find(
    (c) => t >= c[0].start - 0.1 && t <= c[c.length - 1].end + 0.25
  );

  if (!activeChunk) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 120,
        right: 120,
        bottom: 62,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0 18px',
          padding: '14px 34px',
          borderRadius: 16,
          backgroundColor: 'rgba(20, 10, 6, 0.72)',
          border: '1.5px solid rgba(255,248,235,0.22)',
          boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
        }}
      >
        {activeChunk.map((w, idx) => {
          const isActive = t >= w.start - 0.04 && t <= w.end + 0.08;
          return (
            <span
              key={`${w.start}-${idx}`}
              style={{
                fontFamily: theme.fonts.bengali,
                fontWeight: 700,
                fontSize: 44,
                lineHeight: 1.25,
                color: isActive ? theme.colors.captionHighlight : theme.colors.captionText,
                textShadow: `0 3px 12px rgba(0,0,0,0.85), 0 0 2px ${theme.colors.captionStroke}`,
                transform: isActive ? 'scale(1.06)' : 'scale(1)',
                display: 'inline-block',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
