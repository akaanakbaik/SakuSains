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

const cameraCreep = (frame: number, amp = 0.045): [number, number, number] => [
  Math.sin(frame * 0.032) * amp,
  Math.cos(frame * 0.025) * amp * 0.7,
  Math.sin(frame * 0.02) * amp * 0.5,
];

export const getCameraState = (frame: number): CameraState => {
  const creep = cameraCreep(frame);

  if (frame < SCENES.s2End) {
    const t = smootherStep(
      (frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start)
    );
    const pos = lerpVec3([0, 0.35, 6.2], [0, 0.25, 5.4], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target: [0, 0.1, 0],
      fov: lerp(42, 40, t),
    };
  }

  if (frame < SCENES.s3End) {
    const t = smootherStep(
      (frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start)
    );
    const pos = lerpVec3([1.05, 2.85, 6.25], [-0.65, 2.05, 5.15], t);
    const target = lerpVec3([0, -0.08, 0.1], [0, -0.05, 0], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target,
      fov: lerp(42, 39, t),
    };
  }

  if (frame < SCENES.s4End) {
    const raw = (frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start);
    if (raw < 0.55) {
      const t = smootherStep(raw / 0.55);
      const pos = lerpVec3([-0.35, -0.35, 6.45], [0.22, 0.52, 5.85], t);
      const target = lerpVec3([0, -0.25, 0], [0, 0.28, 0], t);
      return {
        pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
        target,
        fov: lerp(40, 38.5, t),
      };
    }
    const t = smootherStep((raw - 0.55) / 0.45);
    const pos = lerpVec3([0.22, 0.52, 5.85], [0.38, 0.78, 5.55], t);
    const target = lerpVec3([0, 0.28, 0], [0.02, 0.48, 0], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target,
      fov: lerp(38.5, 37.5, t),
    };
  }

  if (frame < SCENES.s5End) {
    const raw = (frame - SCENES.s5Start) / (SCENES.s5End - SCENES.s5Start);
    if (raw < 0.5) {
      const t = smootherStep(raw / 0.5);
      const pos = lerpVec3([2.65, 0.65, 5.55], [0.3, 0.52, 6.05], t);
      const target = lerpVec3([0, 0.02, 0], [0.12, 0.0, 0.16], t);
      return {
        pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
        target,
        fov: lerp(40, 38, t),
      };
    }
    const t = smootherStep((raw - 0.5) / 0.5);
    const pos = lerpVec3([0.3, 0.52, 6.05], [-2.15, 0.48, 5.65], t);
    const target = lerpVec3([0.12, 0.0, 0.16], [0.18, -0.02, 0.22], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target,
      fov: lerp(38, 37, t),
    };
  }

  if (frame < SCENES.s6End) {
    const t = smootherStep(
      (frame - SCENES.s6Start) / (SCENES.s6End - SCENES.s6Start)
    );
    const pos = lerpVec3([0.0, 0.15, 8.65], [0.16, 0.12, 8.05], t);
    const target = lerpVec3([0.0, -0.05, 0], [0.12, -0.05, 0], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target,
      fov: lerp(41, 39.5, t),
    };
  }

  const t = smootherStep(
    (frame - SCENES.s7Start) / (SCENES.s7End - SCENES.s7Start)
  );
  const pos = lerpVec3([0, 0.25, 5.35], [0, 0.35, 6.05], t);
  return {
    pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
    target: [0, 0.1, 0],
    fov: lerp(40, 42, t),
  };
};
