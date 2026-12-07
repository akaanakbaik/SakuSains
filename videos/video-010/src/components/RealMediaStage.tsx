import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { SCENES, clamp, smootherStep } from "../timeline";

export const RealMediaStage: React.FC = () => {
  const frame = useCurrentFrame();

  const inS1A = frame >= SCENES.s1aStart && frame < SCENES.s1aEnd + 16;
  const inS1B = frame >= SCENES.s1bStart - 16 && frame < SCENES.s1bEnd + 16;
  const inS6A = frame >= SCENES.s6aStart - 14 && frame < SCENES.s6aEnd + 18;

  if (!inS1A && !inS1B && !inS6A) return null;

  const s1aProg = clamp(
    (frame - SCENES.s1aStart) / (SCENES.s1aEnd - SCENES.s1aStart),
    0,
    1
  );
  const s1aFadeOut =
    frame > SCENES.s1aEnd - 16
      ? 1 - smootherStep((frame - (SCENES.s1aEnd - 16)) / 18)
      : 1;
  const s1aScale = 1.04 + s1aProg * 0.1;

  const s1bProg = clamp(
    (frame - SCENES.s1bStart) / (SCENES.s1bEnd - SCENES.s1bStart),
    0,
    1
  );
  const s1bFadeIn = smootherStep((frame - (SCENES.s1bStart - 14)) / 18);
  const s1bFadeOut =
    frame > SCENES.s1bEnd - 16
      ? 1 - smootherStep((frame - (SCENES.s1bEnd - 16)) / 18)
      : 1;
  const s1bOpacity = Math.min(s1bFadeIn, s1bFadeOut);
  const s1bScale = 1.06 + s1bProg * 0.12;

  const s6aProg = clamp(
    (frame - SCENES.s6aStart) / (SCENES.s6aEnd - SCENES.s6aStart),
    0,
    1
  );
  const s6aFadeIn = smootherStep((frame - (SCENES.s6aStart - 12)) / 18);
  const s6aFadeOut =
    frame > SCENES.s6aEnd - 18
      ? 1 - smootherStep((frame - (SCENES.s6aEnd - 18)) / 20)
      : 1;
  const s6aOpacity = Math.min(s6aFadeIn, s6aFadeOut);
  const s6aScale = 1.12 - s6aProg * 0.08;

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0E131B" }}>
      {inS1A && (
        <AbsoluteFill style={{ opacity: s1aFadeOut }}>
          <OffthreadVideo
            src={staticFile("media/px_160868_cutting_onion.mp4")}
            muted
            startFrom={30}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${s1aScale}) translateY(${-s1aProg * 18}px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(14,19,27,0.34) 0%, rgba(14,19,27,0.06) 35%, rgba(14,19,27,0.45) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {inS1B && (
        <AbsoluteFill style={{ opacity: s1bOpacity }}>
          <OffthreadVideo
            src={staticFile("media/px_41073_eye_blink.mp4")}
            muted
            startFrom={15}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${s1bScale})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(14,19,27,0.38) 0%, rgba(14,19,27,0.08) 40%, rgba(14,19,27,0.52) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      {inS6A && (
        <AbsoluteFill style={{ opacity: s6aOpacity }}>
          <OffthreadVideo
            src={staticFile("media/px_11230_onion_slice.mp4")}
            muted
            startFrom={60}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${s6aScale})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(14,19,27,0.35) 0%, rgba(14,19,27,0.08) 42%, rgba(14,19,27,0.54) 100%)",
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
