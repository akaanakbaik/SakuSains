import { SCENES, lerp, smootherStep } from "../timeline";

export interface CameraState {
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
}

const lerpVec3 = (
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

const cameraCreep = (frame: number, amp = 0.04): [number, number, number] => [
  Math.sin(frame * 0.029) * amp,
  Math.cos(frame * 0.023) * amp * 0.7,
  Math.sin(frame * 0.017) * amp * 0.5,
];

export const getCameraState = (frame: number): CameraState => {
  const creep = cameraCreep(frame);

  if (frame < SCENES.s3Start) {
    const raw = (frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start);
    if (raw < 0.45) {
      const t = smootherStep(raw / 0.45);
      const pos = lerpVec3([0.1, 1.55, 6.4], [-0.85, 0.45, 4.9], t);
      const target = lerpVec3([0, 0.35, 0], [0, -0.05, 0], t);
      return {
        pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
        target,
        fov: lerp(42, 38, t),
      };
    }
    const t = smootherStep((raw - 0.45) / 0.55);
    const pos = lerpVec3([-0.85, 0.45, 4.9], [1.15, 0.65, 4.45], t);
    const target = lerpVec3([0, -0.05, 0], [0.05, 0.15, 0], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target,
      fov: lerp(38, 36.5, t),
    };
  }

  if (frame < SCENES.s4Start) {
    const raw = (frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start);
    if (raw < 0.5) {
      const t = smootherStep(raw / 0.5);
      const pos = lerpVec3([-1.15, 0.55, 5.2], [0.25, 0.95, 4.75], t);
      const target = lerpVec3([0, 0.2, 0], [0, 0.45, 0], t);
      return {
        pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
        target,
        fov: lerp(40, 37.5, t),
      };
    }
    const t = smootherStep((raw - 0.5) / 0.5);
    const pos = lerpVec3([0.25, 0.95, 4.75], [1.25, 1.35, 5.1], t);
    const target = lerpVec3([0, 0.45, 0], [0, 0.65, 0], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target,
      fov: lerp(37.5, 39, t),
    };
  }

  const raw = (frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start);
  if (raw < 0.55) {
    const t = smootherStep(raw / 0.55);
    const pos = lerpVec3([1.2, 0.4, 5.45], [-0.45, 0.72, 4.55], t);
    const target = lerpVec3([0, 0.05, 0], [0, 0.35, 0], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target,
      fov: lerp(41, 37.5, t),
    };
  }
  const t = smootherStep((raw - 0.55) / 0.45);
  const pos = lerpVec3([-0.45, 0.72, 4.55], [0.05, 1.25, 5.95], t);
  const target = lerpVec3([0, 0.35, 0], [0, 0.55, 0], t);
  return {
    pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
    target,
    fov: lerp(37.5, 41.5, t),
  };
};
