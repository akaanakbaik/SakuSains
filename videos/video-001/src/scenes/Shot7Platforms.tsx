import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { SakuCharacter } from "../components/SakuCharacter";

const PLATFORMS = [
  { name: "YouTube", color: "#DC2626", delay: 6 },
  { name: "TikTok", color: "#111827", delay: 18 },
  { name: "Instagram", color: "#C026D3", delay: 30 },
  { name: "Facebook", color: "#1D4ED8", delay: 42 },
];

export const Shot7Platforms: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = cameraCreep(frame, 105, 1, 1.035);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgLight, fontFamily: FONT_FAMILY }}>
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 80,
          right: 80,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 56, fontWeight: 800, color: PALETTE.textPrimary }}>
          Yuk, Ikuti SakuSains!
        </div>
        <div style={{ marginTop: 14, fontSize: 34, fontWeight: 600, color: PALETTE.textSecondary }}>
          Hadir di semua platform favoritmu
        </div>
      </div>

      {/* 2x2 Platform Cards */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: 90,
          right: 90,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 28,
        }}
      >
        {PLATFORMS.map((p) => {
          const s = spring({ frame: Math.max(0, frame - p.delay), fps, config: { damping: 14 } });
          return (
            <div
              key={p.name}
              style={{
                backgroundColor: p.color,
                borderRadius: 22,
                padding: "36px 24px",
                textAlign: "center",
                color: "#FFFFFF",
                fontSize: 38,
                fontWeight: 800,
                border: `3px solid ${PALETTE.sakuOutline}`,
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px)`,
              }}
            >
              {p.name}
            </div>
          );
        })}
      </div>

      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, pointerEvents: "none" }}
      >
        <SakuCharacter pose="wave" expression="excited" scale={1.38} x={540} y={1380} />
      </svg>
    </AbsoluteFill>
  );
};
