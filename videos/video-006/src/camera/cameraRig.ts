import { lerp, smootherStep } from "../timeline";

export interface CameraPose {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
  roll: number;
}

interface CamKey {
  f: number;
  pose: CameraPose;
}

const KEYS: CamKey[] = [
  {
    f: 390,
    pose: { pos: [0.0, 1.55, 6.4], look: [0.0, 1.25, 0.0], fov: 38, roll: 0.0 },
  },
  {
    f: 584,
    pose: { pos: [0.22, 1.52, 5.45], look: [0.0, 1.28, 0.0], fov: 36, roll: 0.008 },
  },
  {
    f: 585,
    pose: { pos: [0.35, 3.2, 6.4], look: [0.0, 0.2, 0.0], fov: 40, roll: 0.0 },
  },
  {
    f: 740,
    pose: { pos: [1.1, 1.35, 5.85], look: [-0.08, 0.02, 0.0], fov: 38, roll: -0.01 },
  },
  {
    f: 929,
    pose: { pos: [0.35, 0.92, 5.4], look: [-0.05, 0.02, 0.0], fov: 37, roll: 0.005 },
  },
  {
    f: 930,
    pose: { pos: [0.32, 0.9, 5.35], look: [-0.05, 0.02, 0.0], fov: 37, roll: 0.005 },
  },
  {
    f: 1070,
    pose: { pos: [-0.85, 0.92, 5.05], look: [-0.04, 0.14, 0.0], fov: 36, roll: -0.012 },
  },
  {
    f: 1214,
    pose: { pos: [0.6, 1.18, 5.25], look: [-0.04, 0.18, 0.0], fov: 36, roll: 0.008 },
  },
  {
    f: 1335,
    pose: { pos: [0.0, 1.85, 7.25], look: [0.0, 0.35, 0.0], fov: 39, roll: 0.0 },
  },
  {
    f: 1469,
    pose: { pos: [0.35, 1.72, 6.75], look: [0.0, 0.38, 0.0], fov: 38, roll: -0.008 },
  },
  {
    f: 1470,
    pose: { pos: [0.18, 1.54, 5.65], look: [0.0, 1.26, 0.0], fov: 37, roll: 0.006 },
  },
  {
    f: 1559,
    pose: { pos: [-0.12, 1.58, 6.25], look: [0.0, 1.24, 0.0], fov: 39, roll: -0.005 },
  },
];

export function getCameraPose(frame: number): CameraPose {
  if (frame <= KEYS[0].f) {
    return KEYS[0].pose;
  }
  const last = KEYS[KEYS.length - 1];
  if (frame >= last.f) {
    return last.pose;
  }

  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i];
    const b = KEYS[i + 1];
    if (frame >= a.f && frame <= b.f) {
      if (b.f - a.f <= 1) {
        return b.pose;
      }
      const t = smootherStep(a.f, b.f, frame);
      return {
        pos: [
          lerp(a.pose.pos[0], b.pose.pos[0], t),
          lerp(a.pose.pos[1], b.pose.pos[1], t),
          lerp(a.pose.pos[2], b.pose.pos[2], t),
        ],
        look: [
          lerp(a.pose.look[0], b.pose.look[0], t),
          lerp(a.pose.look[1], b.pose.look[1], t),
          lerp(a.pose.look[2], b.pose.look[2], t),
        ],
        fov: lerp(a.pose.fov, b.pose.fov, t),
        roll: lerp(a.pose.roll, b.pose.roll, t),
      };
    }
  }
  return last.pose;
}
