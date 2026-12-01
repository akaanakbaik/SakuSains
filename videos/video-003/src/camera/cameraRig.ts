import {
  HICCUP_BEATS,
  microRecoilKick,
  smootherStep,
} from "../timeline";

export interface CameraKeyframeState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  roll: number;
}

interface CameraCue {
  frame: number;
  state: CameraKeyframeState;
}

const CAMERA_CUES: CameraCue[] = [
  {
    frame: 317,
    state: {
      position: [0.0, 0.35, 9.4],
      target: [0.0, -0.25, 0.0],
      fov: 40,
      roll: 0.0,
    },
  },
  {
    frame: 440,
    state: {
      position: [0.55, -0.15, 6.45],
      target: [0.0, -0.42, 0.0],
      fov: 38,
      roll: 0.014,
    },
  },
  {
    frame: 515,
    state: {
      position: [1.35, -0.2, 6.2],
      target: [0.0, -0.45, 0.0],
      fov: 38,
      roll: 0.018,
    },
  },
  {
    frame: 665,
    state: {
      position: [2.75, -0.15, 5.75],
      target: [0.0, -0.38, 0.0],
      fov: 37,
      roll: 0.022,
    },
  },
  {
    frame: 828,
    state: {
      position: [1.95, -0.2, 6.25],
      target: [0.0, -0.42, 0.0],
      fov: 38,
      roll: 0.01,
    },
  },
  {
    frame: 910,
    state: {
      position: [-0.65, -0.95, 6.4],
      target: [-0.1, -0.95, 0.0],
      fov: 39,
      roll: -0.014,
    },
  },
  {
    frame: 1020,
    state: {
      position: [0.45, 2.25, 5.85],
      target: [0.0, 2.05, 0.0],
      fov: 38,
      roll: 0.014,
    },
  },
  {
    frame: 1148,
    state: {
      position: [0.65, 0.45, 6.35],
      target: [0.0, -0.1, 0.0],
      fov: 38,
      roll: 0.0,
    },
  },
  {
    frame: 1190,
    state: {
      position: [0.0, 3.05, 2.15],
      target: [0.0, 1.98, 0.0],
      fov: 34,
      roll: 0.0,
    },
  },
  {
    frame: 1360,
    state: {
      position: [0.16, 2.95, 1.92],
      target: [0.0, 1.98, 0.0],
      fov: 32,
      roll: 0.012,
    },
  },
  {
    frame: 1428,
    state: {
      position: [-0.14, 3.0, 2.05],
      target: [0.0, 1.98, 0.0],
      fov: 33,
      roll: -0.01,
    },
  },
  {
    frame: 1495,
    state: {
      position: [1.35, 0.45, 8.6],
      target: [0.0, 0.05, 0.0],
      fov: 40,
      roll: 0.014,
    },
  },
  {
    frame: 1640,
    state: {
      position: [-1.35, 0.4, 8.85],
      target: [0.0, 0.05, 0.0],
      fov: 41,
      roll: -0.014,
    },
  },
  {
    frame: 1680,
    state: {
      position: [0.0, 0.45, 10.6],
      target: [0.0, 0.05, 0.0],
      fov: 43,
      roll: 0.0,
    },
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export function sampleCameraState(frame: number): CameraKeyframeState {
  if (frame <= CAMERA_CUES[0].frame) {
    return CAMERA_CUES[0].state;
  }
  const last = CAMERA_CUES[CAMERA_CUES.length - 1];
  if (frame >= last.frame) {
    return last.state;
  }

  let prev = CAMERA_CUES[0];
  let next = CAMERA_CUES[1];

  for (let i = 0; i < CAMERA_CUES.length - 1; i++) {
    if (frame >= CAMERA_CUES[i].frame && frame <= CAMERA_CUES[i + 1].frame) {
      prev = CAMERA_CUES[i];
      next = CAMERA_CUES[i + 1];
      break;
    }
  }

  const t = smootherStep(prev.frame, next.frame, frame);
  const basePos = lerpVec3(prev.state.position, next.state.position, t);
  const baseTarget = lerpVec3(prev.state.target, next.state.target, t);
  const baseFov = lerp(prev.state.fov, next.state.fov, t);
  const baseRoll = lerp(prev.state.roll, next.state.roll, t);

  const subtleDriftX = Math.sin(frame * 0.032) * 0.04;
  const subtleDriftY = Math.cos(frame * 0.025) * 0.03;

  const spasmKick =
    microRecoilKick(frame, HICCUP_BEATS.diaphragmSpasmOne) * 0.075 +
    microRecoilKick(frame, HICCUP_BEATS.diaphragmSpasmTwo) * 0.075 +
    microRecoilKick(frame, HICCUP_BEATS.reflexTriggerSpasm) * 0.05 +
    microRecoilKick(frame, HICCUP_BEATS.glottisSnapOne) * 0.045 +
    microRecoilKick(frame, HICCUP_BEATS.glottisSnapTwo) * 0.055 +
    microRecoilKick(frame, HICCUP_BEATS.systemCycleGlottis) * 0.04;

  return {
    position: [
      basePos[0] + subtleDriftX,
      basePos[1] + subtleDriftY + spasmKick,
      basePos[2],
    ],
    target: [baseTarget[0], baseTarget[1] + spasmKick * 0.35, baseTarget[2]],
    fov: baseFov,
    roll: baseRoll + spasmKick * 0.08,
  };
}
