import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { PALETTE, SCENES, VIDEO_FPS, easeInOutCubic, evalEase, rangeProgress } from "./timeline";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { RealMediaStage } from "./components/RealMediaStage";
import { SakuCharacter } from "./components/SakuCharacter";
import { OpticalDiagrams2D } from "./diagrams/OpticalDiagrams2D";
import { SubtitleBar } from "./components/SubtitleBar";
import { SakuSainsSocialOutro } from "./components/social-outro";

const DaylightStudioBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const isWarm = frame < SCENES.s3Start || frame >= SCENES.s9Start;
  if (!isWarm) return null;

  const driftX = Math.sin(frame * 0.008) * 18;
  const driftY = Math.cos(frame * 0.006) * 12;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, ${PALETTE.studioCool} 0%, ${PALETTE.studioBase} 62%, #E1DCD2 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -120,
          right: -120,
          bottom: 0,
          height: 540,
          backgroundColor: "#DDD6C9",
          borderTop: "2px solid rgba(30, 36, 45, 0.08)",
        }}
      />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: 0.48 }}>
        <circle cx={190 + driftX} cy={310 + driftY} r={54} fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
        <circle cx={890 - driftX * 0.7} cy={430 + driftY * 1.1} r={38} fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
        <circle cx={780 + driftX * 0.5} cy={220 - driftY} r={24} fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

const SceneCopyHeaders: React.FC = () => {
  const frame = useCurrentFrame();
  const font = "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif";

  if (frame <= SCENES.s1End) {
    const enter = evalEase(easeInOutCubic, rangeProgress(frame, 10, 42));
    return (
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 80,
          right: 80,
          textAlign: "center",
          opacity: enter,
          transform: `translateY(${(1 - enter) * 14}px)`,
          fontFamily: font,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 10,
            backgroundColor: PALETTE.inkDark,
            color: PALETTE.offWhite,
            fontSize: 21,
            fontWeight: 700,
            marginBottom: 14,
          }}
        >
          SakuSains • Episode 015
        </div>
        <div
          style={{
            color: PALETTE.inkDark,
            fontSize: 46,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
          }}
        >
          Kenapa Gelembung Sabun Punya Banyak Warna?
        </div>
      </div>
    );
  }

  if (frame >= SCENES.s9Start && frame <= SCENES.s9End) {
    const enter = evalEase(easeInOutCubic, rangeProgress(frame, SCENES.s9Start + 12, SCENES.s9Start + 44));
    return (
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 72,
          right: 72,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 14}px)`,
          fontFamily: font,
        }}
      >
        <div style={{ color: PALETTE.inkMuted, fontSize: 22, fontWeight: 700, letterSpacing: "0.04em" }}>
          KESIMPULAN
        </div>
        <div style={{ color: PALETTE.inkDark, fontSize: 44, fontWeight: 800, lineHeight: 1.16 }}>
          Bukan pigmen, melainkan interferensi cahaya
        </div>
      </div>
    );
  }

  return null;
};

export const SakuSainsVideo015: React.FC = () => {
  const frame = useCurrentFrame();
  const isOutro = frame >= SCENES.s10Start;
  const isS2 = frame >= SCENES.s2Start && frame <= SCENES.s2End;
  const isDarkLab = frame >= SCENES.s3Start && frame < SCENES.s9Start;
  const cameraDrift = isOutro
    ? 1
    : 1.008 + Math.sin(frame * 0.0038) * 0.007 + Math.cos(frame * 0.0021) * 0.004;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isDarkLab ? PALETTE.labDark : PALETTE.studioBase,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile("audio/final-mix.mp3")} volume={1} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${cameraDrift})`,
          transformOrigin: "50% 45%",
        }}
      >
        <DaylightStudioBackdrop />
        {!isS2 ? <WorldCanvas3D /> : null}
        <RealMediaStage />
        <SceneCopyHeaders />
        {!isOutro ? <SakuCharacter /> : null}
        {isS2 ? <WorldCanvas3D /> : null}
        <OpticalDiagrams2D />
      </div>

      {isOutro ? (
        <SakuSainsSocialOutro
          localFrame={frame - SCENES.s10Start}
          fps={VIDEO_FPS}
          durationSec={(SCENES.s10End - SCENES.s10Start + 1) / VIDEO_FPS}
        >
          <SakuCharacter />
        </SakuSainsSocialOutro>
      ) : null}

      <SubtitleBar />
    </AbsoluteFill>
  );
};
