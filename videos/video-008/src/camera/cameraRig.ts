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

const cameraCreep = (frame: number, amp = 0.042): [number, number, number] => [
  Math.sin(frame * 0.031) * amp,
  Math.cos(frame * 0.024) * amp * 0.7,
  Math.sin(frame * 0.019) * amp * 0.5,
];

export const getCameraState = (frame: number): CameraState => {
  const creep = cameraCreep(frame);

  if (frame < SCENES.s4Start) {
    const t = smootherStep(
      (frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start)
    );
    const pos = lerpVec3([-1.25, 1.35, 5.55], [0.48, 0.92, 4.15], t);
    const target = lerpVec3([-0.15, 0.05, 0], [0.15, 0.02, 0.08], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target,
      fov: lerp(42, 37.5, t),
    };
  }

  if (frame < SCENES.s5Start) {
    const raw = (frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start);
    if (raw < 0.5) {
      const t = smootherStep(raw / 0.5);
      const pos = lerpVec3([2.4, 0.45, 5.2], [0.35, 0.25, 5.65], t);
      const target = lerpVec3([0.25, 0.05, 0.35], [0.0, -0.18, 0.05], t);
      return {
        pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
        target,
        fov: lerp(40, 38, t),
      };
    }
    const t = smootherStep((raw - 0.5) / 0.5);
    const pos = lerpVec3([0.35, 0.25, 5.65], [-1.75, -0.05, 5.15], t);
    const target = lerpVec3([0.0, -0.18, 0.05], [-0.15, -0.35, -0.15], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target,
      fov: lerp(38, 36.5, t),
    };
  }

  const localF = frame - SCENES.s5Start;
  const dur = SCENES.s5End - SCENES.s5Start;
  const raw = localF / dur;
  const burstFrame = Math.floor(dur * 0.58);
  const sinceBurst = localF - burstFrame;
  const kick =
    sinceBurst >= 0 && sinceBurst < 7
      ? (sinceBurst % 2 === 0 ? 1 : -1) * 0.09 * (1 - sinceBurst / 7)
      : 0;

  if (raw < 0.58) {
    const t = smootherStep(raw / 0.58);
    const pos = lerpVec3([0.0, 0.22, 7.25], [0.22, 0.14, 6.45], t);
    return {
      pos: [pos[0] + creep[0], pos[1] + creep[1], pos[2] + creep[2]],
      target: [0, 0.02, 0],
      fov: lerp(41, 38.5, t),
    };
  }

  const t = smootherStep((raw - 0.58) / 0.42);
  const pos = lerpVec3([0.22, 0.14, 6.45], [-0.26, 0.48, 7.65], t);
  const target = lerpVec3([0, 0.02, 0], [0, 0.28, 0], t);
  return {
    pos: [pos[0] + creep[0] + kick, pos[1] + creep[1] + kick * 0.6, pos[2] + creep[2]],
    target,
    fov: lerp(38.5, 43, t),
  };
};
