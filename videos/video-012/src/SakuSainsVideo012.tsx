import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { RealMediaStage } from "./components/RealMediaStage";
import { ThermalHudOverlay } from "./components/ThermalHudOverlay";
import { AnatomyCallouts } from "./diagrams/AnatomyCallouts";
import { AcousticWaveOverlay } from "./diagrams/AcousticWaveOverlay";
import { KernelComparison } from "./diagrams/KernelComparison";
import { HookAndOutroOverlay } from "./components/HookAndOutroOverlay";
import { LottieAccent } from "./components/LottieAccent";
import { SubtitleBar } from "./components/SubtitleBar";
import { POP_TIMING, SCENES } from "./timeline";

export const SakuSainsVideo012: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#121014" }}>
      <WorldCanvas3D />
      <RealMediaStage />
      <ThermalHudOverlay />
      <AnatomyCallouts />
      <AcousticWaveOverlay />
      <KernelComparison />
      <HookAndOutroOverlay />
      <LottieAccent startFrame={POP_TIMING.popBurst} endFrame={POP_TIMING.popBurst + 115} opacity={0.58} />
      <LottieAccent startFrame={SCENES.s7bStart} endFrame={SCENES.s7bEnd} opacity={0.48} />
      <SubtitleBar />
      <Audio src={staticFile("audio/final-mix.mp3")} />
    </AbsoluteFill>
  );
};
