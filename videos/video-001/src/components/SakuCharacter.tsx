import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { PALETTE, isBlinking } from "../timeline";

export type SakuPose = "wave" | "explain" | "magnify" | "point" | "welcome";
export type SakuExpression = "smile" | "curious" | "excited";

interface SakuCharacterProps {
  pose?: SakuPose;
  expression?: SakuExpression;
  scale?: number;
  x?: number;
  y?: number;
  flipX?: boolean;
}

export const SakuCharacter: React.FC<SakuCharacterProps> = ({
  pose = "smile" === "smile" ? "welcome" : "welcome",
  expression = "smile",
  scale = 1,
  x = 540,
  y = 1150,
  flipX = false,
}) => {
  const frame = useCurrentFrame();
  const blink = isBlinking(frame);

  // Subtle idle breathing and gesture oscillation
  const breathY = Math.sin(frame * 0.1) * 2.5;
  const waveAngle =
    pose === "wave"
      ? Math.sin(frame * 0.35) * 14 - 18
      : pose === "welcome"
        ? Math.sin(frame * 0.12) * 4 - 6
        : 0;
  const explainLift =
    pose === "explain" ? Math.sin(frame * 0.2) * 5 : 0;

  const browOffset =
    expression === "curious" ? -4 : expression === "excited" ? -3 : 0;

  // Hand helper: clean 5-finger cartoon hand
  const renderHand = (cx: number, cy: number, angle = 0, mirror = false) => (
    <g
      transform={`translate(${cx}, ${cy}) rotate(${angle}) scale(${mirror ? -1 : 1}, 1)`}
    >
      {/* Palm */}
      <ellipse
        cx="0"
        cy="0"
        rx="11"
        ry="13"
        fill={PALETTE.sakuSkin}
        stroke={PALETTE.sakuOutline}
        strokeWidth="3"
      />
      {/* Thumb + 4 fingers (5 fingers total) */}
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

  const headBob = interpolate(Math.sin(frame * 0.1), [-1, 1], [-1.5, 1.5]);

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}
    >
      {/* Subtle ground contact shadow */}
      <ellipse
        cx="0"
        cy="288"
        rx="88"
        ry="16"
        fill="rgba(29, 36, 48, 0.12)"
      />

      {/* LEGS: Straight-fit charcoal gray trousers (#41434A) */}
      <g>
        {/* Pelvis / hip bridge so there is no gap beneath the shirt */}
        <rect
          x="-46"
          y="78"
          width="92"
          height="46"
          fill={PALETTE.sakuPants}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
        />
        {/* Left leg */}
        <path
          d="M -46 95 L -48 258 L -14 258 L -10 115 Z"
          fill={PALETTE.sakuPants}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Right leg */}
        <path
          d="M 10 115 L 14 258 L 48 258 L 46 95 Z"
          fill={PALETTE.sakuPants}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </g>

      {/* SHOES: Minimalist white sneakers (#F5F5F5) with light gray sole */}
      <g>
        {/* Left sneaker */}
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
        <line x1="-42" y1="262" x2="-28" y2="262" stroke={PALETTE.sakuOutline} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="-40" y1="267" x2="-26" y2="267" stroke={PALETTE.sakuOutline} strokeWidth="2.2" strokeLinecap="round" />

        {/* Right sneaker */}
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
        <line x1="28" y1="262" x2="42" y2="262" stroke={PALETTE.sakuOutline} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="26" y1="267" x2="40" y2="267" stroke={PALETTE.sakuOutline} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* TORSO & LAB COAT */}
      <g transform={`translate(0, ${breathY})`}>
        {/* Navy blue crew-neck T-shirt (#263B59) */}
        <path
          d="M -38 -62 L 38 -62 L 36 88 L -36 88 Z"
          fill={PALETTE.sakuShirt}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
        />
        {/* Crew-neck collar */}
        <path
          d="M -20 -62 Q 0 -46 20 -62"
          fill="none"
          stroke={PALETTE.sakuOutline}
          strokeWidth="3"
        />

        {/* White laboratory coat (#F4F4F2) - mid-thigh length */}
        {/* Left coat panel */}
        <path
          d="M -56 -56 Q -62 -52 -66 -10 L -70 138 Q -35 142 -12 138 L -14 -40 L -26 -62 Z"
          fill={PALETTE.sakuCoat}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Right coat panel */}
        <path
          d="M 26 -62 L 14 -40 L 12 138 Q 35 142 70 138 L 66 -10 Q 62 -52 56 -56 Z"
          fill={PALETTE.sakuCoat}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Classic notched lapels */}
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
        {/* Chest pocket (left side of coat) */}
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
        {/* Two lower pockets */}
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
        {/* Small white buttons */}
        <circle cx="-18" cy="24" r="3.5" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2" />
        <circle cx="-18" cy="54" r="3.5" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2" />
        <circle cx="-18" cy="84" r="3.5" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="2" />

        {/* ARMS */}
        {/* Left arm (viewer's left) */}
        {pose === "explain" || pose === "welcome" ? (
          <g transform={`translate(-60, -48) rotate(${pose === "welcome" ? 18 : 28 + explainLift})`}>
            <path
              d="M -14 0 L -22 86 L 2 88 L 10 4 Z"
              fill={PALETTE.sakuCoat}
              stroke={PALETTE.sakuOutline}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <rect
              x="-22"
              y="76"
              width="24"
              height="12"
              rx="3"
              fill="#EAEAE6"
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.6"
            />
            {renderHand(-10, 102, 160, false)}
          </g>
        ) : (
          <g transform="translate(-60, -48) rotate(8)">
            <path
              d="M -14 0 L -20 92 L 4 94 L 10 4 Z"
              fill={PALETTE.sakuCoat}
              stroke={PALETTE.sakuOutline}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <rect
              x="-20"
              y="82"
              width="24"
              height="12"
              rx="3"
              fill="#EAEAE6"
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.6"
            />
            {renderHand(-8, 108, 175, false)}
          </g>
        )}

        {/* Right arm (viewer's right) - dynamic per pose */}
        {pose === "wave" && (
          <g transform={`translate(60, -48) rotate(${-130 + waveAngle})`}>
            <path
              d="M -10 4 L -2 88 L 22 86 L 14 0 Z"
              fill={PALETTE.sakuCoat}
              stroke={PALETTE.sakuOutline}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <rect
              x="-2"
              y="76"
              width="24"
              height="12"
              rx="3"
              fill="#EAEAE6"
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.6"
            />
            {renderHand(10, 102, 180, true)}
          </g>
        )}

        {pose === "point" && (
          <g transform="translate(60, -48) rotate(-108)">
            <path
              d="M -10 4 L -2 88 L 22 86 L 14 0 Z"
              fill={PALETTE.sakuCoat}
              stroke={PALETTE.sakuOutline}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <rect
              x="-2"
              y="76"
              width="24"
              height="12"
              rx="3"
              fill="#EAEAE6"
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.6"
            />
            {renderHand(10, 102, 180, true)}
          </g>
        )}

        {pose === "magnify" && (
          <g transform="translate(60, -48) rotate(-75)">
            <path
              d="M -10 4 L -2 88 L 22 86 L 14 0 Z"
              fill={PALETTE.sakuCoat}
              stroke={PALETTE.sakuOutline}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <rect
              x="-2"
              y="76"
              width="24"
              height="12"
              rx="3"
              fill="#EAEAE6"
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.6"
            />
            {/* Magnifying glass held in hand */}
            <g transform="translate(14, 106) rotate(75)">
              <rect
                x="-4"
                y="10"
                width="8"
                height="36"
                rx="4"
                fill={PALETTE.sakuHair}
                stroke={PALETTE.sakuOutline}
                strokeWidth="2.5"
              />
              <circle
                cx="0"
                cy="-18"
                r="28"
                fill="rgba(186, 224, 255, 0.35)"
                stroke={PALETTE.sakuOutline}
                strokeWidth="5"
              />
              <path
                d="M -14 -28 A 18 18 0 0 1 6 -36"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
            {renderHand(10, 102, 180, true)}
          </g>
        )}

        {(pose === "explain" || pose === "welcome") && (
          <g
            transform={`translate(60, -48) rotate(${pose === "explain" ? -52 - explainLift : -22 + waveAngle})`}
          >
            <path
              d="M -10 4 L -2 88 L 22 86 L 14 0 Z"
              fill={PALETTE.sakuCoat}
              stroke={PALETTE.sakuOutline}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <rect
              x="-2"
              y="76"
              width="24"
              height="12"
              rx="3"
              fill="#EAEAE6"
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.6"
            />
            {renderHand(10, 102, 180, true)}
          </g>
        )}

        {/* NECK */}
        <path
          d="M -14 -92 L -14 -58 Q 0 -52 14 -58 L 14 -92 Z"
          fill={PALETTE.sakuSkin}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3"
        />
        {/* Subtle neck shadow */}
        <path
          d="M -12 -86 Q 0 -76 12 -86 L 12 -78 Q 0 -68 -12 -78 Z"
          fill={PALETTE.sakuSkinShadow}
        />

        {/* HEAD GROUP */}
        <g transform={`translate(0, ${-146 + headBob})`}>
          {/* Ears (aligned with eye/nose area) */}
          <ellipse
            cx="-54"
            cy="6"
            rx="10"
            ry="15"
            fill={PALETTE.sakuSkin}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3"
          />
          <path
            d="M -55 1 Q -51 6 -55 11"
            fill="none"
            stroke={PALETTE.sakuSkinShadow}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <ellipse
            cx="54"
            cy="6"
            rx="10"
            ry="15"
            fill={PALETTE.sakuSkin}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3"
          />
          <path
            d="M 55 1 Q 51 6 55 11"
            fill="none"
            stroke={PALETTE.sakuSkinShadow}
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Face: oval softly rounded, upper head slightly wider than jaw, rounded chin */}
          <path
            d="M -52 -18 C -54 -56, 54 -56, 52 -18 C 52 24, 34 58, 0 60 C -34 58, -52 24, -52 -18 Z"
            fill={PALETTE.sakuSkin}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
          />
          {/* Subtle forehead highlight */}
          <ellipse
            cx="-10"
            cy="-26"
            rx="18"
            ry="6"
            fill={PALETTE.sakuSkinHighlight}
            opacity="0.65"
          />

          {/* EYES: Almond-shaped, medium-large, dark brown iris (#493125), near-black pupil (#171717) */}
          {!blink ? (
            <g>
              {/* Left eye */}
              <path
                d="M -35 -2 Q -22 -13 -10 -1 Q -22 9 -35 -2 Z"
                fill="#FFFFFF"
                stroke={PALETTE.sakuOutline}
                strokeWidth="2.4"
              />
              <circle cx="-22" cy="-1.5" r="6.8" fill={PALETTE.sakuIris} />
              <circle cx="-22" cy="-1.5" r="3.6" fill={PALETTE.sakuPupil} />
              <circle cx="-24.2" cy="-3.6" r="1.8" fill="#FFFFFF" />

              {/* Right eye */}
              <path
                d="M 10 -1 Q 22 -13 35 -2 Q 22 9 10 -1 Z"
                fill="#FFFFFF"
                stroke={PALETTE.sakuOutline}
                strokeWidth="2.4"
              />
              <circle cx="22" cy="-1.5" r="6.8" fill={PALETTE.sakuIris} />
              <circle cx="22" cy="-1.5" r="3.6" fill={PALETTE.sakuPupil} />
              <circle cx="19.8" cy="-3.6" r="1.8" fill="#FFFFFF" />
            </g>
          ) : (
            <g>
              <path
                d="M -35 -1 Q -22 3 -10 -1"
                fill="none"
                stroke={PALETTE.sakuOutline}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 10 -1 Q 22 3 35 -1"
                fill="none"
                stroke={PALETTE.sakuOutline}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* EYEBROWS: Natural straight, medium thickness (#302923) */}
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

          {/* NOSE: Minimalist small rounded cartoon nose */}
          <path
            d="M -2 4 Q 4 14 -2 18"
            fill="none"
            stroke={PALETTE.sakuOutline}
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* MOUTH: Friendly smile / expression (#A85F55) */}
          {expression === "smile" && (
            <path
              d="M -14 31 Q 0 41 14 31"
              fill="none"
              stroke={PALETTE.sakuMouth}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
          {expression === "curious" && (
            <ellipse
              cx="0"
              cy="34"
              rx="6"
              ry="7"
              fill={PALETTE.sakuMouth}
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.2"
            />
          )}
          {expression === "excited" && (
            <path
              d="M -15 29 Q 0 44 15 29 Z"
              fill={PALETTE.sakuMouth}
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          )}

          {/* GLASSES: Permanent round-rectangular black matte (#252525), transparent lenses */}
          <g>
            <rect
              x="-42"
              y="-14"
              width="36"
              height="26"
              rx="7"
              fill="rgba(255, 255, 255, 0.08)"
              stroke={PALETTE.sakuGlasses}
              strokeWidth="3.6"
            />
            <rect
              x="6"
              y="-14"
              width="36"
              height="26"
              rx="7"
              fill="rgba(255, 255, 255, 0.08)"
              stroke={PALETTE.sakuGlasses}
              strokeWidth="3.6"
            />
            {/* Bridge */}
            <path
              d="M -6 -2 Q 0 -5 6 -2"
              fill="none"
              stroke={PALETTE.sakuGlasses}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            {/* Side temples */}
            <line
              x1="-52"
              y1="-4"
              x2="-42"
              y2="-3"
              stroke={PALETTE.sakuGlasses}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <line
              x1="42"
              y1="-3"
              x2="52"
              y2="-4"
              stroke={PALETTE.sakuGlasses}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </g>

          {/* HAIR: Short textured side-swept dark natural black (#25272B), swept to character's right */}
          <g>
            <path
              d="M -55 -10
                 C -58 -48, -32 -72, 2 -72
                 C 36 -72, 58 -48, 55 -10
                 C 53 -24, 46 -32, 38 -36
                 C 24 -42, 8 -40, -10 -34
                 C -24 -28, -36 -30, -44 -22
                 C -49 -18, -52 -14, -55 -10 Z"
              fill={PALETTE.sakuHair}
              stroke={PALETTE.sakuOutline}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Natural side-swept bangs falling lightly to character's right (viewer's left) */}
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
