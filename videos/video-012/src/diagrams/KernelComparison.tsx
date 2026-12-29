import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, SCENES, clamp, easeOutCubic, evalEase, smootherStep } from "../timeline";

export const KernelComparison: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < SCENES.s6bStart || frame >= SCENES.s7aStart) return null;

  const u = clamp((frame - SCENES.s6bStart) / (SCENES.s6bEnd - SCENES.s6bStart), 0, 1);
  const fadeIn = evalEase(easeOutCubic, (frame - SCENES.s6bStart) / 18);
  const fadeOut =
    frame > SCENES.s7aStart - 14 ? 1 - smootherStep((frame - (SCENES.s7aStart - 14)) / 14) : 1;
  const opacity = Math.min(fadeIn, fadeOut);
  const rightIn = evalEase(easeOutCubic, clamp((frame - (SCENES.s6bStart + 22)) / 20, 0, 1));
  const leakRise = (frame * 1.6) % 72;
  const pulse = 0.96 + Math.sin(frame * 0.12) * 0.04;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: PALETTE.castIron,
        opacity,
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 84,
          right: 84,
          textAlign: "center",
          transform: `translateY(${(1 - fadeIn) * 18}px)`,
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 800, color: PALETTE.starchCream, letterSpacing: "-0.02em" }}>
          Kenapa Ada Biji Gagal Meletup?
        </div>
        <div style={{ fontSize: 22, fontWeight: 500, color: PALETTE.slateLight, marginTop: 10 }}>
          Sumber: Purdue University Extension
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 320,
          left: 84,
          right: 84,
          display: "flex",
          gap: 28,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "28px 22px",
            borderRadius: 24,
            backgroundColor: PALETTE.surfaceDark,
            border: `2px solid ${PALETTE.pericarpAmber}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            transform: `translateY(${(1 - fadeIn) * 24}px)`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: PALETTE.pericarpAmber }}>
            Biji Ideal
          </div>
          <svg width={260} height={270} viewBox="0 0 260 270">
            <ellipse
              cx="130"
              cy="145"
              rx={74 * pulse}
              ry={92 * pulse}
              fill={PALETTE.pericarpAmber}
              stroke="#FFE3BA"
              strokeWidth="6"
            />
            <ellipse cx="130" cy="145" rx="54" ry="70" fill={PALETTE.starchCream} />
            <circle cx="112" cy="122" r="10" fill={PALETTE.moistureCyan} opacity={0.85} />
            <circle cx="148" cy="148" r="12" fill={PALETTE.moistureCyan} opacity={0.8} />
            <circle cx="122" cy="176" r="9" fill={PALETTE.moistureCyan} opacity={0.85} />
            <text x="130" y="260" textAnchor="middle" fill={PALETTE.starchCream} fontSize="20" fontWeight="700">
              Uap Terkunci
            </text>
          </svg>
          <div style={{ fontSize: 22, fontWeight: 700, color: PALETTE.white, textAlign: "center", lineHeight: 1.35 }}>
            Kulit utuh kedap
            <br />
            Air ideal ~13–14.5%
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 12,
              backgroundColor: "rgba(217, 138, 43, 0.2)",
              color: PALETTE.pericarpAmber,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            Meletup Besar
          </div>
        </div>

        <div
          style={{
            flex: 1,
            padding: "28px 22px",
            borderRadius: 24,
            backgroundColor: PALETTE.surfaceDark,
            border: `2px solid ${PALETTE.thermalEmber}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            opacity: rightIn,
            transform: `translateY(${(1 - rightIn) * 28}px)`,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 800, color: PALETTE.thermalEmber }}>
            Biji Gagal
          </div>
          <svg width={260} height={270} viewBox="0 0 260 270">
            <ellipse
              cx="130"
              cy="145"
              rx="74"
              ry="92"
              fill="#7A5226"
              stroke={PALETTE.thermalEmber}
              strokeWidth="5"
              strokeDasharray="16 10"
            />
            <ellipse cx="130" cy="145" rx="54" ry="70" fill="#CFC4AB" />
            <path d="M 118 54 L 132 104 L 118 142" fill="none" stroke="#121014" strokeWidth="7" strokeLinecap="round" />
            <circle cx="122" cy={52 - leakRise * 0.55} r="7" fill={PALETTE.starchCream} opacity={1 - leakRise / 72} />
            <circle cx="144" cy={64 - leakRise * 0.65} r="5.5" fill={PALETTE.starchCream} opacity={1 - leakRise / 72} />
            <circle cx="128" cy="176" r="5" fill={PALETTE.moistureCyan} opacity={0.4} />
            <text x="130" y="260" textAnchor="middle" fill={PALETTE.thermalEmber} fontSize="20" fontWeight="700">
              Uap Bocor / Kurang
            </text>
          </svg>
          <div style={{ fontSize: 22, fontWeight: 700, color: PALETTE.white, textAlign: "center", lineHeight: 1.35 }}>
            Terlalu kering (&lt;12%)
            <br />
            atau kulit sudah retak
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 12,
              backgroundColor: "rgba(232, 93, 42, 0.2)",
              color: PALETTE.thermalEmber,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            Gagal Meletup
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 930 + u * -10,
          left: 84,
          right: 84,
          textAlign: "center",
          fontSize: 22,
          color: PALETTE.slateLight,
          fontWeight: 500,
        }}
      >
        Ilustrasi skematis perbedaan integritas kulit dan kadar air internal
      </div>
    </div>
  );
};
