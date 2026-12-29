import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo013 } from "./SakuSainsVideo013";
import { DURATION_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo013"
      component={SakuSainsVideo013}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
