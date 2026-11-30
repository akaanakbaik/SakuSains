import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { SakuCharacter } from "../components/SakuCharacter";
import { HeartAnatomy } from "../components/HeartAnatomy";

export const Shot7Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = cameraCreep(frame, 135, 1, 1.04);
  const logoIn = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgLight, fontFamily: FONT_FAMILY }}>
      {/* Official Brand Wordmark & Tagline at top */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: logoIn,
          transform: `scale(${interpolate(logoIn, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            color: PALETTE.accentBlue,
            letterSpacing: "-0.02em",
          }}
        >
          SakuSains
        </div>
        <div
          style={{
            marginTop: 18,
            display: "inline-block",
            padding: "12px 30px",
            borderRadius: 14,
            backgroundColor: PALETTE.accentBlue,
            color: "#FFFFFF",
            fontSize: 34,
            fontWeight: 700,
          }}
        >
          Kenali Dunia, Pahami Sains!
        </div>
      </div>

      {/* Saku + pulsing anatomical heart positioned cleanly above lower-middle subtitle */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "540px 920px" }}
      >
        <circle cx="540" cy="920" r="320" fill="#DDE6F0" />
        <SakuCharacter pose="welcome" expression="smile" scale={1.22} x={390} y={965} />
        <HeartAnatomy
          frame={frame}
          x={720}
          y={820}
          scale={0.74}
          cycleFrames={34}
          showCutaway={false}
          showSANode={true}
          showConduction={false}
        />
      </svg>
    </AbsoluteFill>
  );
};
