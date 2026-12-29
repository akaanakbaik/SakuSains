import { SCENES, easeInOutCubic, evalEase, lerp } from "../timeline";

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
  if (frame < SCENES.s2Start) {
    const t = frame / SCENES.s1End;
    const e = evalEase(easeInOutCubic, t);
    return {
      pos: lerpVec3([-1.3, 2.35, 7.6], [-0.4, 1.95, 6.65], e),
      look: lerpVec3([0.22, 0.35, 0], [0.28, 0.32, 0], e),
      fov: lerp(42, 39, e),
    };
  }

  if (frame < SCENES.s3Start) {
    const t = (frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start);
    const e = evalEase(easeInOutCubic, t);
    return {
      pos: lerpVec3([0.1, 1.75, 6.75], [0.55, 1.55, 6.15], e),
      look: lerpVec3([0.18, 0.42, 0], [0.24, 0.34, 0], e),
      fov: lerp(41, 39, e),
    };
  }

  if (frame < SCENES.s4Start) {
    const t = (frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start);
    const angle = lerp(-0.36, 0.44, evalEase(easeInOutCubic, t));
    const radius = lerp(7.8, 6.95, evalEase(easeInOutCubic, t));
    return {
      pos: [Math.sin(angle) * radius + 0.25, lerp(2.2, 2.65, t), Math.cos(angle) * radius],
      look: lerpVec3([0.26, 0.48, 0], [0.18, 0.44, 0], t),
      fov: lerp(43, 41, t),
    };
  }

  if (frame < SCENES.s5Start) {
    const t = (frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start);
    const e = evalEase(easeInOutCubic, t);
    return {
      pos: lerpVec3([-0.25, 0.45, 9.6], [0.35, 0.25, 8.55], e),
      look: lerpVec3([0, 0.08, 0], [0.05, 0.04, 0], e),
      fov: lerp(44, 42, e),
    };
  }

  if (frame < SCENES.s6Start) {
    const t = (frame - SCENES.s5Start) / (SCENES.s5End - SCENES.s5Start);
    const e = evalEase(easeInOutCubic, t);
    return {
      pos: lerpVec3([0.35, 0.25, 8.55], [-0.35, 0.42, 8.15], e),
      look: lerpVec3([0.05, 0.04, 0], [0.08, 0.05, 0], e),
      fov: lerp(42, 41, e),
    };
  }

  if (frame < SCENES.s7Start) {
    const t = (frame - SCENES.s6Start) / (SCENES.s6End - SCENES.s6Start);
    const e = evalEase(easeInOutCubic, t);
    const punch = t > 0.85 ? Math.sin(((t - 0.85) / 0.15) * Math.PI) * 0.22 : 0;
    return {
      pos: lerpVec3([-0.8, 2.15, 7.6], [0.32, 1.72, 6.2 - punch], e),
      look: lerpVec3([0.16, 0.36, 0], [0.34, 0.32, 0], e),
      fov: lerp(42, 39, e),
    };
  }

  if (frame < SCENES.s8Start) {
    const t = (frame - SCENES.s7Start) / (SCENES.s7End - SCENES.s7Start);
    const e = evalEase(easeInOutCubic, t);
    return {
      pos: lerpVec3([-0.45, 3.65, 8.6], [0.32, 3.35, 7.95], e),
      look: lerpVec3([-0.08, 0.24, 0], [0.02, 0.2, 0.06], e),
      fov: lerp(44, 42, e),
    };
  }

  const t = (frame - SCENES.s8Start) / (SCENES.s8End - SCENES.s8Start);
  const e = evalEase(easeInOutCubic, t);
  return {
    pos: lerpVec3([0.36, 1.75, 6.5], [-0.28, 2.15, 7.6], e),
    look: lerpVec3([0.3, 0.32, 0], [0.22, 0.34, 0], e),
    fov: lerp(39, 42, e),
  };
};
