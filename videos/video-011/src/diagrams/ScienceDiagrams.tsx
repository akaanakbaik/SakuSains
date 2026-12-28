import React from "react";
import { PALETTE, clamp, easeOutBack, easeOutCubic, evalEase } from "../timeline";

const fontFamily =
  "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif";

export const LeaderCallout: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  sublabel?: string;
  color: string;
  progress: number;
  align?: "left" | "right";
}> = ({
  x1,
  y1,
  x2,
  y2,
  label,
  sublabel,
  color,
  progress,
  align = "left",
}) => {
  const draw = evalEase(easeOutCubic, clamp(progress * 1.4, 0, 1));
  const textIn = evalEase(easeOutCubic, clamp((progress - 0.3) / 0.45, 0, 1));
  const len = Math.hypot(x2 - x1, y2 - y1);
  const pillW = Math.max(label.length * 14.8, (sublabel?.length ?? 0) * 11.4) + 36;
  const pillH = sublabel ? 72 : 46;
  const pillX = align === "left" ? x2 + 8 : x2 - pillW - 8;
  const pillY = y2 - pillH / 2;

  return (
    <g>
      <circle
        cx={x1}
        cy={y1}
        r={7 * draw + 2}
        fill={color}
        stroke="#0C151F"
        strokeWidth="3"
        opacity={draw}
      />
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="3.5"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - draw)}
        strokeLinecap="round"
      />
      <g opacity={textIn}>
        <rect
          x={pillX}
          y={pillY}
          width={pillW}
          height={pillH}
          rx={12}
          fill="rgba(12, 21, 31, 0.88)"
          stroke={`${color}88`}
          strokeWidth="1.8"
        />
        <text
          x={pillX + pillW / 2}
          y={pillY + (sublabel ? 30 : 31)}
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily={fontFamily}
          fontSize="24"
          fontWeight="800"
        >
          {label}
        </text>
        {sublabel ? (
          <text
            x={pillX + pillW / 2}
            y={pillY + 56}
            textAnchor="middle"
            fill={color}
            fontFamily={fontFamily}
            fontSize="18"
            fontWeight="700"
          >
            {sublabel}
          </text>
        ) : null}
      </g>
    </g>
  );
};

export const PolarityDiagram: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const p = evalEase(easeOutBack, clamp(localFrame / 28, 0, 1));
  return (
    <div
      style={{
        position: "absolute",
        top: 226,
        left: 76,
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "14px 22px",
        borderRadius: 16,
        backgroundColor: "rgba(12, 21, 31, 0.86)",
        border: "1.5px solid rgba(56, 189, 248, 0.35)",
        transform: `scale(${0.9 + p * 0.1})`,
        transformOrigin: "left top",
        opacity: clamp(localFrame / 14, 0, 1),
      }}
    >
      <svg width="112" height="84" viewBox="0 0 112 84">
        <line x1="56" y1="30" x2="26" y2="62" stroke="#CBD5E1" strokeWidth="5" />
        <line x1="56" y1="30" x2="86" y2="62" stroke="#CBD5E1" strokeWidth="5" />
        <circle cx="56" cy="30" r="18" fill="#EF4444" />
        <circle cx="26" cy="62" r="12" fill="#F8FAFC" />
        <circle cx="86" cy="62" r="12" fill="#F8FAFC" />
        <text x="56" y="36" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF" fontFamily={fontFamily}>δ-</text>
        <text x="26" y="67" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0C151F" fontFamily={fontFamily}>δ+</text>
        <text x="86" y="67" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0C151F" fontFamily={fontFamily}>δ+</text>
      </svg>
      <div style={{ fontFamily }}>
        <div style={{ color: PALETTE.waterCyan, fontSize: 22, fontWeight: 800 }}>
          H2O (Polar, 104.5°)
        </div>
        <div style={{ color: "#E2E8F0", fontSize: 18, fontWeight: 500, marginTop: 4 }}>
          Ikatan hidrogen kuat antar air
        </div>
      </div>
    </div>
  );
};

export const SurfactantNote: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const op = clamp((localFrame - 100) / 24, 0, 1);
  return (
    <div
      style={{
        position: "absolute",
        top: 1090,
        right: 76,
        padding: "14px 20px",
        borderRadius: 14,
        backgroundColor: "rgba(12, 21, 31, 0.90)",
        border: "1.5px solid rgba(167, 139, 250, 0.45)",
        fontFamily,
        maxWidth: 370,
        opacity: op,
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 800, color: "#C4B5FD" }}>
        Sabun vs Deterjen
      </div>
      <div style={{ fontSize: 17, fontWeight: 500, color: "#E2E8F0", marginTop: 4, lineHeight: 1.35 }}>
        Sabun: garam asam lemak (-COO-). Deterjen: sulfonat (-SO3-) tahan air sadah.
      </div>
    </div>
  );
};

export const BeforeAfterComparison: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const leftIn = evalEase(easeOutCubic, clamp(localFrame / 28, 0, 1));
  const rightIn = evalEase(easeOutCubic, clamp((localFrame - 92) / 32, 0, 1));
  const float = Math.sin(localFrame * 0.08) * 6;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: PALETTE.bgDark,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 220,
        paddingLeft: 76,
        paddingRight: 76,
        fontFamily,
      }}
    >
      <div
        style={{
          fontSize: 48,
          fontWeight: 800,
          color: PALETTE.white,
          textAlign: "center",
          letterSpacing: "-0.02em",
          opacity: leftIn,
          transform: `translateY(${(1 - leftIn) * 18}px)`,
        }}
      >
        Perbandingan Pencucian
      </div>
      <div
        style={{
          fontSize: 24,
          fontWeight: 600,
          color: PALETTE.textMuted,
          marginTop: 12,
          opacity: leftIn,
        }}
      >
        Sabun tidak menghancurkan minyak, ia menjembatani!
      </div>

      <div
        style={{
          display: "flex",
          gap: 28,
          marginTop: 64,
          width: "100%",
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: PALETTE.bgSurface,
            borderRadius: 24,
            padding: "32px 26px",
            border: "2px solid rgba(229, 169, 59, 0.45)",
            opacity: leftIn,
            transform: `translateY(${(1 - leftIn) * 28}px)`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: PALETTE.oilAmber, textAlign: "center" }}>
            Air Saja
          </div>
          <svg width="100%" height="500" viewBox="0 0 360 500">
            <rect x="18" y="370" width="324" height="72" rx="16" fill="#D49E76" />
            <ellipse cx="180" cy="360" rx="132" ry="34" fill={PALETTE.oilAmber} />
            {[72, 146, 220, 290].map((cx, i) => (
              <g key={i} transform={`translate(${cx + Math.sin(localFrame * 0.09 + i) * 10}, ${185 + (i % 2) * 34})`}>
                <circle r="22" fill={PALETTE.waterCyan} opacity="0.92" />
                <path d="M 22 0 L 48 0" stroke={PALETTE.waterCyan} strokeWidth="5" strokeLinecap="round" />
              </g>
            ))}
            <text x="180" y="92" textAnchor="middle" fill="#CBD5E1" fontSize="22" fontWeight="700">
              Air lewat begitu saja
            </text>
          </svg>
          <div style={{ fontSize: 22, fontWeight: 600, color: "#F8FAFC", textAlign: "center", lineHeight: 1.4 }}>
            Lapisan minyak tetap menempel licin di kulit.
          </div>
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: PALETTE.bgSurface,
            borderRadius: 24,
            padding: "32px 26px",
            border: "2px solid rgba(56, 189, 248, 0.55)",
            opacity: rightIn,
            transform: `translateY(${(1 - rightIn) * 28}px)`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: PALETTE.waterCyan, textAlign: "center" }}>
            Sabun + Gosok + Bilas
          </div>
          <svg width="100%" height="500" viewBox="0 0 360 500">
            <rect x="18" y="370" width="324" height="72" rx="16" fill="#D49E76" />
            {[
              { x: 108, y: 210 + float },
              { x: 246, y: 162 - float * 0.8 },
              { x: 184, y: 274 + float * 0.5 },
            ].map((d, i) => (
              <g key={i} transform={`translate(${d.x + rightIn * 14}, ${d.y})`}>
                <circle r="29" fill={PALETTE.oilAmber} />
                {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => {
                  const a = (j / 8) * Math.PI * 2;
                  return (
                    <circle
                      key={j}
                      cx={Math.cos(a) * 38}
                      cy={Math.sin(a) * 38}
                      r="8"
                      fill={PALETTE.waterCyan}
                    />
                  );
                })}
              </g>
            ))}
            <text x="180" y="92" textAnchor="middle" fill={PALETTE.accentGold} fontSize="22" fontWeight="700">
              Teremulsi &amp; terbawa air
            </text>
          </svg>
          <div style={{ fontSize: 22, fontWeight: 600, color: "#F8FAFC", textAlign: "center", lineHeight: 1.4 }}>
            Minyak terangkat jadi tetesan stabil lalu dibilas.
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 48,
          fontSize: 20,
          fontWeight: 600,
          color: "rgba(203, 213, 225, 0.82)",
          opacity: rightIn,
        }}
      >
        Sumber: OpenStax Chemistry 2e; IUPAC Gold Book; Rosen (2004)
      </div>
    </div>
  );
};
