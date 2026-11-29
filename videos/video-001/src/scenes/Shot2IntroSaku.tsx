import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { SakuCharacter } from "../components/SakuCharacter";

export const Shot2IntroSaku: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const textIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16 } });
  const zoom = cameraCreep(frame, 150, 1, 1.04);
  const sakuY = interpolate(enter, [0, 1], [1360, 1210]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgLight, fontFamily: FONT_FAMILY }}>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})` }}
      >
        {/* Subtle solid backdrop circle behind Saku */}
        <circle cx="540" cy="1160" r="320" fill="#E8EEF5" />
        <SakuCharacter pose="wave" expression="excited" scale={1.55} x={540} y={sakuY} />
      </svg>

      {/* Intro title */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: textIn,
          transform: `translateY(${interpolate(textIn, [0, 1], [28, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            color: PALETTE.textPrimary,
            marginBottom: 18,
          }}
        >
          Halo! Aku Saku
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            color: PALETTE.textSecondary,
            lineHeight: 1.35,
          }}
        >
          Teman belajar sains kamu di{" "}
          <span style={{ color: PALETTE.accentBlue, fontWeight: 800 }}>SakuSains</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
