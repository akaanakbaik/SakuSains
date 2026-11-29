import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { SakuCharacter } from "../components/SakuCharacter";

export const Shot5EverydayScience: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = cameraCreep(frame, 165, 1, 1.04);
  const textIn = spring({ frame, fps, config: { damping: 16 } });
  const steamOffset = (frame * 1.4) % 45;
  const h2oPop = spring({ frame: Math.max(0, frame - 35), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgWarm, fontFamily: FONT_FAMILY }}>
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: textIn,
          transform: `translateY(${interpolate(textIn, [0, 1], [24, 0])}px)`,
        }}
      >
        <div style={{ fontSize: 54, fontWeight: 800, color: PALETTE.textPrimary, lineHeight: 1.2 }}>
          Nggak Harus Jago Sains!
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 36,
            fontWeight: 600,
            color: PALETTE.textSecondary,
          }}
        >
          Semua hal di sekitar kita punya penjelasan ilmiah
        </div>
      </div>

      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})` }}
      >
        {/* Everyday table */}
        <rect x="120" y="1060" width="840" height="22" rx="10" fill="#D5C7B8" stroke={PALETTE.sakuOutline} strokeWidth="3.5" />

        {/* Warm cup with steam */}
        <g transform="translate(730, 965)">
          {/* Steam lines */}
          <path
            d={`M -22 ${-40 - steamOffset * 0.4} Q -32 -65 -18 -90`}
            fill="none"
            stroke={PALETTE.accentSky}
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity={1 - steamOffset / 45}
          />
          <path
            d={`M 14 ${-45 - steamOffset * 0.4} Q 26 -70 10 -95`}
            fill="none"
            stroke={PALETTE.accentSky}
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity={1 - steamOffset / 45}
          />
          {/* Cup body */}
          <path
            d="M -48 -15 L 48 -15 L 38 78 Q 0 92 -38 78 Z"
            fill="#FFFFFF"
            stroke={PALETTE.sakuOutline}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M 46 4 C 74 4, 74 52, 42 52"
            fill="none"
            stroke={PALETTE.sakuOutline}
            strokeWidth="4"
          />
        </g>

        {/* Simple H2O molecule callout */}
        <g
          transform={`translate(730, 740) scale(${0.8 + 0.2 * h2oPop})`}
          opacity={h2oPop}
        >
          <rect
            x="-120"
            y="-64"
            width="240"
            height="128"
            rx="20"
            fill="#FFFFFF"
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.5"
          />
          <circle cx="0" cy="-12" r="24" fill={PALETTE.accentCoral} stroke={PALETTE.sakuOutline} strokeWidth="3" />
          <circle cx="-36" cy="14" r="14" fill={PALETTE.accentSky} stroke={PALETTE.sakuOutline} strokeWidth="3" />
          <circle cx="36" cy="14" r="14" fill={PALETTE.accentSky} stroke={PALETTE.sakuOutline} strokeWidth="3" />
          <text x="0" y="50" textAnchor="middle" fontSize="22" fontWeight="800" fill={PALETTE.textPrimary} fontFamily={FONT_FAMILY}>
            Uap Air (H2O)
          </text>
        </g>

        {/* Saku with magnifying glass */}
        <SakuCharacter pose="magnify" expression="curious" scale={1.45} x={350} y={1280} />
      </svg>
    </AbsoluteFill>
  );
};
