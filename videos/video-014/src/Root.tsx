import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo014 } from "./SakuSainsVideo014";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo014"
      component={SakuSainsVideo014}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
