import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SHOTS } from "./timeline";
import { Shot1Hook } from "./scenes/Shot1Hook";
import { Shot2IntroSaku } from "./scenes/Shot2IntroSaku";
import { Shot3Concept } from "./scenes/Shot3Concept";
import { Shot4Topics } from "./scenes/Shot4Topics";
import { Shot5EverydayScience } from "./scenes/Shot5EverydayScience";
import { Shot6TeaserHeart } from "./scenes/Shot6TeaserHeart";
import { Shot7Platforms } from "./scenes/Shot7Platforms";
import { Shot8Closing } from "./scenes/Shot8Closing";
import { SubtitleOverlay } from "./components/SubtitleOverlay";

export const SakuSainsVideo001: React.FC = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile("audio/voiceover.mp3")} />

      <Sequence from={SHOTS[0].start} durationInFrames={SHOTS[0].duration}>
        <Shot1Hook />
      </Sequence>
      <Sequence from={SHOTS[1].start} durationInFrames={SHOTS[1].duration}>
        <Shot2IntroSaku />
      </Sequence>
      <Sequence from={SHOTS[2].start} durationInFrames={SHOTS[2].duration}>
        <Shot3Concept />
      </Sequence>
      <Sequence from={SHOTS[3].start} durationInFrames={SHOTS[3].duration}>
        <Shot4Topics />
      </Sequence>
      <Sequence from={SHOTS[4].start} durationInFrames={SHOTS[4].duration}>
        <Shot5EverydayScience />
      </Sequence>
      <Sequence from={SHOTS[5].start} durationInFrames={SHOTS[5].duration}>
        <Shot6TeaserHeart />
      </Sequence>
      <Sequence from={SHOTS[6].start} durationInFrames={SHOTS[6].duration}>
        <Shot7Platforms />
      </Sequence>
      <Sequence from={SHOTS[7].start} durationInFrames={SHOTS[7].duration}>
        <Shot8Closing />
      </Sequence>

      <SubtitleOverlay />
    </AbsoluteFill>
  );
};
