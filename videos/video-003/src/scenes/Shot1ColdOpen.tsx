import React from "react";
import { useCurrentFrame } from "remotion";
import { SupportingCharacter } from "../components/SupportingCharacter";
import {
  FONT_FAMILY,
  HICCUP_BEATS,
  PALETTE,
  clamp01,
  hiccupSpasmPulse,
  microRecoilKick,
  smootherStep,
} from "../timeline";

export const Shot1ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();

  const hiccupOne = hiccupSpasmPulse(frame, HICCUP_BEATS.openFirst);
  const hiccupTwo = hiccupSpasmPulse(frame, HICCUP_BEATS.openSecond);
  const hiccupIntensity = Math.max(hiccupOne, hiccupTwo);

  const firstRaise = smootherStep(4, 54, frame);
  const midDip = smootherStep(76, 108, frame);
  const secondRaise = smootherStep(112, 168, frame);
  const endDrop = smootherStep(192, 212, frame);

  const glassRaise = clamp01(
    firstRaise - midDip * 0.48 + secondRaise * 0.5 - endDrop * 0.35
  );

  const waterSplash = Math.max(hiccupOne, hiccupTwo);
  const mood =
    hiccupIntensity > 0.25
      ? "hiccup"
      : frame > 86 && frame < 118
        ? "confused"
        : "drinking";

  const recoilY =
    microRecoilKick(frame, HICCUP_BEATS.openFirst) * 18 +
    microRecoilKick(frame, HICCUP_BEATS.openSecond) * 20;

  const creepZoom = 1.48 + smootherStep(0, 215, frame) * 0.08;
  const popOne = clamp01(1 - Math.abs(frame - (HICCUP_BEATS.openFirst + 3)) / 14);
  const popTwo = clamp01(1 - Math.abs(frame - (HICCUP_BEATS.openSecond + 3)) / 14);

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <rect width="1080" height="1920" fill={PALETTE.roomWall} />

      <g
        transform={`translate(540, 820) scale(${creepZoom}) translate(-540, ${-820 + recoilY})`}
      >
        <rect
          x="120"
          y="220"
          width="360"
          height="460"
          rx="12"
          fill={PALETTE.windowSky}
          stroke="#C9C0B1"
          strokeWidth="12"
        />
        <line x1="300" y1="220" x2="300" y2="680" stroke="#C9C0B1" strokeWidth="10" />
        <line x1="120" y1="450" x2="480" y2="450" stroke="#C9C0B1" strokeWidth="10" />
        <polygon
          points="120,680 480,680 760,1180 280,1180"
          fill="#FFFFFF"
          opacity="0.22"
        />

        <rect x="0" y="1090" width="1080" height="830" fill={PALETTE.roomWallShade} />

        <SupportingCharacter
          mood={mood}
          x={520}
          y={960}
          scale={1.48}
          hiccupIntensity={hiccupIntensity}
          glassRaise={glassRaise}
          waterSplash={waterSplash}
        />

        <rect
          x="0"
          y="1125"
          width="1080"
          height="42"
          fill={PALETTE.tableWood}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.5"
        />
        <rect x="0" y="1167" width="1080" height="760" fill={PALETTE.tableWoodDark} />
      </g>

      {popOne > 0.08 && frame >= HICCUP_BEATS.openFirst - 1 && (
        <g
          transform={`translate(760, 490) rotate(-6) scale(${0.8 + popOne * 0.28})`}
          opacity={popOne}
        >
          <rect
            x="-96"
            y="-40"
            width="192"
            height="80"
            rx="18"
            fill={PALETTE.acousticWave}
            stroke={PALETTE.sakuOutline}
            strokeWidth="4"
          />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill={PALETTE.sakuOutline}
            fontFamily={FONT_FAMILY}
            fontSize="44"
            fontWeight="900"
          >
            HIK!
          </text>
        </g>
      )}

      {popTwo > 0.08 && frame >= HICCUP_BEATS.openSecond - 1 && (
        <g
          transform={`translate(775, 455) rotate(5) scale(${0.8 + popTwo * 0.28})`}
          opacity={popTwo}
        >
          <rect
            x="-96"
            y="-40"
            width="192"
            height="80"
            rx="18"
            fill={PALETTE.brandCoral}
            stroke={PALETTE.sakuOutline}
            strokeWidth="4"
          />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_FAMILY}
            fontSize="44"
            fontWeight="900"
          >
            HIK!
          </text>
        </g>
      )}
    </svg>
  );
};
