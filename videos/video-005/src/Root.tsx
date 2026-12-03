import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo005 } from "./SakuSainsVideo005";
import { DURATION_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo005"
      component={SakuSainsVideo005}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
