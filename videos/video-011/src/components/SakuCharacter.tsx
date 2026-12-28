import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { PALETTE, clamp, isBlinking } from "../timeline";

export type SakuPose = "wave" | "explain" | "point" | "welcome";
export type SakuExpression = "smile" | "curious" | "explain" | "excited";

interface SakuCharacterProps {
  pose?: SakuPose;
  expression?: SakuExpression;
  scale?: number;
  x?: number;
  y?: number;
  gazeX?: number;
}

export const SakuCharacter: React.FC<SakuCharacterProps> = ({
  pose = "welcome",
  expression = "smile",
  scale = 1,
  x = 540,
  y = 920,
  gazeX = 0,
}) => {
  const frame = useCurrentFrame();
  const blink = isBlinking(frame, 18);

  const breathY = Math.sin(frame * 0.068) * 2.5;
  const coatSway = Math.sin(frame * 0.045 - 0.6) * 1.4;
  const headTilt = Math.sin(frame * 0.04) * 2.2;
  const headBob = interpolate(Math.sin(frame * 0.068 - 0.35), [-1, 1], [-1.6, 1.6]);
  const pupilShiftX = clamp(gazeX, -1, 1) * 4.2;

  const browOffset =
    expression === "curious"
      ? -4.2
      : expression === "excited"
        ? -3.4
        : expression === "explain"
          ? -1.6
          : 0;

  const renderHand = (cx: number, cy: number, angle = 0, mirror = false) => (
    <g
      transform={`translate(${cx}, ${cy}) rotate(${angle}) scale(${mirror ? -1 : 1}, 1)`}
    >
      <ellipse
        cx="0"
        cy="0"
        rx="11"
        ry="13"
        fill={PALETTE.sakuSkin}
        stroke={PALETTE.sakuOutline}
        strokeWidth="3"
      />
      <rect
        x="-14"
        y="-6"
        width="7"
        height="14"
        rx="3.5"
        transform="rotate(-28 -10 0)"
        fill={PALETTE.sakuSkin}
        stroke={PALETTE.sakuOutline}
        strokeWidth="2.6"
      />
      <rect
        x="-9"
        y="-22"
        width="5.2"
        height="15"
        rx="2.6"
        fill={PALETTE.sakuSkin}
        stroke={PALETTE.sakuOutline}
        strokeWidth="2.5"
      />
      <rect
        x="-3"
        y="-25"
        width="5.2"
        height="17"
        rx="2.6"
        fill={PALETTE.sakuSkin}
        stroke={PALETTE.sakuOutline}
        strokeWidth="2.5"
      />
      <rect
        x="3"
        y="-23"
        width="5.2"
        height="15.5"
        rx="2.6"
        fill={PALETTE.sakuSkin}
        stroke={PALETTE.sakuOutline}
        strokeWidth="2.5"
      />
      <rect
        x="8.5"
        y="-18"
        width="4.8"
        height="12.5"
        rx="2.4"
        fill={PALETTE.sakuSkin}
        stroke={PALETTE.sakuOutline}
        strokeWidth="2.5"
      />
    </g>
  );

  const renderArticulatedArm = (
    xPivot: number,
    yPivot: number,
    upperAngle: number,
    elbowAngle: number,
    mirrorHand: boolean
  ) => (
    <g transform={`translate(${xPivot}, ${yPivot}) rotate(${upperAngle})`}>
      <rect
        x="-13"
        y="-10"
        width="26"
        height="58"
        rx="13"
        fill={PALETTE.sakuCoat}
        stroke={PALETTE.sakuOutline}
        strokeWidth="3.2"
      />
      <g transform={`translate(0, 44) rotate(${elbowAngle})`}>
        <rect
          x="-12.5"
          y="-8"
          width="25"
          height="54"
          rx="12"
          fill={PALETTE.sakuCoat}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
        />
        <rect
          x="-12"
          y="34"
          width="24"
          height="12"
          rx="4"
          fill="#EAEAE6"
          stroke={PALETTE.sakuOutline}
          strokeWidth="2.6"
        />
        {renderHand(0, 60, 180, mirrorHand)}
      </g>
    </g>
  );

  const rightUpper =
    pose === "wave"
      ? -118 + Math.sin(frame * 0.14) * 8
      : pose === "explain"
        ? -58 + Math.sin(frame * 0.09) * 6
        : pose === "point"
          ? -82 + Math.sin(frame * 0.08) * 3
          : -16 + Math.sin(frame * 0.07) * 4;
  const rightElbow =
    pose === "wave"
      ? -28 + Math.sin(frame * 0.22 - 0.5) * 16
      : pose === "explain"
        ? -38 + Math.sin(frame * 0.09 - 0.5) * 10
        : pose === "point"
          ? -14
          : -8;
  const leftUpper =
    pose === "explain"
      ? 22 + Math.sin(frame * 0.08) * 5
      : 10 + Math.sin(frame * 0.06) * 2.5;
  const leftElbow = pose === "explain" ? -18 + Math.sin(frame * 0.08 - 0.4) * 6 : -6;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}, ${scale})`}>
      <ellipse cx="0" cy="288" rx="88" ry="16" fill="rgba(19, 26, 38, 0.16)" />

      <g>
        <rect
          x="-46"
          y="78"
          width="92"
          height="46"
          fill={PALETTE.sakuPants}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
        />
        <path
          d="M -46 95 L -48 258 L -14 258 L -10 115 Z"
          fill={PALETTE.sakuPants}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M 10 115 L 14 258 L 48 258 L 46 95 Z"
          fill={PALETTE.sakuPants}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </g>

      <g>
        <path
          d="M -52 256 L -12 256 L -10 278 Q -35 282 -60 276 Q -62 262 -52 256 Z"
          fill={PALETTE.sakuShoes}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M -60 274 L -10 274 L -10 282 Q -35 285 -60 280 Z"
          fill="#D4D7DD"
          stroke={PALETTE.sakuOutline}
          strokeWidth="2.6"
        />
        <path
          d="M 12 256 L 52 256 Q 62 262 60 276 Q 35 282 10 278 Z"
          fill={PALETTE.sakuShoes}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M 10 274 L 60 274 L 60 280 Q 35 285 10 282 Z"
          fill="#D4D7DD"
          stroke={PALETTE.sakuOutline}
          strokeWidth="2.6"
        />
      </g>

      <g transform={`translate(0, ${breathY})`}>
        {renderArticulatedArm(-56, -42, leftUpper, leftElbow, false)}
        {renderArticulatedArm(56, -42, rightUpper, rightElbow, true)}

        <path
          d="M -38 -62 L 38 -62 L 36 88 L -36 88 Z"
          fill={PALETTE.sakuShirt}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
        />
        <path
          d="M -20 -62 Q 0 -46 20 -62"
          fill="none"
          stroke={PALETTE.sakuOutline}
          strokeWidth="3"
        />

        <g transform={`rotate(${coatSway * 0.4} 0 -55)`}>
          <path
            d="M -56 -56 Q -62 -52 -66 -10 L -70 138 Q -35 142 -12 138 L -14 -40 L -26 -62 Z"
            fill={PALETTE.sakuCoat}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M 26 -62 L 14 -40 L 12 138 Q 35 142 70 138 L 66 -10 Q 62 -52 56 -56 Z"
            fill={PALETTE.sakuCoat}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M -26 -62 L -14 -40 L -26 -24 L -18 -18 L -34 10 L -42 -48 Z"
            fill="#EAEAE6"
            stroke={PALETTE.sakuOutline}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M 26 -62 L 14 -40 L 26 -24 L 18 -18 L 34 10 L 42 -48 Z"
            fill="#EAEAE6"
            stroke={PALETTE.sakuOutline}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <rect
            x="28"
            y="16"
            width="24"
            height="26"
            rx="3"
            fill={PALETTE.sakuCoat}
            stroke={PALETTE.sakuOutline}
            strokeWidth="2.4"
          />
          <rect
            x="-56"
            y="64"
            width="28"
            height="32"
            rx="4"
            fill={PALETTE.sakuCoat}
            stroke={PALETTE.sakuOutline}
            strokeWidth="2.4"
          />
          <rect
            x="28"
            y="64"
            width="28"
            height="32"
            rx="4"
            fill={PALETTE.sakuCoat}
            stroke={PALETTE.sakuOutline}
            strokeWidth="2.4"
          />
          <circle cx="-18" cy="24" r="3.5" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2" />
          <circle cx="-18" cy="54" r="3.5" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2" />
          <circle cx="-18" cy="84" r="3.5" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2" />
        </g>

        <path
          d="M -14 -92 L -14 -58 Q 0 -52 14 -58 L 14 -92 Z"
          fill={PALETTE.sakuSkin}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3"
        />
        <path
          d="M -12 -86 Q 0 -76 12 -86 L 12 -78 Q 0 -68 -12 -78 Z"
          fill={PALETTE.sakuSkinShadow}
        />

        <g transform={`translate(0, ${-146 + headBob}) rotate(${headTilt})`}>
          <ellipse cx="-54" cy="6" rx="10" ry="15" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="3" />
          <ellipse cx="54" cy="6" rx="10" ry="15" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="3" />

          <path
            d="M -52 -18 C -54 -56, 54 -56, 52 -18 C 52 24, 34 58, 0 60 C -34 58, -52 24, -52 -18 Z"
            fill={PALETTE.sakuSkin}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
          />
          <ellipse cx="-10" cy="-26" rx="18" ry="6" fill={PALETTE.sakuSkinHighlight} opacity="0.65" />

          {!blink ? (
            <g>
              <path
                d="M -35 -2 Q -22 -13 -10 -1 Q -22 9 -35 -2 Z"
                fill="#FFFFFF"
                stroke={PALETTE.sakuOutline}
                strokeWidth="2.4"
              />
              <circle cx={-22 + pupilShiftX} cy="-1.5" r="6.8" fill={PALETTE.sakuIris} />
              <circle cx={-22 + pupilShiftX} cy="-1.5" r="3.6" fill={PALETTE.sakuPupil} />
              <circle cx={-24.2 + pupilShiftX} cy="-3.6" r="1.8" fill="#FFFFFF" />

              <path
                d="M 10 -1 Q 22 -13 35 -2 Q 22 9 10 -1 Z"
                fill="#FFFFFF"
                stroke={PALETTE.sakuOutline}
                strokeWidth="2.4"
              />
              <circle cx={22 + pupilShiftX} cy="-1.5" r="6.8" fill={PALETTE.sakuIris} />
              <circle cx={22 + pupilShiftX} cy="-1.5" r="3.6" fill={PALETTE.sakuPupil} />
              <circle cx={19.8 + pupilShiftX} cy="-3.6" r="1.8" fill="#FFFFFF" />
            </g>
          ) : (
            <g>
              <path d="M -35 -1 Q -22 3 -10 -1" fill="none" stroke={PALETTE.sakuOutline} strokeWidth="3" strokeLinecap="round" />
              <path d="M 10 -1 Q 22 3 35 -1" fill="none" stroke={PALETTE.sakuOutline} strokeWidth="3" strokeLinecap="round" />
            </g>
          )}

          <path
            d={`M -37 ${-18 + browOffset} Q -22 ${-21 + browOffset} -10 ${-18 + browOffset}`}
            fill="none"
            stroke={PALETTE.sakuBrow}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d={`M 10 ${-18 + browOffset} Q 22 ${-21 + browOffset} 37 ${-18 + browOffset}`}
            fill="none"
            stroke={PALETTE.sakuBrow}
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          <path
            d="M -2 4 Q 4 14 -2 18"
            fill="none"
            stroke={PALETTE.sakuOutline}
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {expression === "smile" ? (
            <path
              d="M -14 31 Q 0 41 14 31"
              fill="none"
              stroke={PALETTE.sakuMouth}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          ) : expression === "curious" ? (
            <ellipse
              cx="0"
              cy="34"
              rx="6"
              ry="7"
              fill={PALETTE.sakuMouth}
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.2"
            />
          ) : expression === "explain" ? (
            <ellipse
              cx="0"
              cy="33"
              rx="9"
              ry={4.5 + Math.abs(Math.sin(frame * 0.16)) * 2.5}
              fill={PALETTE.sakuMouth}
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.3"
            />
          ) : (
            <path
              d="M -15 29 Q 0 44 15 29 Z"
              fill={PALETTE.sakuMouth}
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          )}

          <g>
            <rect x="-42" y="-14" width="36" height="26" rx="7" fill="rgba(255, 255, 255, 0.08)" stroke={PALETTE.sakuGlasses} strokeWidth="3.6" />
            <rect x="6" y="-14" width="36" height="26" rx="7" fill="rgba(255, 255, 255, 0.08)" stroke={PALETTE.sakuGlasses} strokeWidth="3.6" />
            <path d="M -6 -2 Q 0 -5 6 -2" fill="none" stroke={PALETTE.sakuGlasses} strokeWidth="3.6" strokeLinecap="round" />
            <line x1="-52" y1="-4" x2="-42" y2="-3" stroke={PALETTE.sakuGlasses} strokeWidth="3.4" strokeLinecap="round" />
            <line x1="42" y1="-3" x2="52" y2="-4" stroke={PALETTE.sakuGlasses} strokeWidth="3.4" strokeLinecap="round" />
          </g>

          <g>
            <path
              d="M -55 -10 C -58 -48, -32 -72, 2 -72 C 36 -72, 58 -48, 55 -10 C 53 -24, 46 -32, 38 -36 C 24 -42, 8 -40, -10 -34 C -24 -28, -36 -30, -44 -22 C -49 -18, -52 -14, -55 -10 Z"
              fill={PALETTE.sakuHair}
              stroke={PALETTE.sakuOutline}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M 10 -46 Q -12 -32 -28 -26 Q -14 -40 4 -48 Z"
              fill={PALETTE.sakuHair}
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M -18 -56 Q 6 -62 28 -48"
              fill="none"
              stroke={PALETTE.sakuHairHighlight}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>
    </g>
  );
};
