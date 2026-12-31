import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, staticFile, useVideoConfig, continueRender, delayRender} from 'remotion';
import {useEffect, useState} from 'react';
import beats from './beats.json';
import {theme} from './theme';
import {GoldenBackdrop} from './components/GoldenBackdrop';
import {DateBadge} from './components/DateBadge';
import {CaptionBar} from './components/CaptionBar';
import {HookStatusScene} from './scenes/HookStatusScene';
import {TimeRewindScene} from './scenes/TimeRewindScene';
import {CourtVerdictScene} from './scenes/CourtVerdictScene';
import {ChakariaCaseScene} from './scenes/ChakariaCaseScene';
import {Acquittal2024Scene} from './scenes/Acquittal2024Scene';
import {ShillongJourneyScene} from './scenes/ShillongJourneyScene';
import {KakrailClashScene} from './scenes/KakrailClashScene';
import {AllegationsSplitScene} from './scenes/AllegationsSplitScene';
import {EvidenceAuditScene} from './scenes/EvidenceAuditScene';
import {FourQuestionsScene} from './scenes/FourQuestionsScene';
import {DemocracyFinaleScene} from './scenes/DemocracyFinaleScene';

const registry: Record<string, React.FC<{durationInFrames: number}>> = {
  HookStatusScene,
  TimeRewindScene,
  CourtVerdictScene,
  ChakariaCaseScene,
  Acquittal2024Scene,
  ShillongJourneyScene,
  KakrailClashScene,
  AllegationsSplitScene,
  EvidenceAuditScene,
  FourQuestionsScene,
  DemocracyFinaleScene,
};

const MainDocumentary: React.FC = () => {
  const {fps} = useVideoConfig();
  const [fontHandle] = useState(() => delayRender('load-bengali-font'));

  useEffect(() => {
    Promise.all([
      document.fonts.load('700 64px "Hind Siliguri"', 'বাংলা'),
      document.fonts.load('400 32px "Hind Siliguri"', 'স্ট্যাটাস'),
    ])
      .catch(() => {})
      .finally(() => continueRender(fontHandle));
  }, [fontHandle]);

  return (
    <AbsoluteFill style={{backgroundColor: theme.colors.skyDeep, fontFamily: theme.fonts.bengali}}>
      <GoldenBackdrop />
      <Audio src={staticFile('voiceover.wav')} />

      {beats.map((b) => {
        const from = Math.round(b.start * fps);
        const to = Math.round(b.end * fps);
        const durationInFrames = Math.max(1, to - from);
        const Visual = registry[b.visual];
        return (
          <Sequence key={b.id} from={from} durationInFrames={durationInFrames}>
            <Visual durationInFrames={durationInFrames} />
            <DateBadge label={b.dateBadge} />
          </Sequence>
        );
      })}

      <CaptionBar />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  const durationInFrames = Math.ceil(theme.durationSeconds * theme.fps);
  return (
    <Composition
      id="YouTube"
      component={MainDocumentary}
      durationInFrames={durationInFrames}
      fps={theme.fps}
      width={theme.width}
      height={theme.height}
    />
  );
};
