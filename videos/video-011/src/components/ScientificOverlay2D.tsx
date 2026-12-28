import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PALETTE, SCENES, clamp, easeOutCubic, evalEase, smootherStep } from "../timeline";
import { SakuCharacter } from "./SakuCharacter";
import {
  BeforeAfterComparison,
  LeaderCallout,
  PolarityDiagram,
  SurfactantNote,
} from "../diagrams/ScienceDiagrams";

const fontFamily =
  "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif";

const SceneHeader: React.FC<{
  title: string;
  source: string;
  accent: string;
  opacity: number;
}> = ({ title, source, accent, opacity }) => (
  <div
    style={{
      position: "absolute",
      top: 118,
      left: 76,
      right: 76,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      opacity,
    }}
  >
    <div
      style={{
        padding: "10px 20px",
        borderRadius: 12,
        backgroundColor: "rgba(12, 21, 31, 0.86)",
        border: `1.5px solid ${accent}66`,
        color: accent,
        fontFamily,
        fontSize: 25,
        fontWeight: 800,
      }}
    >
      {title}
    </div>
    <div
      style={{
        fontFamily,
        fontSize: 18,
        fontWeight: 600,
        color: "rgba(226, 232, 240, 0.82)",
        backgroundColor: "rgba(12, 21, 31, 0.62)",
        padding: "6px 12px",
        borderRadius: 8,
      }}
    >
      {source}
    </div>
  </div>
);

export const ScientificOverlay2D: React.FC = () => {
  const frame = useCurrentFrame();

  const isS1 = frame >= SCENES.s1aStart && frame < SCENES.s1bEnd;
  const isS2 = frame >= SCENES.s2Start && frame < SCENES.s3Start;
  const isS3 = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const isS4 = frame >= SCENES.s4Start && frame < SCENES.s5aStart;
  const isS5A = frame >= SCENES.s5aStart && frame < SCENES.s5aEnd;
  const isS6 = frame >= SCENES.s6Start && frame < SCENES.s7Start;
  const isS7 = frame >= SCENES.s7Start - 16;

  const s1Fade = Math.min(
    smootherStep(frame / 12),
    smootherStep((SCENES.s1bEnd - frame) / 14)
  );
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
    smootherStep((SCENES.s5aStart - frame) / 16)
  );
  const s5aFade = Math.min(
    smootherStep((frame - SCENES.s5aStart) / 16),
    smootherStep((SCENES.s5aEnd - frame) / 14)
  );
  const s6Fade = Math.min(
    smootherStep((frame - SCENES.s6Start) / 18),
    smootherStep((SCENES.s7Start - frame) / 16)
  );
  const s7Fade = smootherStep((frame - (SCENES.s7Start - 14)) / 20);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {isS1 && (
        <div
          style={{
            position: "absolute",
            top: 132,
            left: 76,
            right: 76,
            opacity: s1Fade,
            display: "flex",
            justifyContent: "flex-start",
          }}
        >
          <div
            style={{
              padding: "12px 22px",
              borderRadius: 14,
              backgroundColor: "rgba(12, 21, 31, 0.84)",
              border: "1.5px solid rgba(253, 224, 71, 0.45)",
              fontFamily,
              fontSize: 28,
              fontWeight: 800,
              color: PALETTE.accentGold,
            }}
          >
            {frame < SCENES.s1bStart ? "Air saja: masih licin?" : "Pakai sabun: langsung bersih!"}
          </div>
        </div>
      )}

      {isS2 && (
        <AbsoluteFill style={{ opacity: s2Fade }}>
          <SceneHeader
            title="Polar vs Nonpolar"
            source="OpenStax Chemistry 2e; PubChem"
            accent={PALETTE.waterCyan}
            opacity={1}
          />
          <PolarityDiagram localFrame={frame - SCENES.s2Start} />
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <LeaderCallout
              x1={660}
              y1={760}
              x2={645}
              y2={560}
              label="Air (Polar)"
              sublabel="Berikatan hidrogen"
              color={PALETTE.waterCyan}
              progress={(frame - SCENES.s2Start - 12) / 36}
              align="left"
            />
            <LeaderCallout
              x1={420}
              y1={1130}
              x2={420}
              y2={1260}
              label="Minyak (Nonpolar)"
              sublabel="Rantai hidrokarbon"
              color={PALETTE.oilAmber}
              progress={(frame - SCENES.s2Start - 140) / 36}
              align="right"
            />
          </svg>
        </AbsoluteFill>
      )}

      {isS3 && (
        <AbsoluteFill style={{ opacity: s3Fade }}>
          <SceneHeader
            title="Molekul Surfaktan Sabun"
            source="Natrium stearat (CID 2724691)"
            accent={PALETTE.waterCyan}
            opacity={1}
          />
          <SurfactantNote localFrame={frame - SCENES.s3Start} />
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <LeaderCallout
              x1={535}
              y1={465}
              x2={455}
              y2={335}
              label="Kepala Hidrofilik"
              sublabel="Gugus -COO- (suka air)"
              color={PALETTE.waterCyan}
              progress={(frame - SCENES.s3Start - 185) / 36}
              align="right"
            />
            <LeaderCallout
              x1={610}
              y1={925}
              x2={690}
              y2={865}
              label="Ekor Hidrofobik"
              sublabel="Hidrokarbon (ke minyak)"
              color={PALETTE.oilAmber}
              progress={(frame - SCENES.s3Start - 265) / 36}
              align="left"
            />
            <g
              opacity={evalEase(
                easeOutCubic,
                clamp((frame - SCENES.s3Start - 16) / 24, 0, 1)
              )}
              transform={`translate(0, ${(1 - evalEase(easeOutCubic, clamp((frame - SCENES.s3Start - 16) / 24, 0, 1))) * 36})`}
            >
              <SakuCharacter
                pose="explain"
                expression="explain"
                scale={0.82}
                x={205}
                y={1015}
                gazeX={0.85}
              />
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {isS4 && (
        <AbsoluteFill style={{ opacity: s4Fade }}>
          <SceneHeader
            title="Antarmuka, Roll-Up & Misel"
            source="Visualisasi konseptual (IUPAC)"
            accent={PALETTE.accentGold}
            opacity={1}
          />
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <LeaderCallout
              x1={390}
              y1={1090}
              x2={440}
              y2={865}
              label="Mekanisme Roll-Up"
              sublabel="Tegangan antarmuka turun"
              color={PALETTE.oilAmber}
              progress={(frame - SCENES.s4Start - 185) / 38}
              align="right"
            />
            <LeaderCallout
              x1={690}
              y1={590}
              x2={590}
              y2={395}
              label="Misel (di atas CMC)"
              sublabel="Ekor di dalam, kepala di luar"
              color={PALETTE.waterCyan}
              progress={(frame - SCENES.s4Start - 295) / 38}
              align="right"
            />
          </svg>
        </AbsoluteFill>
      )}

      {isS5A && (
        <AbsoluteFill style={{ opacity: s5aFade }}>
          <SceneHeader
            title="Gosok & Bilas (Emulsifikasi)"
            source="Visualisasi konseptual (Rosen, 2004)"
            accent={PALETTE.waterCyan}
            opacity={1}
          />
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <LeaderCallout
              x1={520}
              y1={760}
              x2={330}
              y2={580}
              label="Tetesan Teremulsi"
              sublabel="Stabil & terbawa aliran air"
              color={PALETTE.accentGold}
              progress={(frame - SCENES.s5aStart - 25) / 38}
              align="left"
            />
          </svg>
        </AbsoluteFill>
      )}

      {isS6 && (
        <AbsoluteFill style={{ opacity: s6Fade }}>
          <BeforeAfterComparison localFrame={frame - SCENES.s6Start} />
        </AbsoluteFill>
      )}

      {isS7 && (
        <AbsoluteFill
          style={{
            opacity: s7Fade,
            backgroundColor: PALETTE.bgStudio,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ marginTop: 210, textAlign: "center", fontFamily }}>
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
              scale={1.36}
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
