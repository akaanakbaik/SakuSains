import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { HeartAnatomy } from "../components/HeartAnatomy";

export const Shot6AutonomicControl: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = cameraCreep(frame, 363, 1, 1.035);

  // Switch from Rest/Sleep (~65 bpm) to Running (~130 bpm) right at "mengebut saat kamu berlari!" (local f293)
  const isRunning = frame >= 293;
  const cycleFrames = isRunning ? 20 : 44;
  const nerveColor = isRunning ? PALETTE.accentOrange : PALETTE.accentSky;
  const pulsePos = ((frame * (isRunning ? 9 : 4.5)) % 220) / 220;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgOrgan, fontFamily: FONT_FAMILY }}>
      {/* Top Mode Banner */}
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            padding: "12px 26px",
            borderRadius: 14,
            backgroundColor: !isRunning ? PALETTE.accentSky : "#1E293B",
            color: !isRunning ? "#0F172A" : "#94A3B8",
            fontSize: 26,
            fontWeight: 800,
          }}
        >
          Tidur: ~65 BPM
        </div>
        <div
          style={{
            padding: "12px 26px",
            borderRadius: 14,
            backgroundColor: isRunning ? PALETTE.accentOrange : "#1E293B",
            color: isRunning ? "#0F172A" : "#94A3B8",
            fontSize: 26,
            fontWeight: 800,
          }}
        >
          Berlari: ~130 BPM
        </div>
      </div>

      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "540px 780px" }}
      >
        {/* Clean stylized Brain at top */}
        <g transform="translate(540, 415)">
          <path
            d="M -98 12 C -126 -38, -86 -94, -22 -88 C -4 -102, 22 -102, 42 -86 C 102 -88, 130 -34, 102 14 C 110 46, 78 72, 34 64 C 16 74, -14 74, -34 62 C -78 70, -108 44, -98 12 Z"
            fill="#E2A6A6"
            stroke={PALETTE.sakuOutline}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M -52 -32 Q -22 -52 0 -22 Q 26 -50 56 -26" fill="none" stroke="#B57474" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M -64 14 Q -26 -2 -6 24 Q 24 4 60 18" fill="none" stroke="#B57474" strokeWidth="4.5" strokeLinecap="round" />
          <text x="0" y="-114" textAnchor="middle" fill="#CBD5E1" fontSize="26" fontWeight="800" fontFamily={FONT_FAMILY}>
            OTAK (SISTEM SARAF OTONOM)
          </text>
        </g>

        {/* Autonomic Nerve Pathway connecting Brain -> Heart SA Node */}
        <g>
          <path
            d="M 520 486 C 480 570, 446 660, 452 770"
            fill="none"
            stroke={nerveColor}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="12 10"
          />
          {/* Descending nerve signal pulse */}
          <circle
            cx={interpolate(pulsePos, [0, 1], [516, 452])}
            cy={interpolate(pulsePos, [0, 1], [492, 766])}
            r="12"
            fill="#FFFFFF"
            stroke={nerveColor}
            strokeWidth="5"
          />
          <rect
            x="568"
            y="580"
            width="310"
            height="64"
            rx="14"
            fill="#0F172A"
            stroke={nerveColor}
            strokeWidth="3"
          />
          <text x="723" y="620" textAnchor="middle" fill={nerveColor} fontSize="25" fontWeight="800" fontFamily={FONT_FAMILY}>
            {isRunning ? "Saraf Simpatis (Gas)" : "Saraf Parasimpatis (Rem)"}
          </text>
        </g>

        {/* Beating Heart responding to autonomic speed */}
        <HeartAnatomy
          frame={frame}
          x={540}
          y={975}
          scale={1.08}
          cycleFrames={cycleFrames}
          showCutaway={true}
          showSANode={true}
          showConduction={true}
        />
      </svg>
    </AbsoluteFill>
  );
};
