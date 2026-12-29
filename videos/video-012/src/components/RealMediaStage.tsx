import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SCENES, clamp, easeInOutQuad, evalEase, smootherStep } from "../timeline";

export const RealMediaStage: React.FC = () => {
  const frame = useCurrentFrame();

  const inS1 = frame >= SCENES.s1Start && frame < SCENES.s1End + 16;
  const inS5B = frame >= SCENES.s5bStart - 12 && frame < SCENES.s5bEnd + 14;
  const inS7A = frame >= SCENES.s7aStart - 12 && frame < SCENES.s7aEnd + 14;

  if (!inS1 && !inS5B && !inS7A) return null;

  const s1Prog = evalEase(
    easeInOutQuad,
    clamp((frame - SCENES.s1Start) / (SCENES.s1End - SCENES.s1Start), 0, 1)
  );
  const s1FadeOut =
    frame > SCENES.s1End - 14 ? 1 - smootherStep((frame - (SCENES.s1End - 14)) / 18) : 1;

  const s5bProg = clamp((frame - SCENES.s5bStart) / (SCENES.s5bEnd - SCENES.s5bStart), 0, 1);
  const s5bFadeIn = smootherStep((frame - (SCENES.s5bStart - 12)) / 14);
  const s5bFadeOut =
    frame > SCENES.s5bEnd - 10 ? 1 - smootherStep((frame - (SCENES.s5bEnd - 10)) / 14) : 1;
  const s5bOpacity = Math.min(s5bFadeIn, s5bFadeOut);

  const s7aProg = clamp((frame - SCENES.s7aStart) / (SCENES.s7aEnd - SCENES.s7aStart), 0, 1);
  const s7aFadeIn = smootherStep((frame - (SCENES.s7aStart - 12)) / 14);
  const s7aFadeOut =
    frame > SCENES.s7aEnd - 14 ? 1 - smootherStep((frame - (SCENES.s7aEnd - 14)) / 16) : 1;
  const s7aOpacity = Math.min(s7aFadeIn, s7aFadeOut);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#121014" }}>
      <Sequence from={SCENES.s1Start} durationInFrames={SCENES.s1End + 16}>
        <AbsoluteFill style={{ opacity: s1FadeOut }}>
          <OffthreadVideo
            src={staticFile("media/s1_kernels_pan.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.04 + s1Prog * 0.12}) translateY(${-s1Prog * 14}px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(18,16,20,0.45) 0%, rgba(18,16,20,0.08) 42%, rgba(18,16,20,0.62) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence
        from={SCENES.s5bStart - 12}
        durationInFrames={SCENES.s5bEnd - SCENES.s5bStart + 26}
      >
        <AbsoluteFill style={{ opacity: s5bOpacity }}>
          <OffthreadVideo
            src={staticFile("media/s5b_popcorn_pop.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.03 + s5bProg * 0.08})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(18,16,20,0.34) 0%, rgba(18,16,20,0.06) 44%, rgba(18,16,20,0.52) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence
        from={SCENES.s7aStart - 12}
        durationInFrames={SCENES.s7aEnd - SCENES.s7aStart + 26}
      >
        <AbsoluteFill style={{ opacity: s7aOpacity }}>
          <OffthreadVideo
            src={staticFile("media/s7_popcorn_bowl.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.08 - s7aProg * 0.07})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(18,16,20,0.48) 0%, rgba(18,16,20,0.14) 44%, rgba(18,16,20,0.62) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
