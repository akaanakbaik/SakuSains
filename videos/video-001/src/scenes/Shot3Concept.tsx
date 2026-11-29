import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { SakuCharacter } from "../components/SakuCharacter";

const PILLARS = [
  { label: "Sederhana", color: PALETTE.accentBlue, delay: 18 },
  { label: "Menarik", color: PALETTE.accentTeal, delay: 48 },
  { label: "Mudah Dipahami", color: PALETTE.accentCoral, delay: 78 },
];

export const Shot3Concept: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = cameraCreep(frame, 180, 1, 1.035);
  const cardSpring = spring({ frame, fps, config: { damping: 15 } });
  const waveShift = frame * 0.14;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgWarm, fontFamily: FONT_FAMILY }}>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})` }}
      >
        {/* Clean explanation board */}
        <g transform={`translate(540, 620) scale(${0.92 + 0.08 * cardSpring})`}>
          <rect
            x="-420"
            y="-220"
            width="840"
            height="420"
            rx="28"
            fill={PALETTE.cardBg}
            stroke={PALETTE.sakuOutline}
            strokeWidth="4"
          />
          {/* Top bar */}
          <rect x="-420" y="-220" width="840" height="58" rx="28" fill={PALETTE.accentBlue} />
          <rect x="-420" y="-190" width="840" height="28" fill={PALETTE.accentBlue} />
          <text
            x="0"
            y="-182"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="26"
            fontWeight="700"
            fontFamily={FONT_FAMILY}
          >
            KONSEP SAINS JADI JELAS
          </text>

          {/* Animated clean sine wave inside board */}
          <path
            d={Array.from({ length: 45 }, (_, i) => {
              const px = -340 + i * 15.4;
              const py = 10 + Math.sin(i * 0.32 - waveShift) * 65;
              return `${i === 0 ? "M" : "L"} ${px} ${py}`;
            }).join(" ")}
            fill="none"
            stroke={PALETTE.accentSky}
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Axis line */}
          <line x1="-350" y1="10" x2="350" y2="10" stroke={PALETTE.cardBorder} strokeWidth="3" />
          <circle cx="0" cy={10 + Math.sin(22 * 0.32 - waveShift) * 65} r="10" fill={PALETTE.accentCoral} />
        </g>

        {/* Saku positioned on left-bottom explaining */}
        <SakuCharacter pose="explain" expression="smile" scale={1.38} x={310} y={1330} />
      </svg>

      {/* Three key value cards on the right of Saku */}
      <div
        style={{
          position: "absolute",
          top: 960,
          left: 520,
          right: 70,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {PILLARS.map((item) => {
          const s = spring({
            frame: Math.max(0, frame - item.delay),
            fps,
            config: { damping: 14 },
          });
          return (
            <div
              key={item.label}
              style={{
                backgroundColor: PALETTE.cardBg,
                border: `3px solid ${PALETTE.sakuOutline}`,
                borderRadius: 18,
                padding: "22px 28px",
                fontSize: 38,
                fontWeight: 800,
                color: item.color,
                opacity: s,
                transform: `translateX(${interpolate(s, [0, 1], [40, 0])}px)`,
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
