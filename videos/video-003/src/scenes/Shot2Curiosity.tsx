import React from "react";
import { useCurrentFrame } from "remotion";
import { SakuCharacter } from "../components/SakuCharacter";
import { SupportingCharacter } from "../components/SupportingCharacter";
import { PALETTE, smootherStep } from "../timeline";

export const Shot2Curiosity: React.FC = () => {
  const frame = useCurrentFrame();
  const localFrame = frame - 215;

  const sakuSlide = smootherStep(0, 24, localFrame);
  const sakuX = 1140 - sakuSlide * 410;

  const divePrep = smootherStep(78, 102, localFrame);
  const camScale = 1 + smootherStep(0, 102, localFrame) * 0.08 + divePrep * 0.14;
  const camOffsetX = -divePrep * 140;
  const camOffsetY = -divePrep * 45;

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <rect width="1080" height="1920" fill={PALETTE.roomWall} />

      <g
        transform={`translate(${540 + camOffsetX}, ${880 + camOffsetY}) scale(${camScale}) translate(-540, -880)`}
      >
        <rect
          x="100"
          y="230"
          width="330"
          height="420"
          rx="12"
          fill={PALETTE.windowSky}
          stroke="#C9C0B1"
          strokeWidth="10"
        />
        <line x1="265" y1="230" x2="265" y2="650" stroke="#C9C0B1" strokeWidth="8" />
        <line x1="100" y1="440" x2="430" y2="440" stroke="#C9C0B1" strokeWidth="8" />

        <rect x="0" y="1140" width="1080" height="780" fill={PALETTE.roomWallShade} />

        <SupportingCharacter
          mood="confused"
          x={350}
          y={940}
          scale={1.18}
          glassRaise={0.08}
        />

        <SakuCharacter
          pose="explain"
          expression="curious"
          x={sakuX}
          y={920}
          scale={1.14}
          flipX
        />

        <rect
          x="0"
          y="1175"
          width="1080"
          height="36"
          fill={PALETTE.tableWood}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
        />
        <rect x="0" y="1211" width="1080" height="710" fill={PALETTE.tableWoodDark} />
      </g>
    </svg>
  );
};
