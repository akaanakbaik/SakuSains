import { lerp, smootherStep } from "../timeline";

export interface CameraPose {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
  roll: number;
}

interface Keyframe extends CameraPose {
  f: number;
}

const CAMERA_KEYS: Keyframe[] = [
  // S2: Study Room 3D (252 - 486) — warm medium shot with gentle dolly-in to Saku
  { f: 252, pos: [0.2, 1.55, 5.4], look: [0.0, 1.25, 0.0], fov: 40, roll: 0.0 },
  { f: 360, pos: [0.55, 1.52, 4.7], look: [0.35, 1.28, 0.0], fov: 38, roll: -0.008 },
  { f: 486, pos: [0.85, 1.48, 4.15], look: [0.55, 1.3, 0.0], fov: 36, roll: -0.012 },

  // S4: Zoom-through into 3D Brain (900 - 1032)
  { f: 895, pos: [0.0, 0.55, 10.5], look: [0.0, 0.35, 0.0], fov: 42, roll: 0.0 },
  { f: 965, pos: [1.4, 0.52, 8.2], look: [0.0, 0.35, 0.0], fov: 39, roll: 0.01 },
  { f: 1032, pos: [3.4, 0.55, 6.8], look: [0.0, 0.36, 0.0], fov: 38, roll: 0.014 },

  // S5: Smooth circular orbit around SocialBrain3D (1032 - 1323) with full brain framed cleanly
  { f: 1110, pos: [6.4, 0.68, 4.1], look: [0.0, 0.36, 0.0], fov: 38, roll: 0.012 },
  { f: 1190, pos: [4.8, 0.78, -5.6], look: [0.0, 0.36, 0.0], fov: 38, roll: -0.008 },
  { f: 1260, pos: [-4.2, 0.72, -6.1], look: [0.0, 0.36, 0.0], fov: 38, roll: -0.012 },
  { f: 1323, pos: [-5.8, 0.62, 4.6], look: [0.0, 0.36, 0.0], fov: 39, roll: -0.005 },

  // S6: Return to warm Study Room 3D (1390 - 1620) — gentle pull-back to Saku
  { f: 1390, pos: [0.35, 1.5, 4.3], look: [0.0, 1.25, 0.0], fov: 37, roll: 0.0 },
  { f: 1510, pos: [0.1, 1.54, 4.85], look: [0.0, 1.26, 0.0], fov: 39, roll: 0.006 },
  { f: 1620, pos: [-0.1, 1.58, 5.3], look: [0.0, 1.26, 0.0], fov: 40, roll: 0.0 },
];

export function getCameraPose(frame: number): CameraPose {
  if (frame <= CAMERA_KEYS[0].f) {
    return CAMERA_KEYS[0];
  }
  const last = CAMERA_KEYS[CAMERA_KEYS.length - 1];
  if (frame >= last.f) {
    return last;
  }

  for (let i = 0; i < CAMERA_KEYS.length - 1; i++) {
    const a = CAMERA_KEYS[i];
    const b = CAMERA_KEYS[i + 1];
    if (frame >= a.f && frame <= b.f) {
      const t = smootherStep(a.f, b.f, frame);
      return {
        pos: [
          lerp(a.pos[0], b.pos[0], t),
          lerp(a.pos[1], b.pos[1], t),
          lerp(a.pos[2], b.pos[2], t),
        ],
        look: [
          lerp(a.look[0], b.look[0], t),
          lerp(a.look[1], b.look[1], t),
          lerp(a.look[2], b.look[2], t),
        ],
        fov: lerp(a.fov, b.fov, t),
        roll: lerp(a.roll, b.roll, t),
      };
    }
  }
  return last;
}
