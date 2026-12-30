import { SCENES, VIDEO_FPS, easeInOutCubic, easeOutCubic, evalEase, isBlinking, isSpeaking, lerp, rangeProgress } from "../timeline";

export type SakuExpression =
  | "warm_smile"
  | "apologetic_warm"
  | "curious"
  | "amazed"
  | "explain_focused"
  | "blow_bubble"
  | "playful_surprised";

export type SakuHandPose =
  | "relaxed"
  | "open_greet"
  | "wave_warm"
  | "point_target"
  | "pinch_wand"
  | "palm_up_explain"
  | "both_open_wonder"
  | "present_outro";

export interface SakuPerfState {
  visible: boolean;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  torsoLeanDeg: number;
  hipShiftX: number;
  breathY: number;
  coatSwayDeg: number;
  headTiltDeg: number;
  headBobY: number;
  leftUpperDeg: number;
  leftElbowDeg: number;
  leftHand: SakuHandPose;
  rightUpperDeg: number;
  rightElbowDeg: number;
  rightHand: SakuHandPose;
  expression: SakuExpression;
  gazeX: number;
  gazeY: number;
  blink: boolean;
  mouthOpen: number;
  showWand: boolean;
  wandFilmAlpha: number;
  stepPhase: number;
}

export const evaluateSakuPerformance = (frame: number): SakuPerfState => {
  const t = frame / VIDEO_FPS;
  const blink = isBlinking(frame);
  const speaking = isSpeaking(frame);
  const breathY = Math.sin(t * 2.15) * 2.8;
  const mouthOpen = speaking
    ? 0.25 + 0.55 * Math.abs(Math.sin(t * 14.5)) * (0.65 + 0.35 * Math.sin(t * 6.3))
    : 0;

  let base: SakuPerfState = {
    visible: true,
    x: 540,
    y: 1005,
    scale: 1.18,
    opacity: 1,
    torsoLeanDeg: 0,
    hipShiftX: Math.sin(t * 1.1) * 4,
    breathY,
    coatSwayDeg: Math.sin(t * 1.45 - 0.5) * 1.8,
    headTiltDeg: Math.sin(t * 1.05) * 2.2,
    headBobY: Math.sin(t * 2.15 - 0.35) * 1.6,
    leftUpperDeg: 10,
    leftElbowDeg: -8,
    leftHand: "relaxed",
    rightUpperDeg: -14,
    rightElbowDeg: -10,
    rightHand: "relaxed",
    expression: "warm_smile",
    gazeX: 0,
    gazeY: 0,
    blink,
    mouthOpen,
    showWand: false,
    wandFilmAlpha: 0,
    stepPhase: 0,
  };

  if (frame <= SCENES.s1End) {
    const enter = evalEase(easeOutCubic, rangeProgress(frame, 0, 52));
    const waveOut = evalEase(easeInOutCubic, rangeProgress(frame, 130, 175));
    const apologyP = evalEase(easeInOutCubic, rangeProgress(frame, 155, 225));
    const openP = evalEase(easeInOutCubic, rangeProgress(frame, 365, 420));

    base.x = lerp(495, 540, enter);
    base.y = 995 + (1 - enter) * 16;
    base.scale = 1.2;
    base.stepPhase = (1 - enter) * Math.PI;
    base.torsoLeanDeg = apologyP * (1 - openP) * 2.4 + Math.sin(t * 0.9) * 0.8;

    const waveArm = -118 + Math.sin(t * 6.4) * 10;
    const waveElb = -26 + Math.sin(t * 7.8 - 0.4) * 16;
    const chestArm = -58;
    const chestElb = -108;

    base.rightUpperDeg = lerp(
      lerp(waveArm, chestArm, waveOut),
      -34 + Math.sin(t * 2.2) * 4,
      openP
    );
    base.rightElbowDeg = lerp(
      lerp(waveElb, chestElb, waveOut),
      -26 + Math.sin(t * 2.2 - 0.4) * 5,
      openP
    );
    base.rightHand = openP > 0.5 ? "open_greet" : waveOut > 0.55 ? "palm_up_explain" : "wave_warm";

    base.leftUpperDeg = lerp(12, 26 + Math.sin(t * 1.9) * 3, openP);
    base.leftElbowDeg = lerp(-8, -22, openP);
    base.leftHand = openP > 0.5 ? "open_greet" : "relaxed";

    base.expression = frame >= 215 && frame < 595 ? "apologetic_warm" : "warm_smile";
    base.headTiltDeg = frame >= 215 && frame < 595 ? 3.8 + Math.sin(t * 1.2) * 1.2 : Math.sin(t * 1.1) * 2.0;
    base.gazeX = Math.sin(t * 0.7) * 0.12;
    return base;
  }

  if (frame <= SCENES.s2End) {
    const raise = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s2Start, SCENES.s2Start + 50));
    const blowing = frame >= SCENES.s2Start + 70 && frame <= SCENES.s2Start + 170;
    const track = rangeProgress(frame, SCENES.s2Start + 90, SCENES.s2End);

    base.x = lerp(540, 385, raise);
    base.y = 1005;
    base.scale = 1.14;
    base.torsoLeanDeg = blowing ? 4.2 : lerp(0, -1.8, track);
    base.rightUpperDeg = lerp(-34, -84, raise) - track * 10;
    base.rightElbowDeg = lerp(-26, -52, raise) + track * 14;
    base.rightHand = "pinch_wand";
    base.leftUpperDeg = lerp(24, 14, raise);
    base.leftElbowDeg = -14;
    base.showWand = true;
    base.wandFilmAlpha = blowing ? 0.55 : 0.85 * (1 - track * 0.7);
    base.expression = blowing ? "blow_bubble" : track > 0.25 ? "amazed" : "curious";
    base.headTiltDeg = blowing ? -2.5 : lerp(0, -4.2, track);
    base.gazeX = lerp(0.15, 0.55, track);
    base.gazeY = lerp(-0.1, -0.58, track);
    base.mouthOpen = blowing ? 0.15 : mouthOpen;
    return base;
  }

  if (frame <= SCENES.s3End) {
    base.visible = frame >= SCENES.s3Start + 65 && frame <= SCENES.s3End - 25;
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s3Start + 65, SCENES.s3Start + 100));
    const exit = 1 - evalEase(easeInOutCubic, rangeProgress(frame, SCENES.s3End - 55, SCENES.s3End - 25));
    base.x = 205;
    base.y = 1170 + (1 - enter) * 40;
    base.scale = 0.58;
    base.opacity = Math.min(enter, exit);
    base.rightUpperDeg = -104 + Math.sin(t * 2.4) * 3;
    base.rightElbowDeg = -16;
    base.rightHand = "point_target";
    base.expression = "curious";
    base.gazeX = 0.7;
    base.gazeY = -0.5;
    return base;
  }

  if (frame <= SCENES.s4End) {
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s4Start, SCENES.s4Start + 38));
    base.x = lerp(175, 222, enter);
    base.y = 1230;
    base.scale = 0.62;
    base.opacity = enter;
    base.torsoLeanDeg = 2.8;
    base.rightUpperDeg = -96 + Math.sin(t * 2.5) * 4;
    base.rightElbowDeg = -22 + Math.sin(t * 2.5 - 0.5) * 5;
    base.rightHand = "point_target";
    base.leftUpperDeg = 16;
    base.leftElbowDeg = -12;
    base.expression = "explain_focused";
    base.gazeX = 0.72;
    base.gazeY = -0.38;
    return base;
  }

  if (frame <= SCENES.s5End) {
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s5Start, SCENES.s5Start + 34));
    const mid = frame >= SCENES.s5Mid;
    base.x = lerp(905, 855, enter);
    base.y = 1228;
    base.scale = 0.60;
    base.opacity = enter;
    base.torsoLeanDeg = -2.2;
    base.leftUpperDeg = mid ? 88 + Math.sin(t * 2.6) * 5 : 68 + Math.sin(t * 2.1) * 4;
    base.leftElbowDeg = mid ? 18 : 26;
    base.leftHand = mid ? "point_target" : "palm_up_explain";
    base.rightUpperDeg = -18;
    base.rightElbowDeg = -10;
    base.expression = mid ? "amazed" : "explain_focused";
    base.gazeX = -0.7;
    base.gazeY = mid ? -0.25 : -0.45;
    return base;
  }

  if (frame <= SCENES.s6End) {
    const p = rangeProgress(frame, SCENES.s6Start, SCENES.s6End);
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s6Start, SCENES.s6Start + 34));
    base.x = 216;
    base.y = 1205;
    base.scale = 0.60;
    base.opacity = enter;
    base.torsoLeanDeg = 2.0;
    base.rightUpperDeg = -55 - p * 44 + Math.sin(t * 2.2) * 3;
    base.rightElbowDeg = -32 + p * 12;
    base.rightHand = "palm_up_explain";
    base.expression = p > 0.6 ? "curious" : "explain_focused";
    base.gazeX = 0.65;
    base.gazeY = -0.35;
    return base;
  }

  if (frame <= SCENES.s7End) {
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s7Start, SCENES.s7Start + 32));
    base.x = 214;
    base.y = 1185;
    base.scale = 0.59;
    base.opacity = enter;
    base.rightUpperDeg = -112 + Math.sin(t * 2.2) * 4;
    base.rightElbowDeg = -14;
    base.rightHand = "point_target";
    base.expression = frame > SCENES.s7RealStart ? "curious" : "explain_focused";
    base.gazeX = 0.62;
    base.gazeY = -0.5;
    return base;
  }

  if (frame <= SCENES.s8End) {
    const sincePop = frame - SCENES.s8PopFrame;
    const startled = sincePop >= 0 && sincePop < 105;
    const jump = startled ? Math.sin(clamp01(sincePop / 28) * Math.PI) * 20 : 0;
    base.x = 216;
    base.y = 1185 - jump;
    base.scale = 0.60;
    base.torsoLeanDeg = startled ? -4.5 : 1.5;
    base.rightUpperDeg = startled ? -118 : -86 + Math.sin(t * 2.0) * 3;
    base.rightElbowDeg = startled ? -28 : -18;
    base.rightHand = startled ? "both_open_wonder" : "point_target";
    base.leftUpperDeg = startled ? 68 : 14;
    base.leftElbowDeg = startled ? -24 : -10;
    base.leftHand = startled ? "both_open_wonder" : "relaxed";
    base.expression = startled ? "playful_surprised" : sincePop >= 105 ? "warm_smile" : "curious";
    base.gazeX = 0.65;
    base.gazeY = startled ? -0.15 : -0.45;
    return base;
  }

  if (frame <= SCENES.s9End) {
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s9Start, SCENES.s9Start + 36));
    base.x = lerp(290, 325, enter);
    base.y = 1020;
    base.scale = 1.06;
    base.torsoLeanDeg = 1.2;
    base.rightUpperDeg = -64 + Math.sin(t * 2.1) * 5;
    base.rightElbowDeg = -30 + Math.sin(t * 2.1 - 0.5) * 6;
    base.rightHand = "both_open_wonder";
    base.leftUpperDeg = 22 + Math.sin(t * 1.8) * 3;
    base.leftElbowDeg = -18;
    base.leftHand = "open_greet";
    base.expression = "warm_smile";
    base.gazeX = 0.25;
    base.gazeY = -0.1;
    return base;
  }

  // S10: Interactive Social Outro host performance scaled to 5.44s spoken outro window.
  const localSec = (frame - SCENES.s10Start) / VIDEO_FPS;
  const moveLeft = evalEase(easeOutCubic, clamp01(localSec / 0.42));
  const lookAtCard = evalEase(easeInOutCubic, clamp01((localSec - 0.35) / 0.40));
  const returnToCam = evalEase(easeInOutCubic, clamp01((localSec - 4.70) / 0.50));
  const pointSweep = evalEase(easeInOutCubic, clamp01((localSec - 0.85) / 0.45));
  const sweepY = localSec >= 1.35 && localSec < 4.80 ? Math.sin((localSec - 1.35) * 2.4) * 14 : 0;

  base.x = lerp(325, 236, moveLeft);
  base.y = lerp(1020, 1085, moveLeft);
  base.scale = lerp(1.06, 0.94, moveLeft);
  base.torsoLeanDeg = lerp(0, 2.6, lookAtCard * (1 - returnToCam * 0.6));
  base.rightUpperDeg = lerp(
    -116 + Math.sin(t * 6.0) * 9,
    -82 + sweepY,
    pointSweep
  );
  base.rightElbowDeg = lerp(-24 + Math.sin(t * 7.2) * 14, -14, pointSweep);
  base.rightHand = pointSweep > 0.45 ? "present_outro" : "wave_warm";
  base.leftUpperDeg = 16 + Math.sin(t * 1.9) * 3;
  base.leftElbowDeg = -14;
  base.leftHand = "open_greet";
  base.expression = "warm_smile";
  base.gazeX = lerp(0, 0.78, lookAtCard) * (1 - returnToCam);
  base.gazeY = lerp(0, -0.05, lookAtCard);
  return base;
};

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));
