import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, SCENES, easeOutCubic, evalEase, smootherStep } from "../timeline";

export const AcousticWaveOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < SCENES.s6aStart || frame >= SCENES.s6bStart) return null;

  const fadeIn = evalEase(easeOutCubic, (frame - SCENES.s6aStart) / 16);
  const fadeOut =
    frame > SCENES.s6bStart - 16 ? 1 - smootherStep((frame - (SCENES.s6bStart - 16)) / 16) : 1;
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: "absolute",
        top: 170,
        left: 84,
        right: 84,
        pointerEvents: "none",
        opacity,
        transform: `translateY(${(1 - fadeIn) * 14}px)`,
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      <div
        style={{
          padding: "18px 24px",
          borderRadius: 16,
          backgroundColor: "rgba(18, 16, 20, 0.88)",
          border: "1.5px solid rgba(232, 93, 42, 0.42)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, color: PALETTE.starchCream }}>
            Asal Suara &ldquo;Pop&rdquo;
          </div>
          <div style={{ fontSize: 20, fontWeight: 500, color: PALETTE.slateLight, marginTop: 4 }}>
            Resonansi uap di rongga dalam, bukan sekadar kulit retak
          </div>
        </div>
        <div
          style={{
            padding: "10px 16px",
            borderRadius: 12,
            backgroundColor: "rgba(232, 93, 42, 0.16)",
            border: `1.5px solid ${PALETTE.thermalEmber}`,
            textAlign: "center",
            minWidth: 145,
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 800, color: PALETTE.thermalEmber }}>~6 ms</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: PALETTE.starchCream }}>
            pasca-retakan
          </div>
        </div>
      </div>
    </div>
  );
};
