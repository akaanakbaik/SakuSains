import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo003 } from "./SakuSainsVideo003";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo003"
      component={SakuSainsVideo003}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
