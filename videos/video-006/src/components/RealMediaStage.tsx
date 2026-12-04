import React from "react";
import { Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { PALETTE, lerp, smootherStep } from "../timeline";

export const RealMediaStage: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame < 156) {
    const t1 = smootherStep(0, 92, frame);
    const blend = smootherStep(80, 108, frame);
    const t2 = smootherStep(82, 156, frame);
    return (
      <div style={{ position: "absolute", inset: 0, backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 1 - blend,
            transform: `scale(${lerp(1.06, 1.24, t1)}) translate(${lerp(0, -18, t1)}px, ${lerp(0, -12, t1)}px)`,
          }}
        >
          <Img
            src={staticFile("media/skin_goosebumps_macro_1.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.06) saturate(0.95)" }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: blend,
            transform: `scale(${lerp(1.04, 1.22, t2)}) translate(${lerp(12, -14, t2)}px, ${lerp(8, -10, t2)}px)`,
          }}
        >
          <Img
            src={staticFile("media/skin_goosebumps_arm_2.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.05) brightness(0.96)" }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at 50% 42%, rgba(19,26,38,0) 42%, rgba(19,26,38,0.68) 100%)",
          }}
        />
      </div>
    );
  }

  if (frame >= 156 && frame < 348) {
    const localF = frame - 156;
    const matchCut = smootherStep(112, 134, localF);
    const tVid = smootherStep(0, 130, localF);
    const tSkin = smootherStep(112, 192, localF);
    return (
      <div style={{ position: "absolute", inset: 0, backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 1 - matchCut,
            transform: `scale(${lerp(1.02, 1.12, tVid)})`,
          }}
        >
          <Sequence from={156} durationInFrames={150}>
            <OffthreadVideo
              src={staticFile("media/music_woman_headphones.mp4")}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.04) saturate(1.04)" }}
            />
          </Sequence>
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: matchCut,
            transform: `scale(${lerp(1.08, 1.26, tSkin)}) translateY(${lerp(10, -16, tSkin)}px)`,
          }}
        >
          <Img
            src={staticFile("media/skin_goosebumps_macro_3.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.08)" }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(19,26,38,0.42) 0%, rgba(19,26,38,0.08) 38%, rgba(19,26,38,0.72) 100%)",
          }}
        />
      </div>
    );
  }

  if (frame >= 1137 && frame < 1290) {
    const localF = frame - 1137;
    const tFox = smootherStep(0, 153, localF);
    const blendPhoto = smootherStep(92, 118, localF);
    return (
      <div style={{ position: "absolute", inset: 0, backgroundColor: PALETTE.bgDeep, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 1 - blendPhoto,
            transform: `scale(${lerp(1.05, 1.15, tFox)})`,
          }}
        >
          <Sequence from={1137} durationInFrames={153}>
            <OffthreadVideo
              src={staticFile("media/mammal_arctic_fox_cold.mp4")}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.05)" }}
            />
          </Sequence>
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: blendPhoto,
            transform: `scale(${lerp(1.06, 1.18, tFox)})`,
          }}
        >
          <Img
            src={staticFile("media/mammal_red_fox_winter.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.06)" }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(19,26,38,0.48) 0%, rgba(19,26,38,0.12) 45%, rgba(19,26,38,0.74) 100%)",
          }}
        />
      </div>
    );
  }

  return null;
};
