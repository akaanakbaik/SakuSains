import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, clamp } from "../timeline";
import { evaluateSakuPerformance, type SakuHandPose } from "./sakuMotion";

const renderHand = (pose: SakuHandPose, mirror: boolean, showWand: boolean, wandFilmAlpha: number) => {
  const isPoint = pose === "point_target" || pose === "present_outro";
  const isPinch = pose === "pinch_wand";

  return (
    <g transform={`scale(${mirror ? -1 : 1}, 1)`}>
      {showWand && isPinch ? (
        <g transform="translate(4, -22) rotate(12)">
          <line x1="0" y1="24" x2="0" y2="-48" stroke="#263B59" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="0" cy="-76" rx="22" ry="27" fill={wandFilmAlpha > 0.05 ? `rgba(140, 210, 245, ${wandFilmAlpha * 0.35})` : "none"} stroke="#263B59" strokeWidth="6" />
          <ellipse cx="-6" cy="-84" rx="5" ry="9" fill="#FFFFFF" opacity={wandFilmAlpha * 0.55} />
        </g>
      ) : null}
      <ellipse cx="0" cy="0" rx="11.5" ry="13.5" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="3" />
      <rect x="-15" y="-5" width="7.2" height="14" rx="3.6" transform="rotate(-28 -10 0)" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="2.5" />
      {isPoint ? (
        <>
          <rect x="-9" y="-29" width="5.6" height="23" rx="2.8" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="2.5" />
          <rect x="-2.6" y="-14" width="5.2" height="10" rx="2.5" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="2.4" />
          <rect x="3.2" y="-13" width="5.0" height="9.5" rx="2.4" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="2.4" />
          <rect x="8.6" y="-12" width="4.6" height="8.5" rx="2.2" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="2.4" />
        </>
      ) : (
        <>
          <rect x="-9" y="-22" width="5.2" height="15" rx="2.6" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="2.5" />
          <rect x="-3" y="-25" width="5.2" height="17" rx="2.6" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="2.5" />
          <rect x="3" y="-23" width="5.2" height="15.5" rx="2.6" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="2.5" />
          <rect x="8.6" y="-18" width="4.8" height="12.5" rx="2.4" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="2.5" />
        </>
      )}
    </g>
  );
};

const renderArm = (
  xPivot: number,
  yPivot: number,
  upperDeg: number,
  elbowDeg: number,
  hand: SakuHandPose,
  mirror: boolean,
  showWand: boolean,
  wandFilmAlpha: number
) => (
  <g transform={`translate(${xPivot}, ${yPivot}) rotate(${upperDeg})`}>
    <rect x="-13.5" y="-10" width="27" height="58" rx="13.5" fill={PALETTE.sakuCoat} stroke={PALETTE.sakuOutline} strokeWidth="3.2" />
    <g transform={`translate(0, 44) rotate(${elbowDeg})`}>
      <rect x="-12.5" y="-8" width="25" height="54" rx="12" fill={PALETTE.sakuCoat} stroke={PALETTE.sakuOutline} strokeWidth="3.2" />
      <rect x="-12" y="34" width="24" height="12" rx="4" fill={PALETTE.sakuCoatShade} stroke={PALETTE.sakuOutline} strokeWidth="2.6" />
      <g transform="translate(0, 60) rotate(180)">
        {renderHand(hand, mirror, showWand, wandFilmAlpha)}
      </g>
    </g>
  </g>
);

export const SakuCharacter: React.FC = () => {
  const frame = useCurrentFrame();
  const s = evaluateSakuPerformance(frame);
  if (!s.visible || s.opacity <= 0.01) return null;

  const pupilX = clamp(s.gazeX, -1, 1) * 4.5;
  const pupilY = clamp(s.gazeY, -1, 1) * 2.8;

  const browL =
    s.expression === "curious"
      ? -5.0
      : s.expression === "amazed" || s.expression === "playful_surprised"
        ? -4.5
        : s.expression === "apologetic_warm"
          ? -3.5
          : s.expression === "explain_focused"
            ? -1.6
            : 0;
  const browR =
    s.expression === "curious"
      ? -2.2
      : s.expression === "amazed" || s.expression === "playful_surprised"
        ? -4.5
        : s.expression === "apologetic_warm"
          ? -3.5
          : s.expression === "explain_focused"
            ? -1.6
            : 0;

  const leftFootLift = Math.max(0, Math.sin(s.stepPhase)) * 10;
  const rightFootLift = Math.max(0, -Math.sin(s.stepPhase)) * 10;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: s.opacity }}
      aria-label="Karakter Saku"
    >
      <g transform={`translate(${s.x + s.hipShiftX}, ${s.y}) scale(${s.scale}, ${s.scale})`}>
        <ellipse cx="0" cy="288" rx="90" ry="15" fill="rgba(16, 20, 26, 0.22)" />

        <g transform={`translate(0, ${-leftFootLift * 0.25})`}>
          <path d="M -46 95 L -48 258 L -14 258 L -10 115 Z" fill={PALETTE.sakuPants} stroke={PALETTE.sakuOutline} strokeWidth="3.2" strokeLinejoin="round" />
          <g transform={`translate(0, ${-leftFootLift})`}>
            <path d="M -52 256 L -12 256 L -10 278 Q -35 282 -60 276 Q -62 262 -52 256 Z" fill={PALETTE.sakuShoes} stroke={PALETTE.sakuOutline} strokeWidth="3" strokeLinejoin="round" />
            <path d="M -60 274 L -10 274 L -10 282 Q -35 285 -60 280 Z" fill={PALETTE.sakuShoeSole} stroke={PALETTE.sakuOutline} strokeWidth="2.6" />
          </g>
        </g>

        <g transform={`translate(0, ${-rightFootLift * 0.25})`}>
          <rect x="-46" y="78" width="92" height="44" fill={PALETTE.sakuPants} stroke={PALETTE.sakuOutline} strokeWidth="3.2" />
          <path d="M 10 115 L 14 258 L 48 258 L 46 95 Z" fill={PALETTE.sakuPants} stroke={PALETTE.sakuOutline} strokeWidth="3.2" strokeLinejoin="round" />
          <g transform={`translate(0, ${-rightFootLift})`}>
            <path d="M 12 256 L 52 256 Q 62 262 60 276 Q 35 282 10 278 Z" fill={PALETTE.sakuShoes} stroke={PALETTE.sakuOutline} strokeWidth="3" strokeLinejoin="round" />
            <path d="M 10 274 L 60 274 L 60 280 Q 35 285 10 282 Z" fill={PALETTE.sakuShoeSole} stroke={PALETTE.sakuOutline} strokeWidth="2.6" />
          </g>
        </g>

        <g transform={`translate(0, ${s.breathY}) rotate(${s.torsoLeanDeg} 0 80)`}>
          {renderArm(-56, -42, s.leftUpperDeg, s.leftElbowDeg, s.leftHand, false, false, 0)}
          {renderArm(56, -42, s.rightUpperDeg, s.rightElbowDeg, s.rightHand, true, s.showWand, s.wandFilmAlpha)}

          <path d="M -38 -62 L 38 -62 L 36 88 L -36 88 Z" fill={PALETTE.sakuShirt} stroke={PALETTE.sakuOutline} strokeWidth="3.2" />
          <path d="M -20 -62 Q 0 -46 20 -62" fill="none" stroke={PALETTE.sakuOutline} strokeWidth="3" />

          <g transform={`rotate(${s.coatSwayDeg * 0.45} 0 -55)`}>
            <path d="M -56 -56 Q -62 -52 -66 -10 L -70 138 Q -35 142 -12 138 L -14 -40 L -26 -62 Z" fill={PALETTE.sakuCoat} stroke={PALETTE.sakuOutline} strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M 26 -62 L 14 -40 L 12 138 Q 35 142 70 138 L 66 -10 Q 62 -52 56 -56 Z" fill={PALETTE.sakuCoat} stroke={PALETTE.sakuOutline} strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M -26 -62 L -14 -40 L -26 -24 L -18 -18 L -34 10 L -42 -48 Z" fill={PALETTE.sakuCoatShade} stroke={PALETTE.sakuOutline} strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M 26 -62 L 14 -40 L 26 -24 L 18 -18 L 34 10 L 42 -48 Z" fill={PALETTE.sakuCoatShade} stroke={PALETTE.sakuOutline} strokeWidth="2.6" strokeLinejoin="round" />
            <rect x="28" y="16" width="24" height="26" rx="3" fill={PALETTE.sakuCoat} stroke={PALETTE.sakuOutline} strokeWidth="2.4" />
            <rect x="-56" y="64" width="28" height="32" rx="4" fill={PALETTE.sakuCoat} stroke={PALETTE.sakuOutline} strokeWidth="2.4" />
            <rect x="28" y="64" width="28" height="32" rx="4" fill={PALETTE.sakuCoat} stroke={PALETTE.sakuOutline} strokeWidth="2.4" />
            <circle cx="-18" cy="24" r="3.5" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2" />
            <circle cx="-18" cy="54" r="3.5" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2" />
            <circle cx="-18" cy="84" r="3.5" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2" />
          </g>

          <path d="M -14 -92 L -14 -58 Q 0 -52 14 -58 L 14 -92 Z" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="3" />
          <path d="M -12 -86 Q 0 -76 12 -86 L 12 -78 Q 0 -68 -12 -78 Z" fill={PALETTE.sakuSkinShadow} />

          <g transform={`translate(0, ${-88 + s.headBobY}) rotate(${s.headTiltDeg}) translate(0, -58)`}>
            <ellipse cx="-54" cy="6" rx="10" ry="15" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="3" />
            <ellipse cx="54" cy="6" rx="10" ry="15" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="3" />
            <path d="M -52 -18 C -54 -56, 54 -56, 52 -18 C 52 24, 34 58, 0 60 C -34 58, -52 24, -52 -18 Z" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="3.2" />
            <ellipse cx="-10" cy="-26" rx="18" ry="6" fill={PALETTE.sakuSkinHighlight} opacity="0.6" />

            {!s.blink ? (
              <g>
                <path d="M -35 -2 Q -22 -13 -10 -1 Q -22 9 -35 -2 Z" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2.4" />
                <circle cx={-22 + pupilX} cy={-1.5 + pupilY} r="6.8" fill={PALETTE.sakuIris} />
                <circle cx={-22 + pupilX} cy={-1.5 + pupilY} r="3.6" fill={PALETTE.sakuPupil} />
                <circle cx={-24.2 + pupilX} cy={-3.6 + pupilY} r="1.8" fill="#FFFFFF" />
                <path d="M 10 -1 Q 22 -13 35 -2 Q 22 9 10 -1 Z" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2.4" />
                <circle cx={22 + pupilX} cy={-1.5 + pupilY} r="6.8" fill={PALETTE.sakuIris} />
                <circle cx={22 + pupilX} cy={-1.5 + pupilY} r="3.6" fill={PALETTE.sakuPupil} />
                <circle cx={19.8 + pupilX} cy={-3.6 + pupilY} r="1.8" fill="#FFFFFF" />
              </g>
            ) : (
              <g>
                <path d="M -35 -1 Q -22 3 -10 -1" fill="none" stroke={PALETTE.sakuOutline} strokeWidth="3" strokeLinecap="round" />
                <path d="M 10 -1 Q 22 3 35 -1" fill="none" stroke={PALETTE.sakuOutline} strokeWidth="3" strokeLinecap="round" />
              </g>
            )}

            <path
              d={`M -37 ${-18 + browL + (s.expression === "apologetic_warm" ? 2.5 : 0)} Q -22 ${-22 + browL} -10 ${-18 + browL}`}
              fill="none"
              stroke={PALETTE.sakuBrow}
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <path
              d={`M 10 ${-18 + browR} Q 22 ${-22 + browR} 37 ${-18 + browR + (s.expression === "apologetic_warm" ? 2.5 : 0)}`}
              fill="none"
              stroke={PALETTE.sakuBrow}
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <path d="M -2 4 Q 4 14 -2 18" fill="none" stroke={PALETTE.sakuOutline} strokeWidth="2.6" strokeLinecap="round" />

            {s.expression === "blow_bubble" ? (
              <ellipse cx="0" cy="34" rx="5.5" ry="6.2" fill={PALETTE.sakuMouth} stroke={PALETTE.sakuOutline} strokeWidth="2.3" />
            ) : s.expression === "playful_surprised" ? (
              <ellipse cx="0" cy="34" rx="9" ry="10.5" fill={PALETTE.sakuMouth} stroke={PALETTE.sakuOutline} strokeWidth="2.5" />
            ) : s.mouthOpen > 0.12 ? (
              <ellipse cx="0" cy="33" rx={9.5} ry={3.2 + s.mouthOpen * 5.8} fill={PALETTE.sakuMouth} stroke={PALETTE.sakuOutline} strokeWidth="2.3" />
            ) : s.expression === "amazed" ? (
              <path d="M -14 30 Q 0 43 14 30 Z" fill={PALETTE.sakuMouth} stroke={PALETTE.sakuOutline} strokeWidth="2.3" strokeLinejoin="round" />
            ) : (
              <path d="M -13 31 Q 0 40 13 31" fill="none" stroke={PALETTE.sakuMouth} strokeWidth="3.2" strokeLinecap="round" />
            )}

            <g>
              <rect x="-42" y="-14" width="36" height="26" rx="7" fill="rgba(255, 255, 255, 0.08)" stroke={PALETTE.sakuGlasses} strokeWidth="3.6" />
              <rect x="6" y="-14" width="36" height="26" rx="7" fill="rgba(255, 255, 255, 0.08)" stroke={PALETTE.sakuGlasses} strokeWidth="3.6" />
              <path d="M -6 -2 Q 0 -5 6 -2" fill="none" stroke={PALETTE.sakuGlasses} strokeWidth="3.6" strokeLinecap="round" />
              <line x1="-52" y1="-4" x2="-42" y2="-3" stroke={PALETTE.sakuGlasses} strokeWidth="3.4" strokeLinecap="round" />
              <line x1="42" y1="-3" x2="52" y2="-4" stroke={PALETTE.sakuGlasses} strokeWidth="3.4" strokeLinecap="round" />
            </g>

            <g>
              <path d="M -55 -10 C -58 -48, -32 -72, 2 -72 C 36 -72, 58 -48, 55 -10 C 53 -24, 46 -32, 38 -36 C 24 -42, 8 -40, -10 -34 C -24 -28, -36 -30, -44 -22 C -49 -18, -52 -14, -55 -10 Z" fill={PALETTE.sakuHair} stroke={PALETTE.sakuOutline} strokeWidth="3.2" strokeLinejoin="round" />
              <path d="M 10 -46 Q -12 -32 -28 -26 Q -14 -40 4 -48 Z" fill={PALETTE.sakuHair} stroke={PALETTE.sakuOutline} strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M -18 -56 Q 6 -62 28 -48" fill="none" stroke={PALETTE.sakuHairHighlight} strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};
