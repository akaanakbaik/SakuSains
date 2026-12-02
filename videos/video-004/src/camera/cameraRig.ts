import { lerp, smootherStep } from "../timeline";

export interface CameraKeyframeState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  roll: number;
}

interface CameraCue {
  frame: number;
  cut?: boolean;
  state: CameraKeyframeState;
}

const CAMERA_CUES: CameraCue[] = [
  {
    frame: 0,
    state: {
      position: [2.05, 2.35, 5.55],
      target: [-0.08, 0.55, -0.35],
      fov: 40,
      roll: -0.012,
    },
  },
  {
    frame: 105,
    state: {
      position: [1.05, 1.82, 3.35],
      target: [-0.24, 0.78, -0.68],
      fov: 38,
      roll: 0.008,
    },
  },
  {
    frame: 179,
    state: {
      position: [0.26, 1.42, 1.38],
      target: [-0.28, 0.86, -0.92],
      fov: 35,
      roll: 0.016,
    },
  },
  {
    frame: 180,
    cut: true,
    state: {
      position: [0.35, 0.35, 6.25],
      target: [0.0, -0.08, 0.0],
      fov: 38,
      roll: -0.01,
    },
  },
  {
    frame: 305,
    state: {
      position: [3.65, 0.45, 4.65],
      target: [0.0, 0.02, -0.06],
      fov: 37,
      roll: 0.014,
    },
  },
  {
    frame: 395,
    state: {
      position: [5.65, 0.44, 0.65],
      target: [0.0, 0.02, -0.1],
      fov: 37,
      roll: 0.0,
    },
  },
  {
    frame: 479,
    state: {
      position: [4.55, 0.42, -3.65],
      target: [0.0, 0.02, -0.14],
      fov: 37,
      roll: -0.014,
    },
  },
  {
    frame: 545,
    state: {
      position: [2.85, -0.05, 5.85],
      target: [0.0, -0.12, 0.0],
      fov: 39,
      roll: 0.01,
    },
  },
  {
    frame: 809,
    state: {
      position: [2.15, -0.18, 6.15],
      target: [0.0, -0.22, 0.0],
      fov: 38,
      roll: -0.008,
    },
  },
  {
    frame: 810,
    cut: true,
    state: {
      position: [-1.15, 0.28, 3.25],
      target: [0.08, 0.06, 0.0],
      fov: 36,
      roll: 0.018,
    },
  },
  {
    frame: 912,
    state: {
      position: [0.48, 0.16, 2.65],
      target: [0.05, 0.04, -0.12],
      fov: 35,
      roll: -0.012,
    },
  },
  {
    frame: 955,
    state: {
      position: [-3.95, 0.42, 4.55],
      target: [0.0, -0.04, 0.06],
      fov: 37,
      roll: 0.01,
    },
  },
  {
    frame: 1034,
    state: {
      position: [-2.85, 0.28, 3.95],
      target: [0.0, 0.02, 0.04],
      fov: 36,
      roll: -0.008,
    },
  },
  {
    frame: 1049,
    state: {
      position: [-0.32, 0.12, 1.28],
      target: [0.0, 0.08, 0.0],
      fov: 33,
      roll: 0.016,
    },
  },
  {
    frame: 1050,
    cut: true,
    state: {
      position: [-1.25, 0.88, 5.45],
      target: [-0.08, 0.52, -0.25],
      fov: 40,
      roll: -0.018,
    },
  },
  {
    frame: 1165,
    state: {
      position: [0.18, 1.08, 4.75],
      target: [0.08, 0.62, -0.35],
      fov: 39,
      roll: 0.015,
    },
  },
  {
    frame: 1259,
    state: {
      position: [1.15, 1.24, 4.25],
      target: [0.22, 0.72, -0.45],
      fov: 38,
      roll: 0.02,
    },
  },
  {
    frame: 1260,
    cut: true,
    state: {
      position: [0.0, 0.22, 6.2],
      target: [0.52, -0.08, 0.0],
      fov: 38,
      roll: 0.0,
    },
  },
  {
    frame: 1530,
    state: {
      position: [0.24, 0.28, 5.78],
      target: [0.46, -0.05, 0.0],
      fov: 37,
      roll: 0.006,
    },
  },
];

export function sampleCameraState(frame: number): CameraKeyframeState {
  let prev = CAMERA_CUES[0];
  let next = CAMERA_CUES[CAMERA_CUES.length - 1];

  for (let i = 0; i < CAMERA_CUES.length - 1; i++) {
    const a = CAMERA_CUES[i];
    const b = CAMERA_CUES[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      prev = a;
      next = b;
      break;
    }
  }

  const t = next.cut
    ? frame >= next.frame
      ? 1
      : 0
    : smootherStep(prev.frame, next.frame, frame);

  const driftX = Math.sin(frame * 0.037) * 0.03;
  const driftY = Math.cos(frame * 0.029) * 0.024;
  const driftZ = Math.sin(frame * 0.023) * 0.026;

  return {
    position: [
      lerp(prev.state.position[0], next.state.position[0], t) + driftX,
      lerp(prev.state.position[1], next.state.position[1], t) + driftY,
      lerp(prev.state.position[2], next.state.position[2], t) + driftZ,
    ],
    target: [
      lerp(prev.state.target[0], next.state.target[0], t),
      lerp(prev.state.target[1], next.state.target[1], t),
      lerp(prev.state.target[2], next.state.target[2], t),
    ],
    fov: lerp(prev.state.fov, next.state.fov, t),
    roll:
      lerp(prev.state.roll, next.state.roll, t) +
      Math.sin(frame * 0.021) * 0.003,
  };
}
