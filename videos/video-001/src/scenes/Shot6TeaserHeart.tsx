import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { BeatingHeartDiagram } from "../components/ScienceVisuals";
import { SakuCharacter } from "../components/SakuCharacter";

export const Shot6TeaserHeart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = cameraCreep(frame, 195, 1, 1.045);
  const titleIn = spring({ frame, fps, config: { damping: 14 } });
  const qIn = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDark, fontFamily: FONT_FAMILY }}>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})` }}
      >
        <BeatingHeartDiagram frame={frame} />
        <SakuCharacter pose="point" expression="curious" scale={1.35} x={280} y={1390} />
      </svg>

      {/* Top Teaser Badge & Question */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 80,
          right: 80,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "10px 26px",
            borderRadius: 12,
            backgroundColor: PALETTE.accentCoral,
            color: "#FFFFFF",
            fontSize: 28,
            fontWeight: 800,
            marginBottom: 24,
            opacity: titleIn,
          }}
        >
          VIDEO BERIKUTNYA
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            color: PALETTE.textOnDark,
            lineHeight: 1.24,
            opacity: qIn,
            transform: `translateY(${interpolate(qIn, [0, 1], [24, 0])}px)`,
          }}
        >
          Kenapa jantung kita bisa berdetak tanpa kita perintah?
        </div>
      </div>
    </AbsoluteFill>
  );
};
