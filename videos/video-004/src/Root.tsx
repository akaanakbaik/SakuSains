import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo004 } from "./SakuSainsVideo004";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo004"
      component={SakuSainsVideo004}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
