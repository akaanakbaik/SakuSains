import React from "react";
import { Composition } from "remotion";
import { SakuSainsVideo015 } from "./SakuSainsVideo015";
import { TOTAL_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./timeline";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="SakuSainsVideo015"
    component={SakuSainsVideo015}
    durationInFrames={TOTAL_FRAMES}
    fps={VIDEO_FPS}
    width={VIDEO_WIDTH}
    height={VIDEO_HEIGHT}
  />
);
