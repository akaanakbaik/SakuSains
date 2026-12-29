import { POP_TIMING, SCENES, clamp, easeInOutQuad, evalEase, smootherStep } from "../timeline";

export interface CameraState {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
}

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

const lerpVec3 = (
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

export const getCameraState = (frame: number): CameraState => {
  if (frame < SCENES.s3Start) {
    const u = clamp((frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start), 0, 1);
    const t = evalEase(easeInOutQuad, u);
    const drift = Math.sin(frame * 0.028) * 0.06;
    return {
      pos: lerpVec3([1.85, 2.75, 9.4], [0.35 + drift, 1.35, 7.6], t),
      look: lerpVec3([0, 0.05, 0], [0, 0.08, 0], t),
      fov: lerp(42, 39, t),
    };
  }

  if (frame < SCENES.s4Start) {
    const u = clamp((frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start), 0, 1);
    const t = smootherStep(u);
    const arc = lerp(0.28, -0.22, t);
    const dist = lerp(9.2, 8.6, t);
    return {
      pos: [Math.sin(arc) * dist, lerp(0.45, 0.16, t), Math.cos(arc) * dist],
      look: [-0.08, -0.05, 0],
      fov: lerp(40, 39, t),
    };
  }

  if (frame < SCENES.s5aStart) {
    const u = clamp((frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start), 0, 1);
    const t = evalEase(easeInOutQuad, u);
    const tension = u > 0.72 ? (u - 0.72) / 0.28 : 0;
    const shakeX = Math.sin(frame * 0.75) * 0.045 * tension;
    const shakeY = Math.cos(frame * 0.92) * 0.032 * tension;
    const arc = lerp(-0.18, 0.18, t);
    const dist = lerp(8.9, 8.1, t);
    return {
      pos: [Math.sin(arc) * dist + shakeX, lerp(0.32, 0.18, t) + shakeY, Math.cos(arc) * dist],
      look: [0, 0.05, 0],
      fov: lerp(40, 39, t),
    };
  }

  if (frame < SCENES.s6aStart) {
    const u = clamp((frame - SCENES.s5aStart) / (SCENES.s5aEnd - SCENES.s5aStart), 0, 1);
    const beforePop = frame < POP_TIMING.popBurst;
    if (beforePop) {
      const p = clamp((frame - SCENES.s5aStart) / (POP_TIMING.popBurst - SCENES.s5aStart), 0, 1);
      const t = smootherStep(p);
      return {
        pos: lerpVec3([0.55, 0.52, 8.2], [0.28, 0.42, 7.8], t),
        look: lerpVec3([0, 0.02, 0], [0, 0.1, 0], t),
        fov: lerp(39, 38, t),
      };
    }
    const postU = clamp((frame - POP_TIMING.popBurst) / (SCENES.s5aEnd - POP_TIMING.popBurst), 0, 1);
    const t = smootherStep(postU);
    const jumpTrack =
      frame >= POP_TIMING.jumpStart && frame <= POP_TIMING.jumpEnd
        ? Math.sin(clamp((frame - POP_TIMING.jumpStart) / (POP_TIMING.jumpEnd - POP_TIMING.jumpStart), 0, 1) * Math.PI) * 1.35
        : Math.sin(u * Math.PI) * 0.2;
    return {
      pos: lerpVec3([0.3, 0.72, 9.8], [-1.05, 1.55 + jumpTrack * 0.3, 11.4], t),
      look: [0, 0.18 + jumpTrack * 0.58, 0],
      fov: lerp(41, 43, t),
    };
  }

  const u = clamp((frame - SCENES.s6aStart) / (SCENES.s6aEnd - SCENES.s6aStart), 0, 1);
  const arc = lerp(-0.42, 0.4, smootherStep(u));
  const dist = lerp(9.8, 9.2, smootherStep(u));
  return {
    pos: [Math.sin(arc) * dist, lerp(0.8, 0.42, u), Math.cos(arc) * dist],
    look: [0, 0.06, 0],
    fov: lerp(41, 40, u),
  };
};
