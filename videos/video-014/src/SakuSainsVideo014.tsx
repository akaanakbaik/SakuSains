import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { RealMediaStage } from "./components/RealMediaStage";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { LottieAccent } from "./components/LottieAccent";
import { ScientificOverlay2D } from "./components/ScientificOverlay2D";
import { SubtitleBar } from "./components/SubtitleBar";
import { SCENES } from "./timeline";

export const SakuSainsVideo014: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#161B20" }}>
      <Audio src={staticFile("audio/final-mix.mp3")} />
      <RealMediaStage />
      <WorldCanvas3D />
      <LottieAccent startFrame={SCENES.s3Start - 12} endFrame={SCENES.s3Start + 78} opacity={0.55} />
      <LottieAccent startFrame={SCENES.s5Start - 10} endFrame={SCENES.s5Start + 72} opacity={0.48} />
      <ScientificOverlay2D />
      <SubtitleBar />
    </AbsoluteFill>
  );
};
