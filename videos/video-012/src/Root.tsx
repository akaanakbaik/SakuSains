import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo012 } from "./SakuSainsVideo012";
import { DURATION_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo012"
      component={SakuSainsVideo012}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
