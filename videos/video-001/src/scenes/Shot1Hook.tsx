import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { BlueSkyDiagram, MuscleArmDiagram } from "../components/ScienceVisuals";
import { SolarOrbit3D } from "../components/SolarOrbit3D";

export const Shot1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3 beats aligned to audio: 0-105 (Body moves), 105-148 (Blue sky), 148-219 (Planet orbits Sun)
  const beat = frame < 105 ? 1 : frame < 148 ? 2 : 3;
  const beatFrame = beat === 1 ? frame : beat === 2 ? frame - 105 : frame - 148;
  const beatDur = beat === 1 ? 105 : beat === 2 ? 43 : 71;

  const pop = spring({ frame: beatFrame, fps, config: { damping: 14, stiffness: 160 } });
  const zoom = cameraCreep(beatFrame, beatDur, 1, 1.05);

  const label =
    beat === 1
      ? "Kenapa tubuh bisa bergerak?"
      : beat === 2
        ? "Kenapa langit terlihat biru?"
        : "Kenapa planet mengelilingi Matahari?";

  const bgColor = beat === 3 ? PALETTE.bgSpace : PALETTE.bgLight;
  const textColor = beat === 3 ? PALETTE.textOnDark : PALETTE.textPrimary;

  const labelY = interpolate(pop, [0, 1], [32, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, fontFamily: FONT_FAMILY }}>
      {beat === 3 && <SolarOrbit3D localFrame={beatFrame} />}

      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
        }}
      >
        {beat === 1 && (
          <g transform={`scale(${0.85 + 0.15 * pop})`} style={{ transformOrigin: "540px 860px" }}>
            <MuscleArmDiagram frame={beatFrame} />
          </g>
        )}
        {beat === 2 && (
          <g transform={`scale(${0.85 + 0.15 * pop})`} style={{ transformOrigin: "540px 860px" }}>
            <BlueSkyDiagram frame={beatFrame} />
          </g>
        )}
      </svg>

      {/* Top question banner */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 80,
          right: 80,
          textAlign: "center",
          transform: `translateY(${labelY}px)`,
          opacity: interpolate(beatFrame, [0, 8], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "10px 24px",
            borderRadius: 12,
            backgroundColor: beat === 3 ? "rgba(255,255,255,0.12)" : PALETTE.accentBlue,
            color: "#FFFFFF",
            fontSize: 30,
            fontWeight: 700,
            marginBottom: 24,
            letterSpacing: "0.02em",
          }}
        >
          PERNAH PENASARAN?
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 1.2,
            color: textColor,
          }}
        >
          {label}
        </div>
      </div>
    </AbsoluteFill>
  );
};
