import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SakuCharacter } from "./SakuCharacter";
import { LeaderCallout, PeelingAngleGauge, ScaleIndicator } from "../diagrams/GeckoDiagrams";
import { PALETTE, SCENES, clamp, easeOutCubic, evalEase, smootherStep } from "../timeline";

const FONT = "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif";

const shotAlpha = (frame: number, start: number, end: number, fade = 14): number => {
  if (frame < start || frame > end) return 0;
  return Math.min(smootherStep((frame - start) / fade), smootherStep((end - frame) / fade));
};

export const ScientificOverlay2D: React.FC = () => {
  const frame = useCurrentFrame();

  const s1Alpha = shotAlpha(frame, 8, SCENES.s1End - 4, 12);
  const s2Alpha = shotAlpha(frame, SCENES.s2Start + 4, SCENES.s2End - 6, 14);
  const s3Alpha = shotAlpha(frame, SCENES.s3Start + 6, SCENES.s3End - 6, 14);
  const s4Alpha = shotAlpha(frame, SCENES.s4Start + 6, SCENES.s4End - 6, 14);
  const s5Alpha = shotAlpha(frame, SCENES.s5Start + 6, SCENES.s5End - 6, 14);
  const s6Alpha = shotAlpha(frame, SCENES.s6Start + 6, SCENES.s6End - 6, 14);
  const s7Alpha = shotAlpha(frame, SCENES.s7Start + 6, SCENES.s7End - 6, 14);
  const s8Alpha = shotAlpha(frame, SCENES.s8Start + 8, SCENES.s8End, 14);

  const inMicro = frame >= SCENES.s3Start && frame <= SCENES.s7End;
  const microBadgeAlpha = inMicro
    ? Math.min(
        smootherStep((frame - SCENES.s3Start) / 14),
        smootherStep((SCENES.s7End - frame) / 14)
      )
    : 0;

  const s7Local = clamp((frame - SCENES.s7Start - 105) / 215, 0, 1);
  const peelAngle = 14 + evalEase(easeOutCubic, s7Local) * 44;

  const countProg = clamp((frame - SCENES.s6Start - 45) / 210, 0, 1);
  const countMillions = (countProg * 6.5).toFixed(1);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", fontFamily: FONT }}>
      {microBadgeAlpha > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 90,
            left: 68,
            opacity: microBadgeAlpha,
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: 10,
              backgroundColor: "rgba(16, 20, 26, 0.84)",
              border: "1.5px solid rgba(226, 168, 75, 0.52)",
              fontSize: 22,
              fontWeight: 700,
              color: PALETTE.sandstone,
              width: "fit-content",
            }}
          >
            Rekonstruksi Ilmiah 3D
          </div>
          <div style={{ fontSize: 19, fontWeight: 600, color: "rgba(244,244,242,0.78)" }}>
            Sumber: Autumn et al. (2000, 2002, 2006)
          </div>
        </div>
      ) : null}

      {s1Alpha > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 155,
            left: 72,
            right: 72,
            opacity: s1Alpha,
            transform: `translateY(${(1 - s1Alpha) * 18}px)`,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              color: PALETTE.white,
              letterSpacing: "-0.02em",
              textShadow: "0 4px 20px rgba(0,0,0,0.45)",
            }}
          >
            Berjalan Terbalik
          </div>
          <div
            style={{
              fontSize: 38,
              fontWeight: 700,
              color: PALETTE.keratinAmber,
              marginTop: 8,
              textShadow: "0 3px 14px rgba(0,0,0,0.5)",
            }}
          >
            Kok cicak tidak jatuh?
          </div>
        </div>
      ) : null}

      {s2Alpha > 0.01 ? (
        <AbsoluteFill style={{ opacity: s2Alpha }}>
          <div
            style={{
              position: "absolute",
              top: 185,
              left: 72,
              right: 72,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div
              style={{
                padding: "18px 26px",
                borderRadius: 16,
                backgroundColor: "rgba(16, 20, 26, 0.88)",
                border: "1.5px solid rgba(244,244,242,0.22)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 34, fontWeight: 800, color: PALETTE.white }}>Lem Cair?</span>
              <span style={{ fontSize: 30, fontWeight: 800, color: "#D6806B" }}>BUKAN</span>
            </div>
            <div
              style={{
                padding: "18px 26px",
                borderRadius: 16,
                backgroundColor: "rgba(16, 20, 26, 0.88)",
                border: "1.5px solid rgba(244,244,242,0.22)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 34, fontWeight: 800, color: PALETTE.white }}>Alat Pengisap?</span>
              <span style={{ fontSize: 30, fontWeight: 800, color: "#D6806B" }}>BUKAN</span>
            </div>
          </div>

          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <SakuCharacter pose="explain" expression="curious" scale={1.12} x={250} y={1020} gazeX={0.5} />
          </svg>
        </AbsoluteFill>
      ) : null}

      {s3Alpha > 0.01 ? (
        <AbsoluteFill style={{ opacity: s3Alpha }}>
          <ScaleIndicator label="~1 cm → ~500 µm" barWidth={170} opacity={s3Alpha} />
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <LeaderCallout
              x1={600}
              y1={760}
              x2={980}
              y2={370}
              label="Lamellae"
              sublabel="Bantalan berlapis V-chevron"
              progress={(frame - SCENES.s3Start - 45) / 36}
              align="right"
            />
          </svg>
        </AbsoluteFill>
      ) : null}

      {s4Alpha > 0.01 ? (
        <AbsoluteFill style={{ opacity: s4Alpha }}>
          <ScaleIndicator label="~100 µm → ~5 µm" barWidth={150} opacity={s4Alpha} />
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <LeaderCallout
              x1={520}
              y1={840}
              x2={68}
              y2={380}
              label="Setae"
              sublabel="β-keratin, ~14.400/mm² (Gekko gecko)"
              progress={(frame - SCENES.s4Start - 42) / 36}
              align="left"
            />
          </svg>
        </AbsoluteFill>
      ) : null}

      {s5Alpha > 0.01 ? (
        <AbsoluteFill style={{ opacity: s5Alpha }}>
          <ScaleIndicator label="~200 nm" barWidth={130} opacity={s5Alpha} />
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <LeaderCallout
              x1={520}
              y1={1315}
              x2={68}
              y2={420}
              label="Spatulae"
              sublabel="Ratusan ujung pipih per seta"
              progress={(frame - SCENES.s5Start - 50) / 36}
              align="left"
            />
          </svg>
        </AbsoluteFill>
      ) : null}

      {s6Alpha > 0.01 ? (
        <AbsoluteFill style={{ opacity: s6Alpha }}>
          <ScaleIndicator label="< 1 nm" barWidth={110} opacity={s6Alpha} />
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 68,
              right: 68,
              padding: "20px 26px",
              borderRadius: 18,
              backgroundColor: "rgba(16, 20, 26, 0.88)",
              border: "1.5px solid rgba(122, 166, 194, 0.55)",
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 800, color: PALETTE.white }}>
              Gaya van der Waals
            </div>
            <div style={{ fontSize: 23, fontWeight: 600, color: PALETTE.sandstone, marginTop: 4 }}>
              Adhesi kering antarmolekul (bukan lem / bukan tali)
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 14 }}>
              <span style={{ fontSize: 42, fontWeight: 800, color: PALETTE.keratinAmber }}>
                ~{countMillions} juta
              </span>
              <span style={{ fontSize: 22, fontWeight: 600, color: PALETTE.white }}>
                setae pada 1 tokek (Gekko gecko)
              </span>
            </div>
            <div style={{ fontSize: 20, fontWeight: 600, color: PALETTE.dipoleCool, marginTop: 6 }}>
              1 spatula hanya ~10 nN, namun gabungan jutaan kontak sangat kuat
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {s7Alpha > 0.01 ? (
        <AbsoluteFill style={{ opacity: s7Alpha }}>
          <PeelingAngleGauge
            angleDeg={peelAngle}
            detached={peelAngle >= 30}
            opacity={s7Alpha}
          />
          <div
            style={{
              position: "absolute",
              top: 545,
              left: 68,
              padding: "10px 20px",
              borderRadius: 12,
              backgroundColor: "rgba(16, 20, 26, 0.88)",
              border: "1.5px solid rgba(244, 244, 242, 0.22)",
              fontSize: 23,
              fontWeight: 700,
              color: PALETTE.sandstone,
            }}
          >
            Digital hyperextension: lepas instan tanpa residu
          </div>
        </AbsoluteFill>
      ) : null}

      {s8Alpha > 0.01 ? (
        <AbsoluteFill style={{ opacity: s8Alpha }}>
          <div
            style={{
              position: "absolute",
              top: 210,
              left: 72,
              right: 72,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 66,
                fontWeight: 800,
                color: PALETTE.white,
                letterSpacing: "-0.02em",
                textShadow: "0 4px 20px rgba(0,0,0,0.55)",
              }}
            >
              SakuSains
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: PALETTE.keratinAmber,
                marginTop: 8,
                textShadow: "0 3px 12px rgba(0,0,0,0.55)",
              }}
            >
              Kenali Dunia, Pahami Sains!
            </div>
          </div>
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <SakuCharacter pose="wave" expression="smile" scale={1.2} x={540} y={1020} gazeX={0} />
          </svg>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
