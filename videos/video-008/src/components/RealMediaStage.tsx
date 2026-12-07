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

  const t = smootherStep(frame / SCENES.s1End);
  const scale = lerp(1.03, 1.15, t);
  const tx = lerp(0, -14, t);
  const ty = lerp(0, -22, t);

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
      <Img
        src={staticFile("media/photo_sneeze_portrait_pixabay_18656.jpg")}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 24%",
          transform: `scale(${scale}) translate(${tx}px, ${ty}px)`,
          filter: "contrast(1.06) brightness(0.92) saturate(0.94)",
        }}
      />
      <OffthreadVideo
        src={staticFile("media/footage_dust_particles_pixabay_7710.mp4")}
        muted
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.34,
          mixBlendMode: "screen",
          transform: `scale(${lerp(1.05, 1.16, t)})`,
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
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.4)",
          transform: `translateY(${lerp(14, -4, t)}px)`,
        }}
      >
        <OffthreadVideo
          src={staticFile("media/footage_pollen_wind_pixabay_2906.mp4")}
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
            "linear-gradient(180deg, rgba(17,24,39,0.45) 0%, rgba(17,24,39,0.06) 38%, rgba(17,24,39,0.22) 66%, rgba(17,24,39,0.74) 100%)",
        }}
      />
    </div>
  );
};
