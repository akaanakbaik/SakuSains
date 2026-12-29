import React from "react";
import { useCurrentFrame } from "remotion";
import {
  PALETTE,
  SCENES,
  TAGLINE_START_FRAME,
  clamp,
  easeOutCubic,
  easeOutQuart,
  evalEase,
  smootherStep,
} from "../timeline";
import { SakuCharacter } from "./SakuCharacter";

const FONT = "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif";

const TagBadge: React.FC<{ text: string; top: number; accent?: string; opacity: number }> = ({
  text,
  top,
  accent = PALETTE.fieldCyan,
  opacity,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 72,
      opacity,
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 20px",
      borderRadius: 10,
      backgroundColor: "rgba(16, 20, 26, 0.86)",
      border: `1.5px solid ${accent}`,
      fontFamily: FONT,
      fontSize: 22,
      fontWeight: 700,
      color: PALETTE.white,
      letterSpacing: "0.02em",
    }}
  >
    <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: accent }} />
    {text}
  </div>
);

export const ScientificOverlay2D: React.FC = () => {
  const frame = useCurrentFrame();

  const showS2 = frame >= SCENES.s2Start && frame < SCENES.s3Start;
  const s2In = evalEase(easeOutCubic, (frame - SCENES.s2Start) / 22);
  const s2Out = smootherStep((SCENES.s3Start - frame) / 18);
  const s2Alpha = Math.min(s2In, s2Out);

  const showS3 = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const s3Alpha = Math.min(
    evalEase(easeOutCubic, (frame - SCENES.s3Start) / 20),
    smootherStep((SCENES.s4Start - frame) / 18)
  );

  const showS4 = frame >= SCENES.s4Start && frame < SCENES.s5Start;
  const s4Alpha = Math.min(
    evalEase(easeOutCubic, (frame - SCENES.s4Start) / 20),
    smootherStep((SCENES.s5Start - frame) / 18)
  );

  const showS5 = frame >= SCENES.s5Start && frame < SCENES.s6Start;
  const s5Alpha = Math.min(
    evalEase(easeOutCubic, (frame - SCENES.s5Start) / 20),
    smootherStep((SCENES.s6Start - frame) / 18)
  );

  const showS6 = frame >= SCENES.s6Start && frame < SCENES.s7Start;
  const s6Alpha = Math.min(
    evalEase(easeOutCubic, (frame - SCENES.s6Start) / 20),
    smootherStep((SCENES.s7Start - frame) / 18)
  );

  const showS7 = frame >= SCENES.s7Start && frame < SCENES.s8Start;
  const s7In = evalEase(easeOutCubic, (frame - SCENES.s7Start) / 22);
  const s7Out = smootherStep((SCENES.s8Start - frame) / 18);
  const s7Alpha = Math.min(s7In, s7Out);

  const showOutro = frame >= TAGLINE_START_FRAME - 18;
  const outroIn = evalEase(easeOutQuart, (frame - (TAGLINE_START_FRAME - 18)) / 28);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {showS2 && (
        <div style={{ position: "absolute", inset: 0, opacity: s2Alpha }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <SakuCharacter
              pose="explain"
              expression="curious"
              scale={0.86}
              x={215}
              y={520 - (1 - s2In) * 28}
              gazeX={0.85}
            />
          </svg>
          <TagBadge text="Ada celah udara kosong" top={150} accent={PALETTE.fieldCyan} opacity={s2Alpha} />
        </div>
      )}

      {showS3 && (
        <div style={{ position: "absolute", inset: 0, opacity: s3Alpha }}>
          <TagBadge text="Medan Magnet (Visualisasi konseptual)" top={150} accent={PALETTE.fieldCyan} opacity={s3Alpha} />
          <div
            style={{
              position: "absolute",
              top: 222,
              left: 72,
              fontFamily: FONT,
              fontSize: 22,
              fontWeight: 500,
              color: PALETTE.textMuted,
              backgroundColor: "rgba(16, 20, 26, 0.72)",
              padding: "8px 16px",
              borderRadius: 8,
            }}
          >
            Garis hanya penunjuk arah &amp; kekuatan medan
          </div>
        </div>
      )}

      {showS4 && (
        <div style={{ position: "absolute", inset: 0, opacity: s4Alpha }}>
          <TagBadge text="Mikrostruktur Besi: Domain Magnetik" top={150} accent={PALETTE.fieldAmber} opacity={s4Alpha} />
          <div
            style={{
              position: "absolute",
              top: 222,
              left: 72,
              fontFamily: FONT,
              fontSize: 21,
              fontWeight: 500,
              color: PALETTE.textMuted,
              backgroundColor: "rgba(16, 20, 26, 0.76)",
              padding: "8px 16px",
              borderRadius: 8,
            }}
          >
            Visualisasi konseptual | Sumber: OpenStax &amp; Feynman
          </div>
        </div>
      )}

      {showS5 && (
        <div style={{ position: "absolute", inset: 0, opacity: s5Alpha }}>
          <TagBadge text="Pengaruh Medan Eksternal" top={150} accent={PALETTE.fieldCyan} opacity={s5Alpha} />
          <div
            style={{
              position: "absolute",
              top: 222,
              left: 72,
              fontFamily: FONT,
              fontSize: 22,
              fontWeight: 600,
              color: PALETTE.white,
              backgroundColor: "rgba(38, 59, 89, 0.85)",
              padding: "8px 18px",
              borderRadius: 8,
            }}
          >
            Domain searah membesar &amp; bergeser sejajar
          </div>
        </div>
      )}

      {showS6 && (
        <div style={{ position: "absolute", inset: 0, opacity: s6Alpha }}>
          <TagBadge text="Magnetisasi Induksi" top={150} accent={PALETTE.fieldAmber} opacity={s6Alpha} />
          <div
            style={{
              position: "absolute",
              top: 222,
              left: 72,
              fontFamily: FONT,
              fontSize: 22,
              fontWeight: 600,
              color: PALETTE.white,
              backgroundColor: "rgba(16, 20, 26, 0.82)",
              padding: "8px 16px",
              borderRadius: 8,
            }}
          >
            Kutub berlawanan + medan lebih kuat dekat magnet
          </div>
        </div>
      )}

      {showS7 && (
        <div style={{ position: "absolute", inset: 0, opacity: s7Alpha }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <SakuCharacter
              pose="explain"
              expression="explain"
              scale={0.78}
              x={186}
              y={378 - (1 - s7In) * 20}
              gazeX={0.9}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              top: 150,
              right: 72,
              width: 580,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              fontFamily: FONT,
            }}
          >
            <div style={{ padding: "12px 18px", borderRadius: 10, backgroundColor: "rgba(16, 20, 26, 0.88)", borderLeft: `5px solid ${PALETTE.fieldCyan}` }}>
              <div style={{ fontSize: 25, fontWeight: 700, color: PALETTE.white }}>Besi (Fe)</div>
              <div style={{ fontSize: 19, color: PALETTE.textMuted }}>Feromagnetik: domain sejajar, tertarik kuat</div>
            </div>
            <div style={{ padding: "12px 18px", borderRadius: 10, backgroundColor: "rgba(16, 20, 26, 0.88)", borderLeft: `5px solid ${PALETTE.copper}` }}>
              <div style={{ fontSize: 25, fontWeight: 700, color: PALETTE.white }}>Tembaga (Cu)</div>
              <div style={{ fontSize: 19, color: PALETTE.textMuted }}>Diamagnetik lemah: tanpa domain magnetik</div>
            </div>
            <div style={{ padding: "12px 18px", borderRadius: 10, backgroundColor: "rgba(16, 20, 26, 0.88)", borderLeft: `5px solid ${PALETTE.aluminum}` }}>
              <div style={{ fontSize: 25, fontWeight: 700, color: PALETTE.white }}>Aluminium (Al)</div>
              <div style={{ fontSize: 19, color: PALETTE.textMuted }}>Paramagnetik lemah: reaksi sangat kecil</div>
            </div>
          </div>
        </div>
      )}

      {showOutro && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(16, 20, 26, ${clamp(outroIn) * 0.56})`,
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <SakuCharacter
              pose="wave"
              expression="smile"
              scale={1.08}
              x={540}
              y={745 + (1 - outroIn) * 44}
              gazeX={0}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              top: 230,
              left: 84,
              right: 84,
              textAlign: "center",
              opacity: outroIn,
              transform: `translateY(${(1 - outroIn) * 18}px)`,
              fontFamily: FONT,
            }}
          >
            <div
              style={{
                fontSize: 78,
                fontWeight: 800,
                color: PALETTE.white,
                letterSpacing: "-0.025em",
                lineHeight: 1.05,
              }}
            >
              SakuSains
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 32,
                fontWeight: 600,
                color: PALETTE.fieldCyan,
                letterSpacing: "0.01em",
              }}
            >
              Kenali Dunia, Pahami Sains!
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
