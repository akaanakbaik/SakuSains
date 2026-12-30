import React from "react";
import { PALETTE, clamp, easeOutCubic, evalEase } from "../timeline";

interface CalloutProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  sublabel?: string;
  progress: number;
  align?: "left" | "right";
}

export const LeaderCallout: React.FC<CalloutProps> = ({
  x1,
  y1,
  x2,
  y2,
  label,
  sublabel,
  progress,
  align = "left",
}) => {
  const p = evalEase(easeOutCubic, clamp(progress, 0, 1));
  if (p <= 0.01) return null;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const pillW = sublabel ? Math.max(250, Math.min(480, sublabel.length * 14.5 + 40)) : 230;
  const pillH = sublabel ? 84 : 54;
  const pillX = align === "right" ? x2 - pillW : x2;
  const pillY = y2 - pillH - 8;

  return (
    <g opacity={clamp(p * 1.4, 0, 1)}>
      <circle cx={x1} cy={y1} r={9} fill={PALETTE.keratinAmber} />
      <circle cx={x1} cy={y1} r={16} fill="none" stroke={PALETTE.keratinAmber} strokeWidth={2.4} opacity={0.6} />
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={PALETTE.white}
        strokeWidth={3}
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
        strokeLinecap="round"
      />
      <rect
        x={pillX}
        y={pillY}
        width={pillW}
        height={pillH}
        rx={12}
        fill="rgba(16, 20, 26, 0.9)"
        stroke="rgba(226, 168, 75, 0.52)"
        strokeWidth={1.6}
      />
      <text
        x={pillX + 18}
        y={pillY + 34}
        fill={PALETTE.keratinAmber}
        fontSize={30}
        fontWeight={800}
        fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
      >
        {label}
      </text>
      {sublabel ? (
        <text
          x={pillX + 18}
          y={pillY + 64}
          fill={PALETTE.white}
          fontSize={21}
          fontWeight={600}
          fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
        >
          {sublabel}
        </text>
      ) : null}
    </g>
  );
};

interface ScaleBarProps {
  label: string;
  barWidth: number;
  opacity: number;
}

export const ScaleIndicator: React.FC<ScaleBarProps> = ({ label, barWidth, opacity }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 90,
        right: 68,
        opacity,
        padding: "10px 18px",
        borderRadius: 12,
        backgroundColor: "rgba(16, 20, 26, 0.88)",
        border: "1.5px solid rgba(244, 244, 242, 0.24)",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 6,
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: PALETTE.keratinAmber,
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </div>
      <div
        style={{
          width: barWidth,
          height: 5,
          borderRadius: 3,
          backgroundColor: PALETTE.white,
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", left: 0, top: -5, width: 3, height: 15, backgroundColor: PALETTE.white }} />
        <div style={{ position: "absolute", right: 0, top: -5, width: 3, height: 15, backgroundColor: PALETTE.white }} />
      </div>
    </div>
  );
};

interface AngleGaugeProps {
  angleDeg: number;
  detached: boolean;
  opacity: number;
}

export const PeelingAngleGauge: React.FC<AngleGaugeProps> = ({
  angleDeg,
  detached,
  opacity,
}) => {
  if (opacity <= 0.01) return null;
  const rad = (clamp(angleDeg, 0, 62) * Math.PI) / 180;
  const cx = 175;
  const cy = 225;
  const r = 128;
  const critRad = (30 * Math.PI) / 180;
  const ex = cx + Math.cos(-rad) * r;
  const ey = cy + Math.sin(-rad) * r;
  const kx = cx + Math.cos(-critRad) * r;
  const ky = cy + Math.sin(-critRad) * r;

  return (
    <div
      style={{
        position: "absolute",
        top: 230,
        left: 68,
        width: 390,
        height: 290,
        opacity,
        backgroundColor: "rgba(16, 20, 26, 0.88)",
        borderRadius: 18,
        border: `1.5px solid ${detached ? "rgba(122,166,194,0.58)" : "rgba(226,168,75,0.58)"}`,
        padding: 18,
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 700, color: PALETTE.sandstone }}>
        Sudut Jari (Gekko gecko)
      </div>
      <svg width="354" height="210" viewBox="0 0 354 260">
        <line x1={cx - 120} y1={cy} x2={cx + 150} y2={cy} stroke="#6E737B" strokeWidth={4} />
        <line
          x1={cx}
          y1={cy}
          x2={kx}
          y2={ky}
          stroke={PALETTE.sandstone}
          strokeWidth={2.5}
          strokeDasharray="8 6"
        />
        <text x={kx + 10} y={ky - 4} fill={PALETTE.sandstone} fontSize={20} fontWeight={700}>
          ~30°
        </text>
        <line
          x1={cx}
          y1={cy}
          x2={ex}
          y2={ey}
          stroke={detached ? PALETTE.dipoleCool : PALETTE.keratinAmber}
          strokeWidth={7}
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r={8} fill={PALETTE.white} />
        <text
          x={22}
          y={76}
          fill={detached ? PALETTE.dipoleCool : PALETTE.keratinAmber}
          fontSize={44}
          fontWeight={800}
        >
          {Math.round(angleDeg)}°
        </text>
        <text x={22} y={114} fill={PALETTE.white} fontSize={25} fontWeight={700}>
          {detached ? "LEPAS RAPI" : "MENGUNCI"}
        </text>
      </svg>
    </div>
  );
};
