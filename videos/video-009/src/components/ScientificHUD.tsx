import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, SCENES, smootherStep } from "../timeline";

interface PhaseMeta {
  tag: string;
  title: string;
  detail: string;
  accent: string;
  callouts: { x: number; y: number; label: string }[];
}

export const ScientificHUD: React.FC = () => {
  const frame = useCurrentFrame();

  const is3D = frame >= SCENES.s2Start && frame < SCENES.s5Start;
  const isClosingCard = frame >= 1410;

  let phase: PhaseMeta | null = null;
  let phaseFade = 0;

  if (frame >= SCENES.s2Start && frame < SCENES.s3Start) {
    phaseFade = Math.min(
      smootherStep((frame - SCENES.s2Start) / 14),
      smootherStep((SCENES.s3Start - frame) / 12)
    );
    phase = {
      tag: "TAHAP 1",
      title: "Hemostasis",
      detail: "Pembuluh menyempit, trombosit dan jaring fibrin menutup luka",
      accent: PALETTE.fibrinGold,
      callouts: [
        { x: 96, y: 500, label: "Epidermis" },
        { x: 96, y: 1135, label: "Dermis & Kapiler" },
        { x: 640, y: 690, label: "Trombosit + Fibrin" },
      ],
    };
  } else if (frame >= SCENES.s3Start && frame < SCENES.s4Start) {
    phaseFade = Math.min(
      smootherStep((frame - SCENES.s3Start) / 14),
      smootherStep((SCENES.s4Start - frame) / 12)
    );
    phase = {
      tag: "TAHAP 2",
      title: "Inflamasi & Pelindung",
      detail: "Neutrofil dan makrofag membersihkan luka di bawah keropeng",
      accent: PALETTE.immuneCore,
      callouts: [
        { x: 600, y: 465, label: "Keropeng (Sementara)" },
        { x: 96, y: 890, label: "Neutrofil" },
        { x: 680, y: 1105, label: "Makrofag" },
      ],
    };
  } else if (frame >= SCENES.s4Start && frame < SCENES.s5Start) {
    phaseFade = Math.min(
      smootherStep((frame - SCENES.s4Start) / 14),
      smootherStep((SCENES.s5Start - frame) / 12)
    );
    phase = {
      tag: "TAHAP 3 & 4",
      title: "Proliferasi & Remodeling",
      detail: "Fibroblas, kolagen, kapiler baru, dan keratinosit menutup kulit",
      accent: PALETTE.fibroblastCoral,
      callouts: [
        { x: 600, y: 510, label: "Keratinosit Menutup" },
        { x: 96, y: 800, label: "Kolagen & Fibroblas" },
        { x: 640, y: 1080, label: "Kapiler Baru" },
      ],
    };
  }

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {is3D && phase ? (
        <div style={{ opacity: phaseFade }}>
          <div
            style={{
              position: "absolute",
              top: 108,
              left: 64,
              right: 64,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 16,
            }}
          >
            <div
              style={{
                padding: "16px 22px",
                borderRadius: 16,
                backgroundColor: "rgba(26, 14, 18, 0.84)",
                border: `1.5px solid ${phase.accent}`,
                maxWidth: 640,
              }}
            >
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: phase.accent,
                  marginBottom: 4,
                }}
              >
                {phase.tag}
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                  fontSize: 36,
                  fontWeight: 800,
                  color: PALETTE.white,
                  lineHeight: 1.15,
                }}
              >
                {phase.title}
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                  fontSize: 24,
                  fontWeight: 500,
                  color: PALETTE.mutedText,
                  marginTop: 6,
                  lineHeight: 1.3,
                }}
              >
                {phase.detail}
              </div>
            </div>

            <div
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                backgroundColor: "rgba(26, 14, 18, 0.78)",
                border: "1px solid rgba(255,255,255,0.14)",
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                fontSize: 18,
                fontWeight: 600,
                color: PALETTE.mutedText,
                textAlign: "right",
              }}
            >
              <div>Visualisasi konseptual</div>
              <div style={{ color: PALETTE.white, marginTop: 2 }}>
                StatPearls / NCBI
              </div>
            </div>
          </div>

          {phase.callouts.map((c, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: c.x,
                top: c.y,
                padding: "8px 16px",
                borderRadius: 10,
                backgroundColor: "rgba(26, 14, 18, 0.82)",
                border: `1.5px solid ${phase.accent}`,
                fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
                fontSize: 23,
                fontWeight: 700,
                color: PALETTE.white,
              }}
            >
              {c.label}
            </div>
          ))}
        </div>
      ) : null}

      {isClosingCard ? (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 84,
            right: 84,
            textAlign: "center",
            opacity: smootherStep((frame - 1410) / 14),
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "16px 32px",
              borderRadius: 18,
              backgroundColor: "#263B59",
              color: PALETTE.white,
              fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: "-0.01em",
            }}
          >
            SakuSains
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
              fontSize: 32,
              fontWeight: 700,
              color: "#303238",
            }}
          >
            Kenali Dunia, Pahami Sains!
          </div>
        </div>
      ) : null}
    </div>
  );
};
