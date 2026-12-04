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
      {frame >= 16 && frame < 152 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 72,
            opacity: smootherStep(16, 34, frame) * (1 - smootherStep(136, 152, frame)),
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

      {frame >= 170 && frame < 342 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 72,
            opacity: smootherStep(170, 190, frame) * (1 - smootherStep(322, 342, frame)),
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

      {frame >= 348 && frame < 684 && (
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
              pose={frame < 540 ? "explain" : "point"}
              expression={frame < 540 ? "curious" : "smile"}
              gazeX={frame < 540 ? 0 : 0.25}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              top: 185,
              left: 84,
              right: 84,
              opacity: smootherStep(362, 385, frame) * (1 - smootherStep(662, 684, frame)),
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
            opacity={smootherStep(370, 392, frame) * (1 - smootherStep(662, 684, frame))}
          />
        </>
      )}

      {frame >= 684 && frame < 852 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 145,
              left: 72,
              opacity: smootherStep(692, 712, frame) * (1 - smootherStep(836, 852, frame)),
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
            opacity={smootherStep(704, 724, frame) * (1 - smootherStep(836, 852, frame))}
          />
          <AnatomyTag
            x={80}
            y={710}
            label="Dermis"
            accent={PALETTE.skinDermis}
            opacity={smootherStep(722, 742, frame) * (1 - smootherStep(836, 852, frame))}
          />
          <AnatomyTag
            x={640}
            y={560}
            label="Folikel Rambut"
            accent={PALETTE.textLight}
            opacity={smootherStep(740, 760, frame) * (1 - smootherStep(836, 852, frame))}
          />
          <AnatomyTag
            x={72}
            y={940}
            label="Otot Polos Arrector Pili"
            accent={PALETTE.muscleActive}
            opacity={smootherStep(768, 790, frame) * (1 - smootherStep(836, 852, frame))}
          />
          <SourceCredit
            text="Sumber: NCBI Bookshelf"
            opacity={smootherStep(696, 716, frame) * (1 - smootherStep(836, 852, frame))}
          />
        </>
      )}

      {frame >= 852 && frame < 1137 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 140,
              left: 72,
              opacity: smootherStep(860, 880, frame) * (1 - smootherStep(1118, 1137, frame)),
              fontFamily: FONT_STACK,
            }}
          >
            <div style={{ color: PALETTE.amberSoft, fontSize: 22, fontWeight: 700, letterSpacing: 1.2 }}>
              VISUALISASI KONSEPTUAL
            </div>
            <div style={{ color: PALETTE.textLight, fontSize: 40, fontWeight: 800, marginTop: 4 }}>
              {frame < 965 ? "1. Sinyal Saraf Simpatik" : "2. Kontraksi Arrector Pili"}
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 280,
              left: 72,
              opacity: smootherStep(872, 895, frame) * (1 - smootherStep(1118, 1137, frame)),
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
                backgroundColor: frame < 972 ? PALETTE.amber : "rgba(19, 26, 38, 0.72)",
                color: frame < 972 ? "#131A26" : PALETTE.textMuted,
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
                backgroundColor: frame >= 972 ? PALETTE.muscleActive : "rgba(19, 26, 38, 0.72)",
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
            opacity={smootherStep(876, 898, frame) * (1 - smootherStep(1118, 1137, frame))}
          />
          <AnatomyTag
            x={575}
            y={470}
            label="Tonjolan Kulit"
            accent={PALETTE.skinWarm}
            opacity={smootherStep(1002, 1026, frame) * (1 - smootherStep(1118, 1137, frame))}
          />
          <SourceCredit
            text="Sumber: NCBI Bookshelf"
            opacity={smootherStep(860, 880, frame) * (1 - smootherStep(1118, 1137, frame))}
          />
        </>
      )}

      {frame >= 1137 && frame < 1428 && (
        <>
          {frame >= 1290 && (
            <div
              style={{
                position: "absolute",
                top: 175,
                left: 64,
                right: 64,
                display: "flex",
                justifyContent: "space-between",
                opacity: smootherStep(1300, 1320, frame) * (1 - smootherStep(1408, 1428, frame)),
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
            opacity={smootherStep(1152, 1172, frame) * (1 - smootherStep(1408, 1428, frame))}
          />
        </>
      )}

      {frame >= 1428 && (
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
              opacity: smootherStep(1440, 1462, frame),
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
