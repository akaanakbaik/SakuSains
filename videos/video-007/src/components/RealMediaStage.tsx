import React from "react";
import { Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { SCENES, lerp, smootherStep } from "../timeline";

export const RealMediaStage: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame >= SCENES.s1End + 12) {
    return null;
  }

  const sceneFadeOut =
    frame > SCENES.s1End - 10
      ? 1 - smootherStep((frame - (SCENES.s1End - 10)) / 12)
      : 1;

  const cutMix = smootherStep((frame - (SCENES.s1Cut - 6)) / 10);

  const foodT = smootherStep(frame / SCENES.s1Cut);
  const foodScale = lerp(1.02, 1.13, foodT);
  const foodX = lerp(0, -18, foodT);
  const foodY = lerp(0, -14, foodT);

  const fluT = smootherStep(
    (frame - SCENES.s1Cut) / (SCENES.s1End - SCENES.s1Cut)
  );
  const fluScale = lerp(1.04, 1.13, fluT);
  const fluX = lerp(12, -10, fluT);
  const fluY = lerp(-24, -44, fluT);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        opacity: sceneFadeOut,
        backgroundColor: "#111827",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 1 - cutMix,
        }}
      >
        <Img
          src={staticFile("media/photo_ramen_bowl_pixabay_7238665.jpg")}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 62%",
            transform: `scale(${foodScale}) translate(${foodX}px, ${foodY}px)`,
            filter: "saturate(1.16) contrast(1.06) brightness(0.94)",
          }}
        />
        <OffthreadVideo
          src={staticFile("media/footage_food_steam_pixabay_267.mp4")}
          muted
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.34,
            mixBlendMode: "screen",
            transform: `scale(${lerp(1.06, 1.16, foodT)})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 54,
            top: 190,
            width: 224,
            height: 224,
            borderRadius: 20,
            overflow: "hidden",
            border: "2.5px solid rgba(253, 224, 71, 0.85)",
            boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
            transform: `translateY(${lerp(12, -4, foodT)}px)`,
          }}
        >
          <OffthreadVideo
            src={staticFile("media/footage_food_eating_pixabay_33256.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(17,24,39,0.48) 0%, rgba(17,24,39,0.06) 38%, rgba(17,24,39,0.2) 66%, rgba(17,24,39,0.74) 100%)",
          }}
        />
      </div>

      {cutMix > 0.001 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: cutMix,
          }}
        >
          <Img
            src={staticFile("media/photo_congested_nose_pixabay_698964.jpg")}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 28%",
              transform: `scale(${fluScale}) translate(${fluX}px, ${fluY}px)`,
              filter: "saturate(0.76) contrast(1.06) brightness(0.9)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(17,24,39,0.52) 0%, rgba(17,24,39,0.08) 40%, rgba(17,24,39,0.28) 68%, rgba(17,24,39,0.78) 100%)",
            }}
          />
        </div>
      ) : null}
    </div>
  );
};
