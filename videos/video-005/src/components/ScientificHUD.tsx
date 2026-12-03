import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_FAMILY, PALETTE, smootherStep } from "../timeline";

export const ScientificHUD: React.FC = () => {
  const frame = useCurrentFrame();

  // Source badge text depending on active scientific scene
  let sourceLabel: string | null = null;
  let sourceAlpha = 0;

  if (frame >= 485 && frame <= 715) {
    sourceLabel = "Sumber: PeerJ, 2026 • Frontiers in Psychology, 2022";
    sourceAlpha =
      smootherStep(485, 502, frame) * (1 - smootherStep(698, 715, frame));
  } else if (frame >= 840 && frame <= 1268) {
    sourceLabel = "Visualisasi konseptual • Sumber: Frontiers in Psychiatry, 2026";
    sourceAlpha =
      smootherStep(840, 860, frame) * (1 - smootherStep(1250, 1268, frame));
  } else if (frame >= 1295 && frame <= 1418) {
    sourceLabel = "Sumber: Neurosci. Biobehav. Rev., 2017 • Human Nature, 2023";
    sourceAlpha =
      smootherStep(1295, 1312, frame) * (1 - smootherStep(1402, 1418, frame));
  }

  // Scene 5: 3 Conceptual Social-Cognitive Process Labels (f935 - f1270)
  const showBrainLabels = frame >= 925 && frame <= 1272;
  const brainLabelsExit = 1 - smootherStep(1252, 1272, frame);
  const brainNodes = [
    {
      title: "Pengamatan Tindakan",
      desc: "Memproses pola gerakan wajah orang lain",
      color: PALETTE.accentTeal,
      start: 930,
    },
    {
      title: "Perhatian Sosial",
      desc: "Fokus visual pada mata dan ekspresi",
      color: PALETTE.accentAmber,
      start: 978,
    },
    {
      title: "Respons Emosional",
      desc: "Kedekatan sosial dan konteks situasional",
      color: PALETTE.accentCoral,
      start: 1032,
    },
  ];

  // Scene 6: Empathy Myth-Busting Fact Card (f1290 - f1418)
  const showEmpathyCard = frame >= 1288 && frame <= 1422;
  const empathyAlpha =
    smootherStep(1288, 1306, frame) * (1 - smootherStep(1404, 1422, frame));

  // Scene 6: Closing Interactive Question Card (f1430 - f1555)
  const showClosingPrompt = frame >= 1430 && frame <= 1558;
  const closingAlpha =
    smootherStep(1430, 1448, frame) * (1 - smootherStep(1548, 1558, frame));

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 40 }}>
      {/* Scene 4 Top Header: Not a single button */}
      {frame >= 735 && frame <= 925 && (
        <div
          style={{
            position: "absolute",
            top: 132,
            left: 84,
            right: 84,
            display: "flex",
            justifyContent: "center",
            opacity:
              smootherStep(735, 754, frame) * (1 - smootherStep(905, 925, frame)),
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.84)",
              border: `1.5px solid ${PALETTE.accentTeal}`,
              borderRadius: 16,
              padding: "14px 26px",
              fontFamily: FONT_FAMILY,
              fontSize: 28,
              fontWeight: 800,
              color: PALETTE.textLight,
              textAlign: "center",
            }}
          >
            Bukan Satu Tombol Tunggal di Otak
          </div>
        </div>
      )}

      {/* Scene 5 Conceptual Network Legend */}
      {showBrainLabels && (
        <div
          style={{
            position: "absolute",
            top: 118,
            left: 84,
            right: 84,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: brainLabelsExit,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 22,
              fontWeight: 700,
              color: PALETTE.textMuted,
              letterSpacing: "0.08em",
              textAlign: "center",
              marginBottom: 2,
              opacity: smootherStep(926, 944, frame),
            }}
          >
            PROSES KOGNISI SOSIAL YANG BERINTERAKSI
          </div>
          {brainNodes.map((node) => {
            const p = smootherStep(node.start, node.start + 18, frame);
            const yOffset = interpolate(p, [0, 1], [18, 0]);
            return (
              <div
                key={node.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  backgroundColor: "rgba(15, 23, 42, 0.82)",
                  border: `1.5px solid ${node.color}`,
                  borderRadius: 16,
                  padding: "14px 22px",
                  opacity: p,
                  transform: `translateY(${yOffset}px)`,
                }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    backgroundColor: node.color,
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: 26,
                      fontWeight: 800,
                      color: PALETTE.textLight,
                    }}
                  >
                    {node.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontSize: 20,
                      fontWeight: 500,
                      color: PALETTE.textMuted,
                    }}
                  >
                    {node.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Scene 6 Empathy Fact Card */}
      {showEmpathyCard && (
        <div
          style={{
            position: "absolute",
            top: 148,
            left: 84,
            right: 84,
            opacity: empathyAlpha,
            transform: `translateY(${(1 - empathyAlpha) * 16}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.88)",
              border: `2px solid ${PALETTE.accentAmber}`,
              borderRadius: 20,
              padding: "22px 28px",
              textAlign: "center",
              boxShadow: "0 16px 36px rgba(0, 0, 0, 0.32)",
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 20,
                fontWeight: 700,
                color: PALETTE.accentAmber,
                letterSpacing: "0.1em",
                marginBottom: 8,
              }}
            >
              FAKTA ILMIAH
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 34,
                fontWeight: 900,
                color: PALETTE.textLight,
                lineHeight: 1.2,
              }}
            >
              Tidak ikut menguap ≠ Kurang empati
            </div>
          </div>
        </div>
      )}

      {/* Scene 6 Closing Interactive Prompt */}
      {showClosingPrompt && (
        <div
          style={{
            position: "absolute",
            top: 158,
            left: 84,
            right: 84,
            display: "flex",
            justifyContent: "center",
            opacity: closingAlpha,
            transform: `scale(${interpolate(closingAlpha, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(20, 28, 43, 0.9)",
              border: `2px solid ${PALETTE.accentAmber}`,
              borderRadius: 20,
              padding: "18px 30px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 30,
                fontWeight: 800,
                color: PALETTE.textLight,
              }}
            >
              Kamu ikut menguap juga?
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 21,
                fontWeight: 600,
                color: PALETTE.accentAmber,
                marginTop: 4,
              }}
            >
              SakuSains • Kenali Dunia, Pahami Sains
            </div>
          </div>
        </div>
      )}

      {/* Subtle Academic Source Citation (Safe Zone below subtitle) */}
      {sourceLabel && sourceAlpha > 0.01 && (
        <div
          style={{
            position: "absolute",
            bottom: 342,
            left: 84,
            right: 84,
            display: "flex",
            justifyContent: "center",
            opacity: sourceAlpha,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(11, 17, 30, 0.72)",
              color: PALETTE.textMuted,
              fontFamily: FONT_FAMILY,
              fontSize: 19,
              fontWeight: 600,
              padding: "7px 16px",
              borderRadius: 10,
              border: "1px solid rgba(255, 255, 255, 0.14)",
            }}
          >
            {sourceLabel}
          </div>
        </div>
      )}
    </div>
  );
};
