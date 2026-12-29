import React, { useLayoutEffect, useRef } from "react";
import lottie, { AnimationItem } from "lottie-web";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import steamPopData from "../../public/lottie/steam-pop.json";
import { posMod } from "../timeline";

interface LottieAccentProps {
  startFrame: number;
  endFrame: number;
  opacity?: number;
}

export const LottieAccent: React.FC<LottieAccentProps> = ({
  startFrame,
  endFrame,
  opacity = 0.85,
}) => {
  const frame = useCurrentFrame();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const active = frame >= startFrame && frame < endFrame;

  useLayoutEffect(() => {
    if (!active || !containerRef.current) return;
    const handle = delayRender("lottie-steam-pop");
    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: "svg",
      loop: false,
      autoplay: false,
      animationData: structuredClone(steamPopData),
      rendererSettings: {
        preserveAspectRatio: "xMidYMid slice",
      },
    });
    animRef.current = anim;
    const local = posMod(frame - startFrame, steamPopData.op);
    anim.goToAndStop(local, true);
    continueRender(handle);
    return () => {
      anim.destroy();
      animRef.current = null;
    };
  }, [active]);

  useLayoutEffect(() => {
    if (!active || !animRef.current) return;
    const local = posMod(frame - startFrame, steamPopData.op);
    animRef.current.goToAndStop(local, true);
  }, [active, frame, startFrame]);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        pointerEvents: "none",
        opacity,
      }}
    />
  );
};
