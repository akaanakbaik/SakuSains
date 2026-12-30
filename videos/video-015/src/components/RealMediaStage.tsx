import React from "react";
import { Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { SCENES, VIDEO_FPS, easeInOutCubic, evalEase, lerp, rangeProgress } from "../timeline";

export const RealMediaStage: React.FC = () => {
  const frame = useCurrentFrame();

  const isS3 = frame >= SCENES.s3Start && frame <= SCENES.s3End;
  const isS7Real = frame >= SCENES.s7RealStart && frame <= SCENES.s7End;
  if (!isS3 && !isS7Real) return null;

  if (isS3) {
    const p = rangeProgress(frame, SCENES.s3Start, SCENES.s3End);
    const fadeIn = evalEase(easeInOutCubic, rangeProgress(frame, SCENES.s3Start, SCENES.s3Start + 24));
    const fadeOut = 1 - evalEase(easeInOutCubic, rangeProgress(frame, SCENES.s3End - 30, SCENES.s3End));
    const scale = lerp(1.0, 1.09, p);

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          opacity: Math.min(fadeIn, fadeOut),
          backgroundColor: "#0F141B",
        }}
      >
        {frame < SCENES.s3Start + 150 ? (
          <OffthreadVideo
            src={staticFile("media/macro_soap_film_swirl.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${scale})`,
            }}
          />
        ) : (
          <Img
            src={staticFile("media/real_soap_bubbles_daylight.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${1.02 + p * 0.08})`,
            }}
          />
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(15,20,27,0.48) 0%, rgba(15,20,27,0.12) 45%, rgba(15,20,27,0.62) 100%)",
          }}
        />
      </div>
    );
  }

  const p = rangeProgress(frame, SCENES.s7RealStart, SCENES.s7End);
  const fadeIn = evalEase(easeInOutCubic, rangeProgress(frame, SCENES.s7RealStart, SCENES.s7RealStart + 20));
  const fadeOut = 1 - evalEase(easeInOutCubic, rangeProgress(frame, SCENES.s7End - 24, SCENES.s7End));

  return (
    <div
      style={{
        position: "absolute",
        left: 96,
        right: 96,
        top: 235,
        height: 540,
        borderRadius: 22,
        overflow: "hidden",
        border: "2px solid rgba(244,244,242,0.28)",
        opacity: Math.min(fadeIn, fadeOut),
        transform: `translateY(${(1 - fadeIn) * 18}px)`,
        boxShadow: "0 18px 36px rgba(0,0,0,0.45)",
      }}
    >
      <OffthreadVideo
        src={staticFile("media/macro_soap_film_interference.mp4")}
        muted
        startFrom={Math.floor(0.2 * VIDEO_FPS)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${1.0 + p * 0.06})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          padding: "7px 14px",
          borderRadius: 8,
          backgroundColor: "rgba(15,20,27,0.86)",
          color: "#F4F4F2",
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
          fontSize: 21,
          fontWeight: 700,
        }}
      >
        Rekaman makro film sabun nyata
      </div>
    </div>
  );
};
