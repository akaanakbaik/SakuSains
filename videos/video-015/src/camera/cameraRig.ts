import { PALETTE, SCENES, clamp, easeInOutCubic, easeOutCubic, evalEase, lerp, rangeProgress } from "../timeline";

export interface CameraState {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
}

export const getCameraState = (frame: number): CameraState => {
  if (frame < SCENES.s3Start) {
    const p = rangeProgress(frame, SCENES.s2Start, SCENES.s3Start);
    const e = evalEase(easeInOutCubic, p);
    return {
      pos: [lerp(0.15, 0.0, e), lerp(-0.1, 0.14, e), lerp(7.2, 4.9, e)],
      look: [0, lerp(0.0, 0.25, e), 0],
      fov: lerp(38, 35, e),
    };
  }

  if (frame < SCENES.s4Start) {
    const p = rangeProgress(frame, SCENES.s3Start, SCENES.s4Start);
    return {
      pos: [Math.sin(p * 1.4) * 0.22, 0.06 + p * 0.1, lerp(5.2, 3.8, p)],
      look: [0, 0.06, 0],
      fov: 36,
    };
  }

  if (frame < SCENES.s5Start) {
    const p = rangeProgress(frame, SCENES.s4Start, SCENES.s5Start);
    const angle = lerp(-0.24, 0.16, evalEase(easeInOutCubic, p));
    const dist = lerp(7.6, 6.4, p);
    return {
      pos: [Math.sin(angle) * dist, lerp(1.05, 0.68, p), Math.cos(angle) * dist],
      look: [0.22, 0.28, 0],
      fov: 35,
    };
  }

  if (frame < SCENES.s6Start) {
    const p = rangeProgress(frame, SCENES.s5Start, SCENES.s6Start);
    const lift = p < 0.5 ? lerp(0.28, 0.68, p * 2) : lerp(0.68, 0.42, (p - 0.5) * 2);
    return {
      pos: [lerp(-0.28, 0.28, p), lift, lerp(9.8, 8.9, p)],
      look: [0.05, 0.42, 0],
      fov: 34,
    };
  }

  if (frame < SCENES.s7Start) {
    const p = rangeProgress(frame, SCENES.s6Start, SCENES.s7Start);
    const az = lerp(-0.28, 0.36, evalEase(easeInOutCubic, p));
    return {
      pos: [Math.sin(az) * 7.8, lerp(0.95, 1.38, Math.sin(p * Math.PI)), Math.cos(az) * 7.8],
      look: [0.05, 0.42, 0],
      fov: 35,
    };
  }

  if (frame < SCENES.s8Start) {
    const p = rangeProgress(frame, SCENES.s7Start, SCENES.s8Start);
    const az = lerp(0, 1.15, p);
    return {
      pos: [Math.sin(az) * lerp(6.8, 6.1, p), lerp(0.28, 0.68, p), Math.cos(az) * lerp(6.8, 6.1, p)],
      look: [0, 0.08, 0],
      fov: 36,
    };
  }

  if (frame < SCENES.s9Start) {
    const p = rangeProgress(frame, SCENES.s8Start, SCENES.s9Start);
    const popPull = frame >= SCENES.s8PopFrame
      ? evalEase(easeOutCubic, rangeProgress(frame, SCENES.s8PopFrame, SCENES.s8PopFrame + 48))
      : 0;
    return {
      pos: [
        lerp(-0.14, 0.22, p),
        lerp(1.25, 0.48, popPull) + (1 - popPull) * 0.22 * (1 - p),
        lerp(5.8, 7.6, popPull),
      ],
      look: [0, lerp(0.32, 0.1, popPull), 0],
      fov: 36,
    };
  }

  const p = rangeProgress(frame, SCENES.s9Start, SCENES.s10Start);
  return {
    pos: [lerp(-0.65, -0.35, p), 0.18 + Math.sin(p * Math.PI) * 0.1, lerp(6.8, 6.1, clamp(p))],
    look: [-0.08, 0.22, 0],
    fov: 35,
  };
};

export const SCENE_BG_COLORS = {
  labDark: PALETTE.labDark,
  studioBase: PALETTE.studioBase,
};
