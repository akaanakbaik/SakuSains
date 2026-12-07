import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo010 } from "./SakuSainsVideo010";
import { DURATION_FRAMES, FPS, HEIGHT, WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo010"
      component={SakuSainsVideo010}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
