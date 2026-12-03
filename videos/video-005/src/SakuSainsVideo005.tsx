import React from "react";
import { AbsoluteFill } from "remotion";
import { PALETTE } from "./timeline";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { RealMediaStage } from "./components/RealMediaStage";
import { StudyCharacterOverlay } from "./components/StudyCharacterOverlay";
import { ScientificHUD } from "./components/ScientificHUD";
import { SubtitleOverlay } from "./components/SubtitleOverlay";

export const SakuSainsVideo005: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDarkDeep }}>
      <WorldCanvas3D />
      <RealMediaStage />
      <StudyCharacterOverlay />
      <ScientificHUD />
      <SubtitleOverlay />
    </AbsoluteFill>
  );
};
