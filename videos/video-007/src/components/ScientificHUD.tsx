import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { PALETTE, SCENES, lerp, smootherStep } from "../timeline";

const TASTES = [
  { label: "Manis", color: "#F59E0B" },
  { label: "Asin", color: "#38BDF8" },
  { label: "Asam", color: "#A3E635" },
  { label: "Pahit", color: "#C084FC" },
  { label: "Umami", color: "#FB7185" },
];

const pillBase: React.CSSProperties = {
  fontFamily:
    "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
  borderRadius: 14,
  padding: "10px 18px",
  backgroundColor: "rgba(17, 24, 39, 0.82)",
  border: "1.5px solid rgba(255, 255, 255, 0.16)",
  color: PALETTE.white,
  fontSize: 25,
  fontWeight: 700,
};

export const ScientificHUD: React.FC = () => {
  const frame = useCurrentFrame();

  const sourceCredit =
    frame >= SCENES.s3Start && frame < SCENES.s4End
      ? "Sumber: NCBI Bookshelf / NIDCD NIH"
      : frame >= SCENES.s5Start && frame < SCENES.s6End
        ? "Sumber: Shepherd (Nature, 2006) & Small (2005)"
        : null;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 78,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            padding: "8px 16px",
            borderRadius: 10,
            backgroundColor: "rgba(17, 24, 39, 0.72)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            color: PALETTE.aromaBright,
            fontFamily:
              "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.02em",
          }}
        >
          SakuSains
        </div>
        {sourceCredit ? (
          <div
            style={{
              padding: "6px 14px",
              borderRadius: 8,
              backgroundColor: "rgba(17, 24, 39, 0.68)",
              color: PALETTE.mutedText,
              fontFamily:
                "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            {sourceCredit}
          </div>
        ) : null}
      </div>

      {frame >= SCENES.s3Start && frame < SCENES.s3End ? (
        <div
          style={{
            position: "absolute",
            top: 175,
            left: 64,
            right: 64,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            opacity: Math.min(
              smootherStep((frame - SCENES.s3Start) / 14),
              smootherStep((SCENES.s3End - frame) / 10)
            ),
          }}
        >
          <div
            style={{
              ...pillBase,
              fontSize: 28,
              color: PALETTE.aromaBright,
              padding: "10px 24px",
            }}
          >
            5 Rasa Dasar di Kuncup Pengecap
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 12,
              maxWidth: 880,
            }}
          >
            {TASTES.map((t, i) => {
              const enter = smootherStep(
                (frame - (SCENES.s3Start + 16 + i * 10)) / 14
              );
              return (
                <div
                  key={t.label}
                  style={{
                    ...pillBase,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    opacity: enter,
                    transform: `translateY(${lerp(18, 0, enter)}px) scale(${lerp(0.92, 1, enter)})`,
                  }}
                >
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 999,
                      backgroundColor: t.color,
                      display: "inline-block",
                    }}
                  />
                  {t.label}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {frame >= SCENES.s4Start && frame < SCENES.s4End ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: Math.min(
              smootherStep((frame - SCENES.s4Start) / 14),
              smootherStep((SCENES.s4End - frame) / 10)
            ),
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 185,
              left: 64,
              ...pillBase,
              borderColor: "rgba(253, 224, 71, 0.45)",
            }}
          >
            <span style={{ color: PALETTE.aromaBright }}>Epitel Olfaktori</span>
            <div style={{ fontSize: 19, color: PALETTE.mutedText, fontWeight: 500 }}>
              Reseptor Penciuman
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 520,
              right: 64,
              ...pillBase,
              opacity: smootherStep((frame - (SCENES.s4Start + 30)) / 16),
            }}
          >
            <span style={{ color: PALETTE.aromaGold }}>Jalur Retronasal</span>
            <div style={{ fontSize: 19, color: PALETTE.mutedText, fontWeight: 500 }}>
              Aroma naik dari belakang mulut
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 1060,
              left: 64,
              ...pillBase,
              opacity: smootherStep((frame - (SCENES.s4Start + 12)) / 14),
            }}
          >
            Rongga Mulut
          </div>
        </div>
      ) : null}

      {frame >= SCENES.s5Start && frame < SCENES.s5End ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: Math.min(
              smootherStep((frame - SCENES.s5Start) / 14),
              smootherStep((SCENES.s5End - frame) / 10)
            ),
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 175,
              left: 64,
              right: 64,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                ...pillBase,
                fontSize: 28,
                color: PALETTE.aromaBright,
              }}
            >
              Integrasi Cita Rasa di Otak (OFC)
            </div>
            <div
              style={{
                fontFamily:
                  "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
                fontSize: 19,
                color: PALETTE.mutedText,
                backgroundColor: "rgba(17, 24, 39, 0.7)",
                padding: "4px 14px",
                borderRadius: 8,
              }}
            >
              Visualisasi konseptual
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 1120,
              left: 64,
              right: 64,
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ ...pillBase, flex: 1, textAlign: "center" }}>
              <span style={{ color: PALETTE.tissueRose }}>Sinyal Lidah</span>
              <div style={{ fontSize: 19, color: PALETTE.mutedText, fontWeight: 500 }}>
                5 Rasa Dasar
              </div>
            </div>
            <div style={{ ...pillBase, flex: 1, textAlign: "center" }}>
              <span style={{ color: PALETTE.aromaBright }}>Sinyal Hidung</span>
              <div style={{ fontSize: 19, color: PALETTE.mutedText, fontWeight: 500 }}>
                Aroma Retronasal
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {frame >= SCENES.s6Start && frame < SCENES.s6End ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: Math.min(
              smootherStep((frame - SCENES.s6Start) / 14),
              smootherStep((SCENES.s6End - frame) / 10)
            ),
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 175,
              left: 64,
              right: 64,
              display: "flex",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div
              style={{
                ...pillBase,
                flex: 1,
                textAlign: "center",
                borderColor: "rgba(253, 224, 71, 0.5)",
              }}
            >
              <div style={{ color: PALETTE.aromaBright }}>Hidung Normal</div>
              <div style={{ fontSize: 19, color: PALETTE.mutedText, fontWeight: 500 }}>
                Aroma lolos + Rasa aktif
              </div>
            </div>
            <div
              style={{
                ...pillBase,
                flex: 1,
                textAlign: "center",
                borderColor: "rgba(122, 168, 153, 0.65)",
              }}
            >
              <div style={{ color: PALETTE.mucusSage }}>Hidung Tersumbat</div>
              <div style={{ fontSize: 19, color: PALETTE.mutedText, fontWeight: 500 }}>
                Aroma terhalang lendir
              </div>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 1125,
              left: 64,
              right: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div
              style={{
                ...pillBase,
                flex: 1,
                fontSize: 22,
                textAlign: "center",
                borderColor: "rgba(217, 120, 117, 0.55)",
              }}
            >
              Lidah tetap merasakan rasa dasar, namun aroma berkurang
            </div>
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: 16,
                overflow: "hidden",
                border: "2px solid rgba(255,255,255,0.25)",
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile("media/photo_congested_nose_pixabay_698964.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 25%",
                }}
              />
            </div>
          </div>
        </div>
      ) : null}

      {frame >= SCENES.s7Start ? (
        <div
          style={{
            position: "absolute",
            top: 215,
            left: 64,
            right: 64,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: smootherStep((frame - SCENES.s7Start) / 14),
            transform: `translateY(${lerp(18, 0, smootherStep((frame - SCENES.s7Start) / 16))}px)`,
          }}
        >
          <div
            style={{
              fontFamily:
                "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
              fontSize: 64,
              fontWeight: 800,
              color: PALETTE.inkDark,
              letterSpacing: "-0.02em",
            }}
          >
            SakuSains
          </div>
          <div
            style={{
              fontFamily:
                "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
              fontSize: 30,
              fontWeight: 700,
              color: PALETTE.sakuShirt,
              padding: "8px 22px",
              borderRadius: 12,
              backgroundColor: "rgba(255, 255, 255, 0.82)",
              border: "1.5px solid rgba(38, 59, 89, 0.2)",
            }}
          >
            Kenali Dunia, Pahami Sains!
          </div>
        </div>
      ) : null}
    </div>
  );
};
