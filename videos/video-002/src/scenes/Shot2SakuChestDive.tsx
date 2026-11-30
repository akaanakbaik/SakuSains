import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, easeInOutCubic } from "../timeline";
import { SakuCharacter } from "../components/SakuCharacter";
import { HeartAnatomy } from "../components/HeartAnatomy";

export const Shot2SakuChestDive: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 15 } });
  // Smooth camera dive into the chest over the final 38 frames
  const diveT = easeInOutCubic(
    interpolate(frame, [80, 118], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const camScale = interpolate(diveT, [0, 1], [1, 2.35]);
  const camX = interpolate(diveT, [0, 1], [0, -320]);
  const camY = interpolate(diveT, [0, 1], [0, -140]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgLight, fontFamily: FONT_FAMILY }}>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
          transformOrigin: "720px 760px",
        }}
      >
        {/* Clean studio stage circle behind silhouette */}
        <circle cx="720" cy="760" r="290" fill="#DDE6F0" />

        {/* Human upper-body semi-transparent anatomical silhouette */}
        <g transform="translate(720, 770)" opacity={enter}>
          {/* Head */}
          <circle cx="0" cy="-240" r="64" fill="#CBD5E1" stroke="#64748B" strokeWidth="4" />
          {/* Torso */}
          <path
            d="M -135 -140 C -135 -170, 135 -170, 135 -140 L 155 210 L -155 210 Z"
            fill="#CBD5E1"
            stroke="#64748B"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Thoracic cavity window */}
          <ellipse cx="4" cy="2" rx="108" ry="124" fill="#172234" stroke="#475569" strokeWidth="4" />
          {/* Live anatomical heart inside chest */}
          <HeartAnatomy
            frame={frame}
            x={4}
            y={4}
            scale={0.44}
            cycleFrames={34}
            showCutaway={false}
            showSANode={true}
            showConduction={false}
          />
        </g>

        {/* Saku pointing curiously toward the chest */}
        <g opacity={1 - diveT * 0.9}>
          <SakuCharacter pose="point" expression="curious" scale={1.24} x={285} y={965} />
        </g>
      </svg>

      {/* Top context pill */}
      <div
        style={{
          position: "absolute",
          top: 190,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: 1 - diveT,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "12px 28px",
            borderRadius: 14,
            backgroundColor: PALETTE.accentBlue,
            color: "#FFFFFF",
            fontSize: 32,
            fontWeight: 800,
          }}
        >
          DI DALAM DADA KITA
        </div>
      </div>
    </AbsoluteFill>
  );
};
