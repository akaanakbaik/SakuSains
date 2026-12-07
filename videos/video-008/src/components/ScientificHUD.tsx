import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { PALETTE, SCENES, lerp, smootherStep } from "../timeline";

const pillBase: React.CSSProperties = {
  fontFamily:
    "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
  borderRadius: 14,
  padding: "10px 18px",
  backgroundColor: "rgba(17, 24, 39, 0.82)",
  border: "1.5px solid rgba(255, 255, 255, 0.16)",
  color: PALETTE.white,
  fontSize: 24,
  fontWeight: 700,
};

export const ScientificHUD: React.FC = () => {
  const frame = useCurrentFrame();

  const sourceCredit =
    frame >= SCENES.s3Start && frame < SCENES.s5Start
      ? "Sumber: Li et al. (Cell, 2021) / NCBI"
      : frame >= SCENES.s5Start && frame < SCENES.s6Start
        ? "Sumber: Bourouiba Lab (MIT) / J. Fluid Mech."
        : null;

  const s5Raw =
    frame >= SCENES.s5Start && frame < SCENES.s5End
      ? (frame - SCENES.s5Start) / (SCENES.s5End - SCENES.s5Start)
      : 0;

  const phaseIdx = s5Raw < 0.36 ? 0 : s5Raw < 0.58 ? 1 : 2;
  const phases = [
    { num: "1", label: "Tarik Napas" },
    { num: "2", label: "Tekanan Tinggi" },
    { num: "3", label: "Semburan Cepat" },
  ];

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
            color: PALETTE.reflexBright,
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
            inset: 0,
            opacity: Math.min(
              smootherStep((frame - SCENES.s3Start) / 14),
              smootherStep((SCENES.s3End - frame) / 10)
            ),
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 180,
              left: 64,
              ...pillBase,
              borderColor: "rgba(253, 224, 71, 0.45)",
            }}
          >
            <span style={{ color: PALETTE.reflexBright }}>Partikel Iritan</span>
            <div style={{ fontSize: 18, color: PALETTE.mutedText, fontWeight: 500 }}>
              Debu & serbuk sari
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 180,
              right: 64,
              width: 112,
              height: 112,
              borderRadius: 16,
              overflow: "hidden",
              border: "2px solid rgba(253, 224, 71, 0.6)",
            }}
          >
            <Img
              src={staticFile("media/photo_dandelion_pollen_pixabay_331701.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              top: 1125,
              left: 64,
              right: 64,
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
              opacity: smootherStep((frame - (SCENES.s3Start + 36)) / 16),
            }}
          >
            <div style={{ ...pillBase, flex: 1, textAlign: "center" }}>
              <span style={{ color: PALETTE.mucosaRose }}>Mukosa & Silia</span>
            </div>
            <div style={{ ...pillBase, flex: 1, textAlign: "center" }}>
              <span style={{ color: PALETTE.reflexBright }}>Saraf Trigeminal</span>
            </div>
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
              top: 175,
              left: 64,
              right: 64,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div style={{ ...pillBase, fontSize: 27, color: PALETTE.reflexBright }}>
              Jalur Saraf Trigeminal ke Batang Otak
            </div>
            <div
              style={{
                fontFamily:
                  "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
                fontSize: 19,
                color: PALETTE.mutedText,
                backgroundColor: "rgba(17, 24, 39, 0.72)",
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
              top: 1125,
              left: 64,
              right: 64,
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ ...pillBase, flex: 1, textAlign: "center" }}>
              <span style={{ color: PALETTE.reflexBright }}>Saraf Trigeminal</span>
              <div style={{ fontSize: 18, color: PALETTE.mutedText, fontWeight: 500 }}>
                Sensorik Rongga Hidung
              </div>
            </div>
            <div style={{ ...pillBase, flex: 1, textAlign: "center" }}>
              <span style={{ color: PALETTE.mucosaRose }}>Medula Batang Otak</span>
              <div style={{ fontSize: 18, color: PALETTE.mutedText, fontWeight: 500 }}>
                Pusat Refleks Bersin
              </div>
            </div>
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
              justifyContent: "center",
              gap: 12,
            }}
          >
            {phases.map((p, i) => {
              const active = i === phaseIdx;
              return (
                <div
                  key={p.num}
                  style={{
                    ...pillBase,
                    flex: 1,
                    textAlign: "center",
                    fontSize: 21,
                    padding: "10px 12px",
                    borderColor: active
                      ? "rgba(253, 224, 71, 0.9)"
                      : "rgba(255, 255, 255, 0.14)",
                    color: active ? PALETTE.reflexBright : PALETTE.mutedText,
                    transform: active ? "scale(1.04)" : "scale(0.96)",
                  }}
                >
                  {p.num}. {p.label}
                </div>
              );
            })}
          </div>

          <div
            style={{
              position: "absolute",
              top: 1120,
              left: 64,
              right: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ ...pillBase, flex: 1, fontSize: 21, textAlign: "center" }}>
              {phaseIdx === 0
                ? "Paru mengembang & diafragma turun"
                : phaseIdx === 1
                  ? "Glotis menutup rapat, tekanan udara melonjak"
                  : "Glotis terbuka mendadak, iritan terlempar keluar"}
            </div>
            <div
              style={{
                width: 102,
                height: 102,
                borderRadius: 16,
                overflow: "hidden",
                border: "2px solid rgba(255,255,255,0.25)",
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile("media/photo_sneeze_portrait_pixabay_18656.jpg")}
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

      {frame >= SCENES.s6Start ? (
        <div
          style={{
            position: "absolute",
            top: 205,
            left: 64,
            right: 64,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            opacity: smootherStep((frame - SCENES.s6Start) / 14),
            transform: `translateY(${lerp(18, 0, smootherStep((frame - SCENES.s6Start) / 16))}px)`,
          }}
        >
          {frame < 1392 ? (
            <div
              style={{
                ...pillBase,
                backgroundColor: "rgba(38, 59, 89, 0.92)",
                fontSize: 26,
                padding: "12px 26px",
                textAlign: "center",
              }}
            >
              {frame < 1288
                ? "Jangan ditahan: tutup dengan tisu atau siku"
                : "Refleks Bersin Fotik: pernah bersin kena cahaya?"}
            </div>
          ) : (
            <>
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
                  backgroundColor: "rgba(255, 255, 255, 0.84)",
                  border: "1.5px solid rgba(38, 59, 89, 0.2)",
                }}
              >
                Kenali Dunia, Pahami Sains!
              </div>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
};
