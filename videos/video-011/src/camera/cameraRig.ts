import { SCENES, clamp, easeInOutQuad, evalEase, smootherStep } from "../timeline";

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
    const u = clamp(
      (frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start),
      0,
      1
    );
    const t = evalEase(easeInOutQuad, u);
    const creep = Math.sin(frame * 0.021) * 0.09;
    return {
      pos: lerpVec3([0.85, 1.85, 8.8], [-0.65 + creep, 0.45, 6.75], t),
      look: lerpVec3([0, 0.1, 0], [0, -0.1, 0], t),
      fov: lerp(41, 37, t),
    };
  }

  if (frame < SCENES.s4Start) {
    const u = clamp(
      (frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start),
      0,
      1
    );
    const t = smootherStep(u);
    const arc = lerp(0.32, -0.22, t);
    const dist = lerp(8.3, 7.2, t);
    return {
      pos: [Math.sin(arc) * dist, lerp(0.58, 0.22, t), Math.cos(arc) * dist],
      look: [0.1, 0.22, 0],
      fov: lerp(40, 38, t),
    };
  }

  if (frame < SCENES.s5aStart) {
    const u = clamp(
      (frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start),
      0,
      1
    );
    if (u < 0.56) {
      const t = smootherStep(u / 0.56);
      return {
        pos: lerpVec3([0.35, 1.9, 9.8], [1.4, 0.95, 9.6], t),
        look: lerpVec3([0, -0.08, 0], [0.28, 0.2, 0], t),
        fov: lerp(42, 41, t),
      };
    }
    const t = smootherStep((u - 0.56) / 0.44);
    const creep = Math.sin(frame * 0.025) * 0.06;
    return {
      pos: lerpVec3([1.4, 0.95, 9.6], [1.65 + creep, 0.72, 9.9], t),
      look: lerpVec3([0.28, 0.2, 0], [0.32, 0.28, 0], t),
      fov: lerp(41, 42, t),
    };
  }

  const u = clamp(
    (frame - SCENES.s5aStart) / (SCENES.s5aEnd - SCENES.s5aStart),
    0,
    1
  );
  const t = evalEase(easeInOutQuad, u);
  return {
    pos: lerpVec3([-1.25, 1.15, 8.7], [2.25, 0.48, 7.65], t),
    look: lerpVec3([-0.25, 0.12, 0], [0.65, 0.22, 0], t),
    fov: lerp(40, 38, t),
  };
};
