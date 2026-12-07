import React from "react";
import { Audio, staticFile, useCurrentFrame } from "remotion";
import { RealMediaStage } from "./components/RealMediaStage";
import { SakuCharacter } from "./components/SakuCharacter";
import { ScientificHUD } from "./components/ScientificHUD";
import { SubtitleBar } from "./components/SubtitleBar";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { HEIGHT, PALETTE, SCENES, WIDTH, lerp, smootherStep } from "./timeline";

export const SakuSainsVideo009: React.FC = () => {
  const frame = useCurrentFrame();

  const isStudioOutro = frame >= 1446;
  const sakuOpacity = isStudioOutro
    ? smootherStep((frame - 1446) / 14)
    : 0;
  const sakuScale = lerp(
    1.6,
    1.53,
    smootherStep((frame - 1446) / (SCENES.s5End - 1446))
  );

  return (
    <div
      style={{
        position: "relative",
        width: WIDTH,
        height: HEIGHT,
        overflow: "hidden",
        backgroundColor: isStudioOutro ? PALETTE.creamBg : PALETTE.tissueBg,
      }}
    >
      {isStudioOutro ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 610,
            backgroundColor: PALETTE.creamFloor,
          }}
        />
      ) : null}

      <WorldCanvas3D />
      <RealMediaStage />

      {isStudioOutro ? (
        <svg
          width={WIDTH}
          height={HEIGHT}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          style={{
            position: "absolute",
            inset: 0,
            opacity: sakuOpacity,
            pointerEvents: "none",
          }}
        >
          <SakuCharacter
            pose={frame < 1472 ? "explain" : "wave"}
            expression={frame < 1472 ? "curious" : "smile"}
            x={540}
            y={875}
            scale={sakuScale}
            gazeX={0}
          />
        </svg>
      ) : null}

      <ScientificHUD />
      <SubtitleBar />

      <Audio src={staticFile("audio/final-mix.mp3")} volume={1} />
    </div>
  );
};
