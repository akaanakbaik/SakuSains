import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { HeartAnatomy } from "../components/HeartAnatomy";

export const Shot3SANodeReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = cameraCreep(frame, 210, 1, 1.055);
  const labelPop = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgOrgan, fontFamily: FONT_FAMILY }}>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "450px 720px" }}
      >
        {/* Subtle anatomical stage backdrop circle */}
        <circle cx="540" cy="820" r="390" fill="#1F2E46" />

        <HeartAnatomy
          frame={frame}
          x={540}
          y={840}
          scale={1.48}
          cycleFrames={36}
          showCutaway={true}
          showSANode={true}
          showConduction={false}
        />

        {/* Pointer callout to SA Node (upper wall of Right Atrium: 540 - 86*1.48 = 413, 840 - 82*1.48 = 719) */}
        <g opacity={labelPop}>
          <circle cx="413" cy="719" r="36" fill="none" stroke={PALETTE.accentElectric} strokeWidth="4" strokeDasharray="8 6" />
          <polyline
            points="385,692 260,540 160,540"
            fill="none"
            stroke={PALETTE.accentElectric}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="64"
            y="456"
            width="416"
            height="108"
            rx="16"
            fill="#0F172A"
            stroke={PALETTE.accentElectric}
            strokeWidth="3.5"
          />
          <text x="272" y="502" textAnchor="middle" fill={PALETTE.accentElectric} fontSize="29" fontWeight="800" fontFamily={FONT_FAMILY}>
            Nodus Sinoatrial
          </text>
          <text x="272" y="538" textAnchor="middle" fill="#CBD5E1" fontSize="22" fontWeight="600" fontFamily={FONT_FAMILY}>
            (SA Node) - Serambi Kanan
          </text>
        </g>
      </svg>

      {/* Top badge */}
      <div
        style={{
          position: "absolute",
          top: 190,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "12px 28px",
            borderRadius: 14,
            backgroundColor: "rgba(245, 158, 11, 0.18)",
            border: `2px solid ${PALETTE.accentGold}`,
            color: PALETTE.accentElectric,
            fontSize: 30,
            fontWeight: 800,
          }}
        >
          GENERATOR LISTRIK ALAMI
        </div>
      </div>
    </AbsoluteFill>
  );
};
