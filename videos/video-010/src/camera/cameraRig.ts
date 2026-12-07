import { SCENES, smootherStep } from "../timeline";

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
    const t = smootherStep(
      (frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start)
    );
    const creep = Math.sin(frame * 0.022) * 0.08;
    return {
      pos: lerpVec3([1.2, 1.35, 9.2], [-0.35 + creep, 0.35, 6.75], t),
      look: lerpVec3([0, 0.15, 0], [0, -0.05, 0], t),
      fov: lerp(42, 39, t),
    };
  }

  if (frame < SCENES.s4Start) {
    const local = (frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start);
    if (local < 0.68) {
      const t = smootherStep(local / 0.68);
      const orbit = lerp(-0.5, 0.42, t);
      return {
        pos: [Math.sin(orbit) * 7.6, lerp(0.5, 0.15, t), Math.cos(orbit) * 7.6],
        look: [0, 0.1, 0],
        fov: lerp(40, 38, t),
      };
    }
    const t = smootherStep((local - 0.68) / 0.32);
    return {
      pos: lerpVec3([3.1, 0.15, 6.94], [0.4, 2.2, 7.1], t),
      look: lerpVec3([0, 0.1, 0], [0, 1.6, 0], t),
      fov: lerp(38, 41, t),
    };
  }

  if (frame < SCENES.s5Start) {
    const local = (frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start);
    if (local < 0.52) {
      const t = smootherStep(local / 0.52);
      return {
        pos: lerpVec3([0.3, -0.25, 8.6], [1.1, 0.2, 7.3], t),
        look: lerpVec3([0, 0.05, 0.4], [0.15, 0.05, 0.3], t),
        fov: lerp(40, 38, t),
      };
    }
    const t = smootherStep((local - 0.52) / 0.48);
    return {
      pos: lerpVec3([1.1, 0.2, 7.3], [3.8, 0.42, 6.8], t),
      look: lerpVec3([0.15, 0.05, 0.3], [0.45, 0.0, -0.3], t),
      fov: lerp(38, 40, t),
    };
  }

  const local = (frame - SCENES.s5Start) / (SCENES.s5End - SCENES.s5Start);
  const t = smootherStep(local);
  const creep = Math.sin(frame * 0.025) * 0.07;
  return {
    pos: lerpVec3([2.6, 1.45, 7.6], [-0.35 + creep, -0.1, 8.0], t),
    look: lerpVec3([0.35, 0.45, 0.15], [0, -0.05, 0.35], t),
    fov: lerp(39, 41, t),
  };
};
