import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { SakuCharacter } from "../components/SakuCharacter";

export const Shot8Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = cameraCreep(frame, 90, 1, 1.045);
  const logoIn = spring({ frame, fps, config: { damping: 14 } });
  const tagIn = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgLight, fontFamily: FONT_FAMILY }}>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})` }}
      >
        <circle cx="540" cy="1260" r="300" fill="#E8EEF5" />
        <SakuCharacter pose="welcome" expression="smile" scale={1.45} x={540} y={1280} />
      </svg>

      {/* Official Brand Wordmark & Tagline */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 80,
          right: 80,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 92,
            fontWeight: 900,
            color: PALETTE.accentBlue,
            letterSpacing: "-0.02em",
            opacity: logoIn,
            transform: `scale(${interpolate(logoIn, [0, 1], [0.9, 1])})`,
          }}
        >
          SakuSains
        </div>
        <div
          style={{
            marginTop: 22,
            display: "inline-block",
            padding: "14px 34px",
            borderRadius: 16,
            backgroundColor: PALETTE.accentBlue,
            color: "#FFFFFF",
            fontSize: 38,
            fontWeight: 700,
            opacity: tagIn,
            transform: `translateY(${interpolate(tagIn, [0, 1], [18, 0])}px)`,
          }}
        >
          Kenali Dunia, Pahami Sains!
        </div>
      </div>
    </AbsoluteFill>
  );
};
