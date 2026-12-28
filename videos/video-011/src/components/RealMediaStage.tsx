import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SCENES, clamp, easeInOutQuad, evalEase, smootherStep } from "../timeline";

export const RealMediaStage: React.FC = () => {
  const frame = useCurrentFrame();

  const inS1A = frame >= SCENES.s1aStart && frame < SCENES.s1aEnd + 16;
  const inS1B = frame >= SCENES.s1bStart - 14 && frame < SCENES.s1bEnd + 16;
  const inS5B = frame >= SCENES.s5bStart - 16 && frame < SCENES.s5bEnd + 14;

  if (!inS1A && !inS1B && !inS5B) return null;

  const s1aProg = evalEase(
    easeInOutQuad,
    clamp((frame - SCENES.s1aStart) / (SCENES.s1aEnd - SCENES.s1aStart), 0, 1)
  );
  const s1aFadeOut =
    frame > SCENES.s1aEnd - 14
      ? 1 - smootherStep((frame - (SCENES.s1aEnd - 14)) / 16)
      : 1;

  const s1bProg = clamp(
    (frame - SCENES.s1bStart) / (SCENES.s1bEnd - SCENES.s1bStart),
    0,
    1
  );
  const s1bFadeIn = smootherStep((frame - (SCENES.s1bStart - 14)) / 16);
  const s1bFadeOut =
    frame > SCENES.s1bEnd - 16
      ? 1 - smootherStep((frame - (SCENES.s1bEnd - 16)) / 18)
      : 1;
  const s1bOpacity = Math.min(s1bFadeIn, s1bFadeOut);

  const s5bProg = clamp(
    (frame - SCENES.s5bStart) / (SCENES.s5bEnd - SCENES.s5bStart),
    0,
    1
  );
  const s5bFadeIn = smootherStep((frame - (SCENES.s5bStart - 14)) / 18);
  const s5bFadeOut =
    frame > SCENES.s5bEnd - 14
      ? 1 - smootherStep((frame - (SCENES.s5bEnd - 14)) / 16)
      : 1;
  const s5bOpacity = Math.min(s5bFadeIn, s5bFadeOut);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0C151F" }}>
      <Sequence from={SCENES.s1aStart} durationInFrames={SCENES.s1aEnd + 16}>
        <AbsoluteFill style={{ opacity: s1aFadeOut }}>
          <OffthreadVideo
            src={staticFile("media/s1a_water_hands.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.04 + s1aProg * 0.1}) translateY(${-s1aProg * 18}px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(12,21,31,0.34) 0%, rgba(12,21,31,0.06) 38%, rgba(12,21,31,0.5) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.s1bStart - 14} durationInFrames={SCENES.s1bEnd - SCENES.s1bStart + 30}>
        <AbsoluteFill style={{ opacity: s1bOpacity }}>
          <OffthreadVideo
            src={staticFile("media/s1b_soap_foam.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.05 + s1bProg * 0.14})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(12,21,31,0.38) 0%, rgba(12,21,31,0.08) 40%, rgba(12,21,31,0.52) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.s5bStart - 16} durationInFrames={SCENES.s5bEnd - SCENES.s5bStart + 30}>
        <AbsoluteFill style={{ opacity: s5bOpacity }}>
          <OffthreadVideo
            src={staticFile("media/s5b_rinse_hands.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.1 - s5bProg * 0.08})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(12,21,31,0.32) 0%, rgba(12,21,31,0.06) 40%, rgba(12,21,31,0.52) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
