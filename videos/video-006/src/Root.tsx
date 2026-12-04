import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timeline";
import { SakuSainsVideo006 } from "./SakuSainsVideo006";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SakuSainsVideo006"
      component={SakuSainsVideo006}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ audioSrc: "audio/preview-bed.mp3" }}
    />
  );
};
