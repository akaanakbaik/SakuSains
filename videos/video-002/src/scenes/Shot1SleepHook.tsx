import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";

export const Shot1SleepHook: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = cameraCreep(frame, 165, 1, 1.07);

  // Calm sleeping heartbeat (~65 bpm -> every 28 frames)
  const beatP = (frame % 28) / 28;
  const pulseRing = beatP < 0.45 ? interpolate(beatP, [0, 0.45], [0, 1]) : 0;
  const breath = Math.sin(frame * 0.08) * 5;
  const zDrift = (frame * 1.1) % 70;
  const ecgShift = (frame * 5) % 260;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgNight, fontFamily: FONT_FAMILY }}>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "540px 920px" }}
      >
        {/* Night bedroom wall & subtle depth layer */}
        <rect x="0" y="0" width="1080" height="1920" fill="#141D2E" />
        <rect x="0" y="1090" width="1080" height="830" fill="#1B263B" />

        {/* Bedroom window with crescent moon & stars */}
        <g transform="translate(150, 260)">
          <rect x="0" y="0" width="320" height="360" rx="18" fill="#0F172A" stroke="#334155" strokeWidth="8" />
          <line x1="160" y1="0" x2="160" y2="360" stroke="#334155" strokeWidth="6" />
          <line x1="0" y1="180" x2="320" y2="180" stroke="#334155" strokeWidth="6" />
          {/* Crescent Moon */}
          <path d="M 92 66 A 34 34 0 1 0 124 114 A 26 26 0 1 1 92 66 Z" fill="#FDE68A" />
          {/* Quiet stars */}
          <circle cx="220" cy="70" r="4" fill="#E2E8F0" opacity="0.85" />
          <circle cx="265" cy="118" r="3" fill="#E2E8F0" opacity="0.7" />
          <circle cx="72" cy="135" r="3" fill="#E2E8F0" opacity="0.65" />
        </g>

        {/* Warm bedside table & lamp */}
        <g transform="translate(760, 720)">
          <rect x="20" y="150" width="180" height="220" rx="12" fill="#2A364F" stroke="#0F172A" strokeWidth="4" />
          <rect x="44" y="185" width="132" height="60" rx="6" fill="#334155" />
          <circle cx="110" cy="215" r="6" fill="#94A3B8" />
          {/* Lamp */}
          <rect x="96" y="75" width="28" height="75" rx="6" fill="#94A3B8" />
          <path d="M 55 78 L 165 78 L 145 12 L 75 12 Z" fill="#FBBF24" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
          {/* Subtle warm light cone */}
          <polygon points="55,78 165,78 210,150 10,150" fill="#FDE68A" opacity="0.12" />
        </g>

        {/* Bed & Sleeping Character */}
        <g transform="translate(110, 860)">
          {/* Headboard & bed frame */}
          <rect x="0" y="60" width="40" height="260" rx="10" fill="#3B4963" stroke="#0F172A" strokeWidth="4" />
          <rect x="20" y="210" width="760" height="90" rx="16" fill="#2D3B55" stroke="#0F172A" strokeWidth="4" />
          {/* Pillow */}
          <rect x="44" y="138" width="150" height="72" rx="28" fill="#E2E8F0" stroke="#0F172A" strokeWidth="4" />

          {/* Sleeping head */}
          <g transform="translate(152, 134)">
            <circle cx="0" cy="0" r="54" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="4" />
            <path d="M -54 -6 C -54 -52, 46 -58, 52 -12 C 30 -28, -14 -24, -54 -6 Z" fill={PALETTE.sakuHair} stroke={PALETTE.sakuOutline} strokeWidth="3.5" />
            {/* Closed peaceful eyes */}
            <path d="M -10 2 Q 2 10 14 2" fill="none" stroke={PALETTE.sakuOutline} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 22 4 Q 32 10 42 4" fill="none" stroke={PALETTE.sakuOutline} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 10 24 Q 18 28 24 23" fill="none" stroke={PALETTE.sakuMouth} strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Blanket with gentle breathing motion */}
          <path
            d={`M 205 ${142 + breath} Q 420 ${106 + breath} 740 164 L 740 232 L 195 232 Z`}
            fill="#3B6EA5"
            stroke="#0F172A"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d={`M 205 ${142 + breath} Q 250 ${148 + breath} 275 232 L 195 232 Z`}
            fill="#CBD5E1"
            stroke="#0F172A"
            strokeWidth="4"
          />

          {/* Floating "Zzz" */}
          <g opacity={1 - zDrift / 70} transform={`translate(${210 + zDrift * 0.4}, ${65 - zDrift})`}>
            <text x="0" y="0" fill="#93C5FD" fontSize="34" fontWeight="800" fontFamily={FONT_FAMILY}>
              Z
            </text>
            <text x="28" y="-22" fill="#93C5FD" fontSize="24" fontWeight="800" fontFamily={FONT_FAMILY}>
              z
            </text>
          </g>

          {/* Subtle Heartbeat Pulse Indicator above chest */}
          <g transform="translate(345, 130)">
            {pulseRing > 0 && (
              <circle
                cx="0"
                cy="0"
                r={22 + pulseRing * 54}
                fill="none"
                stroke="#F87171"
                strokeWidth="4"
                opacity={1 - pulseRing}
              />
            )}
            <circle cx="0" cy="0" r="16" fill="#E05252" stroke="#FFFFFF" strokeWidth="3" />
          </g>
        </g>

        {/* Clean live ECG monitor ribbon above sleeping character */}
        <g transform="translate(540, 680)" opacity="0.85">
          <rect x="-240" y="-44" width="480" height="88" rx="16" fill="rgba(15, 23, 42, 0.72)" stroke="#334155" strokeWidth="3" />
          <clipPath id="ecgClip">
            <rect x="-220" y="-40" width="440" height="80" />
          </clipPath>
          <g clipPath="url(#ecgClip)">
            <path
              d="M -380 0 L -220 0 L -200 -14 L -184 0 L -170 16 L -154 -34 L -140 24 L -126 0 L -96 -14 L -70 0 L 80 0 L 100 -14 L 116 0 L 130 16 L 146 -34 L 160 24 L 174 0 L 204 -14 L 230 0 L 420 0"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform={`translate(${ecgShift - 130}, 0)`}
            />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
