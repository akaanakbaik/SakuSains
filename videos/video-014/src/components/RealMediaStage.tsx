import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SCENES, clamp, easeInOutQuad, evalEase, smootherStep } from "../timeline";

export const RealMediaStage: React.FC = () => {
  const frame = useCurrentFrame();

  const inS1 = frame >= SCENES.s1Start && frame < SCENES.s1End + 18;
  const inS2 = frame >= SCENES.s2Start - 14 && frame < SCENES.s2End + 16;
  const inS8 = frame >= SCENES.s8Start - 16 && frame <= SCENES.s8End;

  if (!inS1 && !inS2 && !inS8) return null;

  const s1Prog = evalEase(
    easeInOutQuad,
    clamp((frame - SCENES.s1Start) / (SCENES.s1End - SCENES.s1Start), 0, 1)
  );
  const s1FadeOut =
    frame > SCENES.s1End - 12 ? 1 - smootherStep((frame - (SCENES.s1End - 12)) / 18) : 1;

  const s2Prog = evalEase(
    easeInOutQuad,
    clamp((frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start), 0, 1)
  );
  const s2FadeIn = smootherStep((frame - (SCENES.s2Start - 14)) / 14);
  const s2FadeOut =
    frame > SCENES.s2End - 12 ? 1 - smootherStep((frame - (SCENES.s2End - 12)) / 18) : 1;
  const s2Opacity = Math.min(s2FadeIn, s2FadeOut);

  const s8Prog = evalEase(
    easeInOutQuad,
    clamp((frame - SCENES.s8Start) / (SCENES.s8End - SCENES.s8Start), 0, 1)
  );
  const s8FadeIn = smootherStep((frame - (SCENES.s8Start - 16)) / 16);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#161B20" }}>
      <Sequence from={SCENES.s1Start} durationInFrames={SCENES.s1End + 18}>
        <AbsoluteFill style={{ opacity: s1FadeOut }}>
          <OffthreadVideo
            src={staticFile("media/s1_gecko_glass.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.02 + s1Prog * 0.14}) translateY(${-s1Prog * 18}px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(16,20,26,0.48) 0%, rgba(16,20,26,0.08) 44%, rgba(16,20,26,0.72) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence
        from={SCENES.s2Start - 14}
        durationInFrames={SCENES.s2End - SCENES.s2Start + 30}
      >
        <AbsoluteFill style={{ opacity: s2Opacity, backgroundColor: "#14181D" }}>
          <Img
            src={staticFile("media/s2_gecko_toepad_macro.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.06 + s2Prog * 0.14}) translate(${-s2Prog * 22}px, ${-s2Prog * 16}px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(16,20,26,0.62) 0%, rgba(16,20,26,0.18) 44%, rgba(16,20,26,0.78) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence
        from={SCENES.s8Start - 16}
        durationInFrames={SCENES.s8End - SCENES.s8Start + 16}
      >
        <AbsoluteFill style={{ opacity: s8FadeIn, backgroundColor: "#14181D" }}>
          <Img
            src={staticFile("media/s8_gecko_underside.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.14 - s8Prog * 0.1}) translateY(${s8Prog * 16}px)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(16,20,26,0.68) 0%, rgba(16,20,26,0.34) 48%, rgba(16,20,26,0.8) 100%)",
            }}
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
