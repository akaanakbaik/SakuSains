import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { PALETTE } from "./timeline";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { RealMediaStage } from "./components/RealMediaStage";
import { ScientificHUD } from "./components/ScientificHUD";
import { SubtitleOverlay } from "./components/SubtitleOverlay";

export interface Video006Props {
  audioSrc?: string;
}

export const SakuSainsVideo006: React.FC<Video006Props> = ({ audioSrc }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep }}>
      <WorldCanvas3D />
      <RealMediaStage />
      <ScientificHUD />
      <SubtitleOverlay />
      {audioSrc ? <Audio src={staticFile(audioSrc)} /> : null}
    </AbsoluteFill>
  );
};
