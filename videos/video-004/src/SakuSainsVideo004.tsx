import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { ScientificHUD } from "./components/ScientificHUD";
import { ClosingStudioScene } from "./components/ClosingStudioScene";
import { SeamTransitionOverlay } from "./components/SeamTransitionOverlay";
import { SubtitleOverlay } from "./components/SubtitleOverlay";
import { PALETTE } from "./timeline";

export const SakuSainsVideo004: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.nightDeep }}>
      <Audio src={staticFile("audio/preview-soundbed.mp3")} volume={0.85} />
      <WorldCanvas3D />
      <ScientificHUD />
      <ClosingStudioScene />
      <SeamTransitionOverlay />
      <SubtitleOverlay />
    </AbsoluteFill>
  );
};
