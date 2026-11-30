import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";

export const Shot4PacemakerCells: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14 } });
  const zoom = cameraCreep(frame, 150, 1, 1.045);

  // Rhythmic automatic firing every 30 frames
  const p = (frame % 30) / 30;
  const flash = p < 0.35 ? Math.sin(interpolate(p, [0, 0.35], [0, Math.PI])) : 0;
  const waveTravel = interpolate(p, [0.1, 0.9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const cells = [
    { cx: 0, cy: 0, r: 44 },
    { cx: -78, cy: -38, r: 36 },
    { cx: 78, cy: -32, r: 38 },
    { cx: -68, cy: 52, r: 36 },
    { cx: 68, cy: 56, r: 35 },
    { cx: 4, cy: -86, r: 32 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgOrgan, fontFamily: FONT_FAMILY }}>
      <div
        style={{
          position: "absolute",
          top: 190,
          left: 80,
          right: 80,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 42, fontWeight: 800, color: PALETTE.accentElectric }}>
          Sel Pacemaker (Pemicu Irama)
        </div>
        <div style={{ marginTop: 10, fontSize: 28, fontWeight: 600, color: "#CBD5E1" }}>
          Memicu impuls listrik kecil secara otomatis
        </div>
      </div>

      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "540px 760px" }}
      >
        {/* Microscopic lens circle */}
        <g transform={`translate(540, 740) scale(${0.86 + 0.14 * enter})`}>
          <circle cx="0" cy="0" r="275" fill="#23334E" stroke={PALETTE.accentGold} strokeWidth="7" />
          <clipPath id="lensClip">
            <circle cx="0" cy="0" r="268" />
          </clipPath>

          <g clipPath="url(#lensClip)">
            {/* Expanding electrical rings radiating from pacemaker cluster */}
            <circle
              cx="0"
              cy="0"
              r={40 + waveTravel * 230}
              fill="none"
              stroke={PALETTE.accentElectric}
              strokeWidth="6"
              opacity={1 - waveTravel}
            />
            <circle
              cx="0"
              cy="0"
              r={20 + waveTravel * 160}
              fill="none"
              stroke={PALETTE.accentGold}
              strokeWidth="4"
              opacity={(1 - waveTravel) * 0.8}
            />

            {/* Specialized pacemaker cells */}
            {cells.map((c, i) => (
              <g key={i} transform={`translate(${c.cx}, ${c.cy})`}>
                <ellipse
                  cx="0"
                  cy="0"
                  rx={c.r + flash * 4}
                  ry={c.r * 0.78 + flash * 3}
                  fill={i === 0 && flash > 0.2 ? "#F59E0B" : "#C9444B"}
                  stroke={PALETTE.sakuOutline}
                  strokeWidth="4"
                />
                <circle cx="0" cy="0" r={c.r * 0.34} fill={flash > 0.25 ? "#FEF08A" : "#8B242B"} />
              </g>
            ))}

            {/* Small electric charge sparks */}
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="36"
              fontWeight="900"
              opacity={0.45 + flash * 0.55}
              fontFamily={FONT_FAMILY}
            >
              +
            </text>
          </g>
        </g>

        {/* Clean rhythmic electrical signal graph below lens (above subtitle zone) */}
        <g transform="translate(540, 1140)">
          <rect x="-340" y="-66" width="680" height="132" rx="18" fill="#0F172A" stroke="#334155" strokeWidth="3.5" />
          <text x="-310" y="-32" fill="#94A3B8" fontSize="22" fontWeight="700" fontFamily={FONT_FAMILY}>
            IMPULS LISTRIK OTOMATIS
          </text>
          <path
            d="M -300 32 L -210 22 L -190 -24 L -165 32 L -70 22 L -50 -24 L -25 32 L 70 22 L 90 -24 L 115 32 L 210 22 L 230 -24 L 255 32 L 300 28"
            fill="none"
            stroke={PALETTE.accentElectric}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Live moving cursor dot */}
          <circle
            cx={interpolate((frame % 90) / 90, [0, 1], [-290, 290])}
            cy={24 - flash * 46}
            r="9"
            fill="#FFFFFF"
            stroke={PALETTE.accentGold}
            strokeWidth="4"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
