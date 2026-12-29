import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, SCENES, easeOutBack, easeOutCubic, evalEase, smootherStep } from "../timeline";
import { SakuCharacter } from "./SakuCharacter";

export const HookAndOutroOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < SCENES.s1End) {
    const fadeIn = evalEase(easeOutCubic, frame / 18);
    const fadeOut =
      frame > SCENES.s1End - 18 ? 1 - smootherStep((frame - (SCENES.s1End - 18)) / 18) : 1;
    const opacity = Math.min(fadeIn, fadeOut);
    return (
      <div
        style={{
          position: "absolute",
          top: 150,
          left: 84,
          right: 84,
          pointerEvents: "none",
          opacity,
          transform: `translateY(${(1 - fadeIn) * 20}px)`,
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 10,
            backgroundColor: "rgba(232, 93, 42, 0.9)",
            fontSize: 20,
            fontWeight: 800,
            color: PALETTE.white,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          SakuSains #012
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.12,
            color: PALETTE.starchCream,
            textShadow: "0 4px 18px rgba(0, 0, 0, 0.72)",
            letterSpacing: "-0.02em",
          }}
        >
          Kenapa Jagung Bisa
          <br />
          Meledak Jadi Popcorn?
        </div>
      </div>
    );
  }

  if (frame >= SCENES.s7aStart && frame < SCENES.s7bStart) {
    const tags = ["Air", "Panas", "Tekanan", "Ekspansi Pati"];
    const fadeOut =
      frame > SCENES.s7bStart - 16 ? 1 - smootherStep((frame - (SCENES.s7bStart - 16)) / 16) : 1;
    return (
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 84,
          right: 84,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          opacity: fadeOut,
          pointerEvents: "none",
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 38,
            fontWeight: 800,
            color: PALETTE.starchCream,
            textShadow: "0 3px 16px rgba(0, 0, 0, 0.78)",
          }}
        >
          4 Kunci Popcorn Meletup
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
          {tags.map((label, i) => {
            const p = evalEase(easeOutBack, (frame - (SCENES.s7aStart + 10 + i * 24)) / 16);
            return (
              <div
                key={label}
                style={{
                  padding: "14px 24px",
                  borderRadius: 14,
                  backgroundColor: "rgba(18, 16, 20, 0.88)",
                  border: `2px solid ${i === 2 ? PALETTE.thermalEmber : PALETTE.pericarpAmber}`,
                  color: PALETTE.starchCream,
                  fontSize: 28,
                  fontWeight: 800,
                  opacity: Math.max(0, Math.min(1, p)),
                  transform: `scale(${0.86 + Math.max(0, p) * 0.14})`,
                }}
              >
                {label}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (frame >= SCENES.s7bStart) {
    const enter = evalEase(easeOutCubic, (frame - SCENES.s7bStart) / 22);
    const drift = Math.sin(frame * 0.03) * 4;
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: PALETTE.studioBg,
          opacity: enter,
          overflow: "hidden",
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 230 + drift,
            left: 84,
            right: 84,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: PALETTE.studioInk,
              letterSpacing: "-0.03em",
            }}
          >
            Saku<span style={{ color: PALETTE.thermalEmber }}>Sains</span>
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              color: "#334155",
              marginTop: 10,
            }}
          >
            Kenali Dunia, Pahami Sains!
          </div>
        </div>

        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <SakuCharacter pose="wave" expression="smile" scale={1.18} x={540} y={890 + (1 - enter) * 45} gazeX={0} />
        </svg>
      </div>
    );
  }

  return null;
};
