import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { RealMediaStage } from "./components/RealMediaStage";
import { ScientificOverlay2D } from "./components/ScientificOverlay2D";
import { LottieAccent } from "./components/LottieAccent";
import { SubtitleBar } from "./components/SubtitleBar";
import { SCENES } from "./timeline";

export const SakuSainsVideo011: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0C151F" }}>
      <WorldCanvas3D />
      <RealMediaStage />
      <ScientificOverlay2D />
      <LottieAccent startFrame={SCENES.s5bStart} endFrame={SCENES.s6Start} opacity={0.78} />
      <LottieAccent startFrame={SCENES.s7Start} endFrame={SCENES.s7End} opacity={0.62} />
      <SubtitleBar />
      <Audio src={staticFile("audio/final-mix.mp3")} />
    </AbsoluteFill>
  );
};
