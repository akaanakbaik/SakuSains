import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo007 } from "./SakuSainsVideo007";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo007"
      component={SakuSainsVideo007}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
