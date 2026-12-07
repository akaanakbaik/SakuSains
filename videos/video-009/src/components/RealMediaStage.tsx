import React from "react";
import { Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { HEIGHT, SCENES, WIDTH, lerp, smootherStep } from "../timeline";

export const RealMediaStage: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < SCENES.s1End + 8) {
    const splitFrame = 114;
    const isPartA = frame < splitFrame + 12;
    const isPartB = frame >= splitFrame - 12;

    const fadeOutS1 = smootherStep((SCENES.s1End + 6 - frame) / 14);
    const crossAB = smootherStep((frame - (splitFrame - 10)) / 20);

    const scaleA = lerp(1.03, 1.14, smootherStep(frame / (splitFrame + 12)));
    const scaleB = lerp(
      1.04,
      1.18,
      smootherStep((frame - splitFrame) / (SCENES.s1End - splitFrame))
    );

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          opacity: fadeOutS1,
        }}
      >
        {isPartA ? (
          <OffthreadVideo
            src={staticFile("media/s1a_hand_paper.mp4")}
            muted
            style={{
              position: "absolute",
              width: WIDTH,
              height: HEIGHT,
              objectFit: "cover",
              transform: `scale(${scaleA})`,
              filter: "contrast(1.08) saturate(1.06) brightness(1.16)",
            }}
          />
        ) : null}

        {isPartB ? (
          <OffthreadVideo
            src={staticFile("media/s1b_hand_wash.mp4")}
            muted
            style={{
              position: "absolute",
              width: WIDTH,
              height: HEIGHT,
              objectFit: "cover",
              opacity: crossAB,
              transform: `scale(${scaleB})`,
              filter: "contrast(1.05) saturate(1.02) brightness(0.95)",
            }}
          />
        ) : null}

        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(20,12,16,0.46) 0%, rgba(20,12,16,0.08) 38%, rgba(20,12,16,0.52) 100%)",
          }}
        />
      </div>
    );
  }

  if (frame >= SCENES.s5Start - 8 && frame < 1418) {
    const fadeIn = smootherStep((frame - (SCENES.s5Start - 8)) / 14);
    const fadeOut = smootherStep((1418 - frame) / 16);
    const opacity = Math.min(fadeIn, fadeOut);
    const scale = lerp(
      1.14,
      1.04,
      smootherStep((frame - SCENES.s5Start) / (1418 - SCENES.s5Start))
    );

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          opacity,
        }}
      >
        <Img
          src={staticFile("media/s5_healthy_hands.jpg")}
          style={{
            width: WIDTH,
            height: HEIGHT,
            objectFit: "cover",
            transform: `scale(${scale})`,
            filter: "contrast(1.04) saturate(1.06) brightness(0.95)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(20,12,16,0.42) 0%, rgba(20,12,16,0.08) 45%, rgba(20,12,16,0.5) 100%)",
          }}
        />
      </div>
    );
  }

  return null;
};
