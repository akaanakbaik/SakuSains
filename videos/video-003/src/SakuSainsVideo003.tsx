import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Shot1ColdOpen } from "./scenes/Shot1ColdOpen";
import { Shot2Curiosity } from "./scenes/Shot2Curiosity";
import { Shot3BodyDiveOverlay } from "./scenes/Shot3BodyDiveOverlay";
import { Shot8Closing } from "./scenes/Shot8Closing";
import { AnatomyStage3D } from "./three/AnatomyStage3D";
import { AnnotationLayer } from "./components/AnnotationLayer";
import { SubtitleOverlay } from "./components/SubtitleOverlay";
import { PALETTE, SHOTS, smootherStep } from "./timeline";

export const SakuSainsVideo003: React.FC = () => {
  const frame = useCurrentFrame();

  const anatomyOpacity =
    frame >= SHOTS.bodyDive.start && frame < SHOTS.closing.start + 35
      ? smootherStep(SHOTS.bodyDive.start, SHOTS.bodyDive.start + 18, frame) *
        (1 - smootherStep(SHOTS.closing.start + 6, SHOTS.closing.start + 32, frame))
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.anatomyBgTop }}>
      <Audio src={staticFile("audio/voiceover.mp3")} volume={1} />

      {frame >= SHOTS.coldOpen.start && frame < SHOTS.coldOpen.end && (
        <Shot1ColdOpen />
      )}

      {frame >= SHOTS.curiosity.start && frame < SHOTS.curiosity.end && (
        <Shot2Curiosity />
      )}

      <AnatomyStage3D opacity={anatomyOpacity} />

      <Shot3BodyDiveOverlay />

      {frame >= SHOTS.bodyDive.start && frame < SHOTS.closing.start && (
        <AnnotationLayer />
      )}

      {frame >= SHOTS.closing.start && <Shot8Closing />}

      <SubtitleOverlay />
    </AbsoluteFill>
  );
};
