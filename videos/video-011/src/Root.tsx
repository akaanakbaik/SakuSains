import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo011 } from "./SakuSainsVideo011";
import { DURATION_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo011"
      component={SakuSainsVideo011}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
