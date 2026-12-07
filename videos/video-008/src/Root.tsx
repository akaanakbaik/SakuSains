import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo008 } from "./SakuSainsVideo008";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo008"
      component={SakuSainsVideo008}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
