import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PALETTE, SCENES, smootherStep } from "../timeline";
import { SakuCharacter } from "./SakuCharacter";

const fontFamily =
  "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif";

const TagBadge: React.FC<{
  text: string;
  accent?: string;
  opacity: number;
}> = ({ text, accent = "#E2E8F0", opacity }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 18px",
      borderRadius: 12,
      backgroundColor: "rgba(14, 19, 27, 0.84)",
      border: "1.5px solid rgba(255, 255, 255, 0.16)",
      color: accent,
      fontFamily,
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: "-0.01em",
      opacity,
    }}
  >
    {text}
  </div>
);

export const ScientificHUD: React.FC = () => {
  const frame = useCurrentFrame();

  const isS2 = frame >= SCENES.s2Start && frame < SCENES.s3Start;
  const isS3 = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const isS4 = frame >= SCENES.s4Start && frame < SCENES.s5Start;
  const isS5 = frame >= SCENES.s5Start && frame < SCENES.s6aStart;
  const isS6B = frame >= SCENES.s6bStart - 16;

  const s2Fade = Math.min(
    smootherStep((frame - SCENES.s2Start) / 18),
    smootherStep((SCENES.s3Start - frame) / 16)
  );
  const s3Fade = Math.min(
    smootherStep((frame - SCENES.s3Start) / 18),
    smootherStep((SCENES.s4Start - frame) / 16)
  );
  const s4Fade = Math.min(
    smootherStep((frame - SCENES.s4Start) / 18),
    smootherStep((SCENES.s5Start - frame) / 16)
  );
  const s5Fade = Math.min(
    smootherStep((frame - SCENES.s5Start) / 18),
    smootherStep((SCENES.s6aStart - frame) / 16)
  );
  const s6bFade = smootherStep((frame - (SCENES.s6bStart - 12)) / 20);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {isS2 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 76,
            right: 76,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: s2Fade,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <TagBadge text="Sel Bawang (Allium cepa)" accent="#F3E8FF" opacity={1} />
            <div
              style={{
                fontFamily,
                fontSize: 19,
                fontWeight: 600,
                color: "rgba(226, 232, 240, 0.78)",
              }}
            >
              Sumber: Imai et al., Nature (2002)
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <TagBadge text="Prekursor Sulfur" accent="#FDE047" opacity={1} />
            <TagBadge text="Vakuola: Alliinase" accent="#A5B4FC" opacity={1} />
          </div>
        </div>
      )}

      {isS3 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 76,
            right: 76,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: s3Fade,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <TagBadge text="Reaksi Dua Enzim" accent="#5EEAD4" opacity={1} />
            <div
              style={{
                fontFamily,
                fontSize: 19,
                fontWeight: 600,
                color: "rgba(226, 232, 240, 0.78)",
              }}
            >
              Visualisasi konseptual (PubChem CID 441491)
            </div>
          </div>
          <div
            style={{
              padding: "14px 20px",
              borderRadius: 14,
              backgroundColor: "rgba(14, 19, 27, 0.86)",
              border: "1.5px solid rgba(255, 255, 255, 0.16)",
              fontFamily,
              fontSize: 23,
              fontWeight: 700,
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ color: "#A5B4FC" }}>Alliinase</span>
            <span style={{ color: "#94A3B8" }}>-&gt;</span>
            <span style={{ color: "#2DD4BF" }}>Enzim LFS</span>
            <span style={{ color: "#94A3B8" }}>-&gt;</span>
            <span style={{ color: "#FDE047" }}>syn-propanethial-S-oxide</span>
          </div>
        </div>
      )}

      {isS4 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 76,
            right: 76,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: s4Fade,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <TagBadge text="Deteksi Saraf Kornea" accent="#7DD3FC" opacity={1} />
            <div
              style={{
                fontFamily,
                fontSize: 19,
                fontWeight: 600,
                color: "rgba(226, 232, 240, 0.78)",
              }}
            >
              Sumber: Belmonte et al. (2017); NCBI
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <TagBadge text="Kornea & Reseptor TRPA1" accent="#38BDF8" opacity={1} />
            <TagBadge text="Saraf Trigeminal (CN V)" accent="#F5D08A" opacity={1} />
          </div>
        </div>
      )}

      {isS5 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 76,
            right: 76,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: s5Fade,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <TagBadge text="Refleks Lakrimasi Otomatis" accent="#BAE6FD" opacity={1} />
            <div
              style={{
                fontFamily,
                fontSize: 19,
                fontWeight: 600,
                color: "rgba(226, 232, 240, 0.78)",
              }}
            >
              Sumber: Dartt (2009); AAO
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <TagBadge text="Saraf Fasialis (CN VII)" accent="#5EEAD4" opacity={1} />
            <TagBadge text="Kelenjar Lakrimal" accent="#F9A8D4" opacity={1} />
          </div>
        </div>
      )}

      {isS6B && (
        <AbsoluteFill
          style={{
            opacity: s6bFade,
            backgroundColor: PALETTE.bgStudioTop,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              marginTop: 210,
              textAlign: "center",
              fontFamily,
            }}
          >
            <div
              style={{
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
                marginTop: 10,
                fontSize: 30,
                fontWeight: 700,
                color: "#263B59",
              }}
            >
              Kenali Dunia, Pahami Sains!
            </div>
          </div>

          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0 }}
          >
            <SakuCharacter
              pose="wave"
              expression="smile"
              scale={1.38}
              x={540}
              y={940}
              gazeX={0}
            />
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
