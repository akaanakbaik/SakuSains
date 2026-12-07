import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo009 } from "./SakuSainsVideo009";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo009"
      component={SakuSainsVideo009}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
