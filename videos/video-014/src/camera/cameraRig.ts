import { SCENES, clamp, evalEase, easeInOutCubic, easeInOutQuad, lerp } from "../timeline";

export interface CameraState {
  pos: [number, number, number];
  look: [number, number, number];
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

export const getCameraState = (frame: number): CameraState => {
  if (frame < SCENES.s4Start) {
    const t = evalEase(
      easeInOutCubic,
      clamp((frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start), 0, 1)
    );
    const orbit = Math.sin(t * Math.PI) * 0.35;
    const pos = lerpVec3([0.35, 5.4, 4.1], [0.1, 2.55, 1.95], t);
    return {
      pos: [pos[0] + orbit, pos[1], pos[2]],
      look: lerpVec3([0.0, 0.12, -0.15], [0.0, 0.16, -0.82], t),
      fov: lerp(42, 34, t),
    };
  }

  if (frame < SCENES.s5Start) {
    const t = evalEase(
      easeInOutQuad,
      clamp((frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start), 0, 1)
    );
    const arc = Math.sin(t * Math.PI * 0.9) * 0.5;
    return {
      pos: [lerp(2.9, -1.2, t), lerp(2.05, 1.48, t), lerp(4.85, 3.55, t) + arc * 0.2],
      look: [lerp(0.15, 0.0, t), lerp(0.95, 1.12, t), lerp(0.0, -0.2, t)],
      fov: lerp(38, 33, t),
    };
  }

  if (frame < SCENES.s6Start) {
    const t = evalEase(
      easeInOutCubic,
      clamp((frame - SCENES.s5Start) / (SCENES.s5End - SCENES.s5Start), 0, 1)
    );
    return {
      pos: lerpVec3([2.1, 2.25, 4.45], [0.55, 0.96, 2.65], t),
      look: lerpVec3([0.0, 1.05, 0.0], [0.0, 0.28, 0.0], t),
      fov: lerp(36, 30, t),
    };
  }

  if (frame < SCENES.s7Start) {
    const t = evalEase(
      easeInOutQuad,
      clamp((frame - SCENES.s6Start) / (SCENES.s6End - SCENES.s6Start), 0, 1)
    );
    const drift = Math.sin(t * Math.PI) * 0.12;
    return {
      pos: [lerp(0.55, -0.32, t), lerp(0.96, 0.62, t) + drift * 0.18, lerp(2.65, 2.15, t)],
      look: lerpVec3([0.0, 0.28, 0.0], [0.0, 0.14, 0.0], t),
      fov: lerp(30, 28, t),
    };
  }

  const t = evalEase(
    easeInOutQuad,
    clamp((frame - SCENES.s7Start) / (SCENES.s7End - SCENES.s7Start), 0, 1)
  );
  const breath = Math.sin(t * Math.PI) * 0.16;
  return {
    pos: [lerp(0.35, -0.25, t), lerp(1.85, 1.65, t) + breath * 0.2, lerp(6.6, 5.9, t)],
    look: lerpVec3([0.1, 0.88, 0.0], [0.05, 1.12, 0.0], t),
    fov: lerp(36, 33, t),
  };
};
