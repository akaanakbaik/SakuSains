import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, POP_TIMING, SCENES, clamp, easeOutCubic, evalEase } from "../timeline";

export const ThermalHudOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  const inS2 = frame >= SCENES.s2Start && frame < SCENES.s3Start;
  const inS3 = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const inS4 = frame >= SCENES.s4Start && frame < SCENES.s5aStart;
  const inS5A = frame >= SCENES.s5aStart && frame < SCENES.s5bStart;
  const inS6A = frame >= SCENES.s6aStart && frame < SCENES.s6bStart;

  if (!inS2 && !inS3 && !inS4 && !inS5A && !inS6A) return null;

  const isHeatActive = inS2 || inS4 || (inS5A && frame < POP_TIMING.popBurst + 30);
  let tempC = 100;
  let pressureFrac = 0.05;

  if (inS2) {
    const u = clamp((frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start), 0, 1);
    tempC = Math.round(95 + u * 28);
    pressureFrac = 0.06 + u * 0.12;
  } else if (inS4) {
    const u = clamp((frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start), 0, 1);
    tempC = Math.round(123 + evalEase(easeOutCubic, u) * 56);
    pressureFrac = 0.18 + evalEase(easeOutCubic, u) * 0.78;
  } else if (inS5A) {
    if (frame < POP_TIMING.popBurst) {
      tempC = 180;
      pressureFrac = 1;
    } else {
      const drop = clamp((frame - POP_TIMING.popBurst) / 28, 0, 1);
      tempC = Math.round(180 - drop * 70);
      pressureFrac = 1 - drop * 0.96;
    }
  }

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 84,
          padding: "8px 16px",
          borderRadius: 10,
          backgroundColor: "rgba(18, 16, 20, 0.78)",
          border: "1px solid rgba(247, 241, 225, 0.18)",
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: 20,
          fontWeight: 600,
          color: PALETTE.slateLight,
          letterSpacing: "0.01em",
        }}
      >
        Visualisasi konseptual
      </div>

      <div
        style={{
          position: "absolute",
          top: 96,
          right: 84,
          padding: "8px 16px",
          borderRadius: 10,
          backgroundColor: "rgba(18, 16, 20, 0.78)",
          border: "1px solid rgba(247, 241, 225, 0.14)",
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: 18,
          fontWeight: 500,
          color: PALETTE.slateLight,
        }}
      >
        {inS6A ? "Sumber: Virot & Ponomarenko (2015)" : "Sumber: Hoseney (1983); Virot (2015)"}
      </div>

      {isHeatActive ? (
        <div
          style={{
            position: "absolute",
            top: 170,
            left: 84,
            right: 84,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 22px",
            borderRadius: 16,
            backgroundColor: "rgba(18, 16, 20, 0.86)",
            border: "1.5px solid rgba(232, 93, 42, 0.38)",
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 18, color: PALETTE.slateLight, fontWeight: 600 }}>
              Temperatur Uji Lab
            </span>
            <span
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: tempC >= 170 ? PALETTE.thermalEmber : PALETTE.pericarpAmber,
              }}
            >
              ~{tempC}°C
            </span>
          </div>

          <div style={{ width: 420, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18 }}>
              <span style={{ color: PALETTE.slateLight, fontWeight: 600 }}>
                Tekanan konseptual
              </span>
              <span style={{ color: PALETTE.starchCream, fontWeight: 700 }}>
                {pressureFrac >= 0.9 ? "~9–10 atm (uji lab)" : `${Math.round(pressureFrac * 100)}%`}
              </span>
            </div>
            <div
              style={{
                height: 14,
                borderRadius: 7,
                backgroundColor: "rgba(255, 255, 255, 0.14)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${Math.round(pressureFrac * 100)}%`,
                  height: "100%",
                  borderRadius: 7,
                  backgroundColor:
                    pressureFrac >= 0.72 ? PALETTE.thermalEmber : PALETTE.pericarpAmber,
                }}
              />
            </div>
          </div>
        </div>
      ) : null}

      {inS3 ? (
        <div
          style={{
            position: "absolute",
            top: 170,
            left: 84,
            padding: "12px 22px",
            borderRadius: 14,
            backgroundColor: "rgba(18, 16, 20, 0.86)",
            border: "1.5px solid rgba(217, 138, 43, 0.36)",
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 28,
            fontWeight: 800,
            color: PALETTE.starchCream,
          }}
        >
          Anatomi Biji Popcorn
        </div>
      ) : null}
    </div>
  );
};
