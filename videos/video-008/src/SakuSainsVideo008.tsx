import React from "react";
import { Audio, staticFile, useCurrentFrame } from "remotion";
import { RealMediaStage } from "./components/RealMediaStage";
import { SakuCharacter } from "./components/SakuCharacter";
import { ScientificHUD } from "./components/ScientificHUD";
import { SubtitleBar } from "./components/SubtitleBar";
import { WorldCanvas3D } from "./three/WorldCanvas3D";
import { HEIGHT, SCENES, WIDTH, lerp, smootherStep } from "./timeline";

export const SakuSainsVideo008: React.FC = () => {
  const frame = useCurrentFrame();

  const isStudioScene =
    (frame >= SCENES.s2Start - 10 && frame < SCENES.s3Start) ||
    frame >= SCENES.s6Start;

  const showSakuIntro = frame >= SCENES.s2Start - 6 && frame < SCENES.s3Start + 6;
  const showSakuOutro = frame >= SCENES.s6Start - 6;

  const sakuIntroOpacity = showSakuIntro
    ? Math.min(
        smootherStep((frame - (SCENES.s2Start - 6)) / 10),
        smootherStep((SCENES.s3Start + 6 - frame) / 10)
      )
    : 0;

  const sakuIntroScale = lerp(
    1.54,
    1.62,
    smootherStep((frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start))
  );

  const sakuOutroOpacity = showSakuOutro
    ? smootherStep((frame - (SCENES.s6Start - 6)) / 12)
    : 0;

  const sakuOutroScale = lerp(
    1.62,
    1.54,
    smootherStep((frame - SCENES.s6Start) / (SCENES.s6End - SCENES.s6Start))
  );

  return (
    <div
      style={{
        position: "relative",
        width: WIDTH,
        height: HEIGHT,
        overflow: "hidden",
        backgroundColor: isStudioScene ? "#F6EFE6" : "#111827",
      }}
    >
      {isStudioScene ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 610,
            backgroundColor: "#E7DACB",
          }}
        />
      ) : null}

      <WorldCanvas3D />
      <RealMediaStage />

      {showSakuIntro ? (
        <svg
          width={WIDTH}
          height={HEIGHT}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          style={{
            position: "absolute",
            inset: 0,
            opacity: sakuIntroOpacity,
            pointerEvents: "none",
          }}
        >
          <SakuCharacter
            pose="explain"
            expression="curious"
            x={540}
            y={865}
            scale={sakuIntroScale}
            gazeX={0.12}
          />
        </svg>
      ) : null}

      {showSakuOutro ? (
        <svg
          width={WIDTH}
          height={HEIGHT}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          style={{
            position: "absolute",
            inset: 0,
            opacity: sakuOutroOpacity,
            pointerEvents: "none",
          }}
        >
          <SakuCharacter
            pose={frame < 1465 ? "point" : "wave"}
            expression={frame < 1465 ? "curious" : "smile"}
            x={540}
            y={875}
            scale={sakuOutroScale}
            gazeX={0}
          />
        </svg>
      ) : null}

      <ScientificHUD />
      <SubtitleBar />

      <Audio src={staticFile("audio/preview-mix.mp3")} volume={1} />
    </div>
  );
};
