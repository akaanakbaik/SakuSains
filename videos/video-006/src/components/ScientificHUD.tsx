import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, lerp, smootherStep } from "../timeline";
import { SakuCharacter } from "./SakuCharacter";

const FONT_STACK = "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif";

const SourceCredit: React.FC<{ text: string; opacity: number }> = ({ text, opacity }) => {
  if (opacity <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        top: 84,
        right: 64,
        opacity,
        backgroundColor: "rgba(19, 26, 38, 0.78)",
        border: "1px solid rgba(248, 250, 252, 0.22)",
        borderRadius: 10,
        padding: "10px 18px",
        color: PALETTE.textMuted,
        fontFamily: FONT_STACK,
        fontSize: 22,
        fontWeight: 600,
        letterSpacing: 0.2,
      }}
    >
      {text}
    </div>
  );
};

const AnatomyTag: React.FC<{
  x: number;
  y: number;
  label: string;
  accent?: string;
  opacity: number;
}> = ({ x, y, label, accent = PALETTE.textLight, opacity }) => {
  if (opacity <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        transform: `translateY(${lerp(12, 0, opacity)}px)`,
        backgroundColor: "rgba(19, 26, 38, 0.86)",
        border: `2px solid ${accent}`,
        borderRadius: 12,
        padding: "10px 18px",
        color: PALETTE.textLight,
        fontFamily: FONT_STACK,
        fontSize: 26,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};

export const ScientificHUD: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {frame >= 20 && frame < 175 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 72,
            opacity: smootherStep(20, 40, frame) * (1 - smootherStep(155, 175, frame)),
            backgroundColor: "rgba(19, 26, 38, 0.82)",
            borderLeft: `6px solid ${PALETTE.iceBlue}`,
            borderRadius: 12,
            padding: "16px 26px",
            fontFamily: FONT_STACK,
          }}
        >
          <div style={{ color: PALETTE.iceBlue, fontSize: 22, fontWeight: 700, letterSpacing: 1.2 }}>
            RESPONS FISIK NYATA
          </div>
          <div style={{ color: PALETTE.textLight, fontSize: 38, fontWeight: 800, marginTop: 4 }}>
            Piloereksi (Merinding)
          </div>
        </div>
      )}

      {frame >= 198 && frame < 375 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 72,
            opacity: smootherStep(198, 220, frame) * (1 - smootherStep(355, 375, frame)),
            backgroundColor: "rgba(19, 26, 38, 0.82)",
            borderLeft: `6px solid ${PALETTE.amber}`,
            borderRadius: 12,
            padding: "16px 26px",
            fontFamily: FONT_STACK,
          }}
        >
          <div style={{ color: PALETTE.amberSoft, fontSize: 22, fontWeight: 700, letterSpacing: 1.2 }}>
            SENSASI EMOSIONAL
          </div>
          <div style={{ color: PALETTE.textLight, fontSize: 36, fontWeight: 800, marginTop: 4 }}>
            Dingin vs Musik: Selalu Sama?
          </div>
        </div>
      )}

      {frame >= 390 && frame < 585 && (
        <>
          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0 }}
          >
            <SakuCharacter
              x={540}
              y={965}
              scale={1.42}
              pose={frame < 495 ? "explain" : "point"}
              expression={frame < 495 ? "curious" : "smile"}
              gazeX={frame < 495 ? 0 : 0.25}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              top: 185,
              left: 84,
              right: 84,
              opacity: smootherStep(405, 428, frame) * (1 - smootherStep(565, 585, frame)),
              backgroundColor: "rgba(19, 26, 38, 0.92)",
              borderRadius: 18,
              border: `2px solid ${PALETTE.amber}`,
              padding: "24px 30px",
              fontFamily: FONT_STACK,
              textAlign: "center",
            }}
          >
            <div style={{ color: PALETTE.amberSoft, fontSize: 24, fontWeight: 700, letterSpacing: 1 }}>
              FAKTA RISET PSIKOFISIOLOGI
            </div>
            <div style={{ color: PALETTE.textLight, fontSize: 36, fontWeight: 800, marginTop: 8 }}>
              Merinding Emosi ≠ Selalu Kulit Berbintil
            </div>
          </div>
          <SourceCredit
            text="Sumber: PLoS ONE, 2024"
            opacity={smootherStep(415, 435, frame) * (1 - smootherStep(565, 585, frame))}
          />
        </>
      )}

      {frame >= 585 && frame < 930 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 145,
              left: 72,
              opacity: smootherStep(595, 620, frame) * (1 - smootherStep(910, 930, frame)),
              fontFamily: FONT_STACK,
            }}
          >
            <div style={{ color: PALETTE.amberSoft, fontSize: 24, fontWeight: 700, letterSpacing: 1.4 }}>
              ANATOMI LAPISAN KULIT
            </div>
            <div style={{ color: PALETTE.textLight, fontSize: 44, fontWeight: 800, marginTop: 4 }}>
              Unit Folikel Rambut
            </div>
          </div>
          <AnatomyTag
            x={80}
            y={470}
            label="Epidermis"
            accent={PALETTE.skinWarm}
            opacity={smootherStep(630, 655, frame) * (1 - smootherStep(910, 930, frame))}
          />
          <AnatomyTag
            x={80}
            y={710}
            label="Dermis"
            accent={PALETTE.skinDermis}
            opacity={smootherStep(670, 695, frame) * (1 - smootherStep(910, 930, frame))}
          />
          <AnatomyTag
            x={640}
            y={560}
            label="Folikel Rambut"
            accent={PALETTE.textLight}
            opacity={smootherStep(710, 735, frame) * (1 - smootherStep(910, 930, frame))}
          />
          <AnatomyTag
            x={72}
            y={940}
            label="Otot Polos Arrector Pili"
            accent={PALETTE.muscleActive}
            opacity={smootherStep(760, 790, frame) * (1 - smootherStep(910, 930, frame))}
          />
          <SourceCredit
            text="Sumber: NCBI Bookshelf"
            opacity={smootherStep(610, 635, frame) * (1 - smootherStep(910, 930, frame))}
          />
        </>
      )}

      {frame >= 930 && frame < 1215 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 140,
              left: 72,
              opacity: smootherStep(938, 960, frame) * (1 - smootherStep(1195, 1215, frame)),
              fontFamily: FONT_STACK,
            }}
          >
            <div style={{ color: PALETTE.amberSoft, fontSize: 22, fontWeight: 700, letterSpacing: 1.2 }}>
              VISUALISASI KONSEPTUAL
            </div>
            <div style={{ color: PALETTE.textLight, fontSize: 40, fontWeight: 800, marginTop: 4 }}>
              {frame < 1045 ? "1. Sinyal Saraf Simpatik" : "2. Kontraksi Arrector Pili"}
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 280,
              left: 72,
              opacity: smootherStep(955, 980, frame) * (1 - smootherStep(1195, 1215, frame)),
              display: "flex",
              gap: 14,
              fontFamily: FONT_STACK,
            }}
          >
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 10,
                fontSize: 24,
                fontWeight: 700,
                backgroundColor: frame < 1060 ? PALETTE.amber : "rgba(19, 26, 38, 0.72)",
                color: frame < 1060 ? "#131A26" : PALETTE.textMuted,
                border: "1px solid rgba(248, 250, 252, 0.2)",
              }}
            >
              SEBELUM: Rileks
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 10,
                fontSize: 24,
                fontWeight: 700,
                backgroundColor: frame >= 1060 ? PALETTE.muscleActive : "rgba(19, 26, 38, 0.72)",
                color: PALETTE.textLight,
                border: "1px solid rgba(248, 250, 252, 0.2)",
              }}
            >
              SESUDAH: Rambut Berdiri
            </div>
          </div>

          <AnatomyTag
            x={72}
            y={940}
            label="Saraf Simpatik (Konseptual)"
            accent={PALETTE.amber}
            opacity={smootherStep(965, 990, frame) * (1 - smootherStep(1195, 1215, frame))}
          />
          <AnatomyTag
            x={575}
            y={470}
            label="Tonjolan Kulit"
            accent={PALETTE.skinWarm}
            opacity={smootherStep(1085, 1110, frame) * (1 - smootherStep(1195, 1215, frame))}
          />
          <SourceCredit
            text="Sumber: NCBI Bookshelf"
            opacity={smootherStep(940, 960, frame) * (1 - smootherStep(1195, 1215, frame))}
          />
        </>
      )}

      {frame >= 1215 && frame < 1470 && (
        <>
          {frame >= 1335 && (
            <div
              style={{
                position: "absolute",
                top: 175,
                left: 64,
                right: 64,
                display: "flex",
                justifyContent: "space-between",
                opacity: smootherStep(1345, 1368, frame) * (1 - smootherStep(1450, 1470, frame)),
                fontFamily: FONT_STACK,
              }}
            >
              <div
                style={{
                  width: "46%",
                  backgroundColor: "rgba(19, 26, 38, 0.88)",
                  borderTop: `5px solid ${PALETTE.amber}`,
                  borderRadius: 14,
                  padding: "18px 20px",
                }}
              >
                <div style={{ color: PALETTE.amberSoft, fontSize: 22, fontWeight: 700 }}>MAMALIA BERBULU</div>
                <div style={{ color: PALETTE.textLight, fontSize: 28, fontWeight: 800, marginTop: 6 }}>
                  Menahan Udara Hangat
                </div>
              </div>
              <div
                style={{
                  width: "46%",
                  backgroundColor: "rgba(19, 26, 38, 0.88)",
                  borderTop: `5px solid ${PALETTE.iceBlue}`,
                  borderRadius: 14,
                  padding: "18px 20px",
                }}
              >
                <div style={{ color: PALETTE.iceBlue, fontSize: 22, fontWeight: 700 }}>KULIT MANUSIA</div>
                <div style={{ color: PALETTE.textLight, fontSize: 28, fontWeight: 800, marginTop: 6 }}>
                  Rambut Jarang, Efek Kecil
                </div>
              </div>
            </div>
          )}
          <SourceCredit
            text="Sumber: Int. J. Psychophysiol., 2022"
            opacity={smootherStep(1235, 1255, frame) * (1 - smootherStep(1450, 1470, frame))}
          />
        </>
      )}

      {frame >= 1470 && (
        <>
          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0 }}
          >
            <SakuCharacter
              x={540}
              y={965}
              scale={1.42}
              pose="welcome"
              expression="smile"
              gazeX={0}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              top: 190,
              left: 84,
              right: 84,
              opacity: smootherStep(1480, 1502, frame),
              backgroundColor: "rgba(19, 26, 38, 0.92)",
              borderRadius: 18,
              border: `2px solid ${PALETTE.amber}`,
              padding: "24px 30px",
              fontFamily: FONT_STACK,
              textAlign: "center",
            }}
          >
            <div style={{ color: PALETTE.amberSoft, fontSize: 24, fontWeight: 800, letterSpacing: 1.6 }}>
              SAKUSAINS
            </div>
            <div style={{ color: PALETTE.textLight, fontSize: 38, fontWeight: 800, marginTop: 6 }}>
              Kenali Dunia, Pahami Sains
            </div>
          </div>
        </>
      )}
    </div>
  );
};
