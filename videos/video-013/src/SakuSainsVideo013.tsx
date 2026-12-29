import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { ScientificOverlay2D } from "./components/ScientificOverlay2D";
import { SubtitleBar } from "./components/SubtitleBar";
import { LottieAccent } from "./components/LottieAccent";
import { SCENES, SNAP_CONTACT_FRAME } from "./timeline";

export const SakuSainsVideo013: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#181D24" }}>
      <Audio src={staticFile("audio/final-mix.mp3")} />
      <WorldCanvas3D />
      <LottieAccent startFrame={SCENES.s3Start} endFrame={SCENES.s3Start + 135} opacity={0.55} />
      <LottieAccent startFrame={SNAP_CONTACT_FRAME - 6} endFrame={SNAP_CONTACT_FRAME + 75} opacity={0.78} />
      <ScientificOverlay2D />
      <SubtitleBar />
    </AbsoluteFill>
  );
};
