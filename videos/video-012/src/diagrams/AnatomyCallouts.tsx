import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, SCENES, clamp, easeOutCubic, evalEase, smootherStep } from "../timeline";
import { SakuCharacter } from "../components/SakuCharacter";

interface CalloutItem {
  label: string;
  sub: string;
  tx: number;
  ty: number;
  lx: number;
  ly: number;
  color: string;
  start: number;
  align: "left" | "right";
}

const CALLOUTS: CalloutItem[] = [
  {
    label: "Perikarp",
    sub: "Kulit luar tebal & kedap",
    tx: 725,
    ty: 575,
    lx: 735,
    ly: 430,
    color: PALETTE.pericarpAmber,
    start: SCENES.s3Start + 20,
    align: "right",
  },
  {
    label: "Endosperma Pati",
    sub: "Padat, melunak jadi gel",
    tx: 445,
    ty: 685,
    lx: 112,
    ly: 585,
    color: PALETTE.starchCream,
    start: SCENES.s3Start + 50,
    align: "left",
  },
  {
    label: "Air (~13–14.5%)",
    sub: "Berubah jadi uap panas",
    tx: 590,
    ty: 765,
    lx: 720,
    ly: 765,
    color: PALETTE.moistureCyan,
    start: SCENES.s3Start + 82,
    align: "right",
  },
  {
    label: "Lembaga",
    sub: "Bagian embrio benih",
    tx: 545,
    ty: 1020,
    lx: 705,
    ly: 1005,
    color: "#C48F3A",
    start: SCENES.s3Start + 112,
    align: "right",
  },
];

export const AnatomyCallouts: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < SCENES.s3Start || frame >= SCENES.s4Start) return null;

  const fadeOut =
    frame > SCENES.s3End - 18 ? 1 - smootherStep((frame - (SCENES.s3End - 18)) / 18) : 1;

  const sakuIn = evalEase(easeOutCubic, (frame - (SCENES.s3Start + 12)) / 22);
  const sakuY = 1045 + (1 - sakuIn) * 80;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: fadeOut }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {CALLOUTS.map((c, idx) => {
          const p = evalEase(easeOutCubic, clamp((frame - c.start) / 18, 0, 1));
          if (p <= 0.01) return null;
          const length = Math.hypot(c.lx - c.tx, c.ly - c.ty);
          return (
            <g key={idx}>
              <circle cx={c.tx} cy={c.ty} r={7 * p} fill={c.color} stroke="#121014" strokeWidth={2.5} />
              <line
                x1={c.tx}
                y1={c.ty}
                x2={c.lx}
                y2={c.ly}
                stroke={c.color}
                strokeWidth={3}
                strokeDasharray={length}
                strokeDashoffset={length * (1 - p)}
                strokeLinecap="round"
              />
            </g>
          );
        })}

        <g opacity={sakuIn}>
          <SakuCharacter pose="explain" expression="explain" scale={0.72} x={198} y={sakuY} gazeX={0.65} />
        </g>
      </svg>

      {CALLOUTS.map((c, idx) => {
        const p = evalEase(easeOutCubic, clamp((frame - (c.start + 6)) / 16, 0, 1));
        if (p <= 0.01) return null;
        const left = c.align === "right" ? Math.min(c.lx - 10, 676) : Math.max(c.lx - 36, 84);
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left,
              top: c.ly - 34,
              maxWidth: 320,
              padding: "10px 16px",
              borderRadius: 12,
              backgroundColor: "rgba(18, 16, 20, 0.90)",
              border: `1.5px solid ${c.color}`,
              opacity: p,
              transform: `translateY(${(1 - p) * 10}px)`,
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            }}
          >
            <div style={{ fontSize: 23, fontWeight: 800, color: c.color, lineHeight: 1.15 }}>
              {c.label}
            </div>
            <div style={{ fontSize: 18, fontWeight: 500, color: PALETTE.starchCream, marginTop: 2 }}>
              {c.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};
