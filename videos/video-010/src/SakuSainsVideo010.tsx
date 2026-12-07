import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { RealMediaStage } from "./components/RealMediaStage";
import { ScientificHUD } from "./components/ScientificHUD";
import { SubtitleBar } from "./components/SubtitleBar";

export const SakuSainsVideo010: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0E131B" }}>
      <WorldCanvas3D />
      <RealMediaStage />
      <ScientificHUD />
      <SubtitleBar />
      <Audio src={staticFile("audio/preview-bed.mp3")} />
    </AbsoluteFill>
  );
};
