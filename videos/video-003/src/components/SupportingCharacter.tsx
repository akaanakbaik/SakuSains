import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, isBlinking } from "../timeline";

export type RakaMood = "drinking" | "hiccup" | "confused" | "relieved";

interface SupportingCharacterProps {
  mood: RakaMood;
  x?: number;
  y?: number;
  scale?: number;
  hiccupIntensity?: number;
  glassRaise?: number;
  waterSplash?: number;
}

export const SupportingCharacter: React.FC<SupportingCharacterProps> = ({
  mood,
  x = 540,
  y = 920,
  scale = 1,
  hiccupIntensity = 0,
  glassRaise = 0,
  waterSplash = 0,
}) => {
  const frame = useCurrentFrame();
  const blink = isBlinking(frame, 41);

  const breathY = Math.sin(frame * 0.09) * 2.2;
  const shoulderLift = -hiccupIntensity * 14;
  const chestPopScaleX = 1 + hiccupIntensity * 0.045;
  const chestPopScaleY = 1 - hiccupIntensity * 0.035;
  const headJerkY = -hiccupIntensity * 10;
  const headTilt =
    mood === "confused"
      ? 6 + Math.sin(frame * 0.08) * 1.5
      : mood === "hiccup"
        ? -hiccupIntensity * 6
        : Math.sin(frame * 0.05) * 1.6;

  const glassX = 76 - glassRaise * 48;
  const glassY = 26 - glassRaise * 112 - hiccupIntensity * 10;
  const glassTilt = -glassRaise * 18 + hiccupIntensity * 12;
  const rippleAmp = waterSplash * 8 + Math.sin(frame * 0.25) * 1.6;

  const shoulderX = 56;
  const shoulderY = -36;
  const handX = glassX + 18;
  const handY = glassY + 8;
  const elbowX = (shoulderX + handX) * 0.5 + 34 * (1 - glassRaise * 0.35);
  const elbowY = (shoulderY + handY) * 0.5 + 36;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g>
        <rect
          x="-54"
          y="108"
          width="108"
          height="58"
          fill={PALETTE.rakaPants}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
        />
        <path
          d="M -52 135 L -54 275 L -12 275 L -8 145 Z"
          fill={PALETTE.rakaPants}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M 8 145 L 12 275 L 54 275 L 52 135 Z"
          fill={PALETTE.rakaPants}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </g>

      <g
        transform={`translate(0, ${breathY + shoulderLift}) scale(${chestPopScaleX}, ${chestPopScaleY})`}
      >
        <g transform="translate(-58, -32) rotate(10)">
          <rect
            x="-14"
            y="-10"
            width="28"
            height="108"
            rx="14"
            fill={PALETTE.rakaSkin}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
          />
          <rect
            x="-15"
            y="-12"
            width="30"
            height="42"
            rx="12"
            fill={PALETTE.rakaShirt}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
          />
        </g>

        <path
          d="M -54 -56 Q 0 -68 54 -56 L 62 118 Q 0 126 -62 118 Z"
          fill={PALETTE.rakaShirt}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path
          d="M -22 -60 Q 0 -42 22 -60"
          fill="none"
          stroke={PALETTE.rakaShirtShade}
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M -15 -92 L -15 -56 Q 0 -48 15 -56 L 15 -92 Z"
          fill={PALETTE.rakaSkin}
          stroke={PALETTE.sakuOutline}
          strokeWidth="3.2"
        />
        <path
          d="M -13 -84 Q 0 -74 13 -84 L 13 -76 Q 0 -66 -13 -76 Z"
          fill={PALETTE.rakaSkinShadow}
        />

        <g transform={`translate(0, ${-148 + headJerkY}) rotate(${headTilt})`}>
          <ellipse
            cx="-54"
            cy="6"
            rx="10"
            ry="15"
            fill={PALETTE.rakaSkin}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
          />
          <ellipse
            cx="54"
            cy="6"
            rx="10"
            ry="15"
            fill={PALETTE.rakaSkin}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
          />

          <path
            d="M -52 -16 C -54 -56, 54 -56, 52 -16 C 52 26, 34 58, 0 60 C -34 58, -52 26, -52 -16 Z"
            fill={PALETTE.rakaSkin}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.4"
          />

          {!blink || mood === "hiccup" ? (
            <g>
              <ellipse
                cx="-22"
                cy="-2"
                rx={mood === "hiccup" ? 13 : 11}
                ry={mood === "hiccup" ? 13 : 9}
                fill="#FFFFFF"
                stroke={PALETTE.sakuOutline}
                strokeWidth="2.6"
              />
              <circle
                cx="-21"
                cy="-2"
                r={mood === "hiccup" ? 5.2 : 6.4}
                fill="#2E221D"
              />
              <circle cx="-23" cy="-4.2" r="2" fill="#FFFFFF" />

              <ellipse
                cx="22"
                cy="-2"
                rx={mood === "hiccup" ? 13 : 11}
                ry={mood === "hiccup" ? 13 : 9}
                fill="#FFFFFF"
                stroke={PALETTE.sakuOutline}
                strokeWidth="2.6"
              />
              <circle
                cx="21"
                cy="-2"
                r={mood === "hiccup" ? 5.2 : 6.4}
                fill="#2E221D"
              />
              <circle cx="19" cy="-4.2" r="2" fill="#FFFFFF" />
            </g>
          ) : (
            <g>
              <path
                d="M -33 -1 Q -22 3 -11 -1"
                fill="none"
                stroke={PALETTE.sakuOutline}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M 11 -1 Q 22 3 33 -1"
                fill="none"
                stroke={PALETTE.sakuOutline}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </g>
          )}

          <path
            d={
              mood === "hiccup"
                ? "M -36 -23 Q -22 -28 -10 -21"
                : mood === "confused"
                  ? "M -36 -18 Q -22 -24 -10 -16"
                  : "M -36 -17 Q -22 -20 -10 -17"
            }
            fill="none"
            stroke={PALETTE.rakaHair}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d={
              mood === "hiccup"
                ? "M 10 -21 Q 22 -28 36 -23"
                : mood === "confused"
                  ? "M 10 -22 Q 22 -24 36 -19"
                  : "M 10 -17 Q 22 -20 36 -17"
            }
            fill="none"
            stroke={PALETTE.rakaHair}
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path
            d="M -2 5 Q 4 14 -2 18"
            fill="none"
            stroke={PALETTE.sakuOutline}
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {mood === "drinking" && (
            <ellipse
              cx="0"
              cy="32"
              rx="8"
              ry="6"
              fill={PALETTE.sakuMouth}
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.4"
            />
          )}
          {mood === "hiccup" && (
            <ellipse
              cx="0"
              cy="33"
              rx="10"
              ry="12"
              fill="#8D3F3B"
              stroke={PALETTE.sakuOutline}
              strokeWidth="2.6"
            />
          )}
          {mood === "confused" && (
            <path
              d="M -12 34 Q -2 29 10 35"
              fill="none"
              stroke={PALETTE.sakuOutline}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
          {mood === "relieved" && (
            <path
              d="M -15 30 Q 0 43 15 30"
              fill="none"
              stroke={PALETTE.sakuMouth}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          )}

          <path
            d="M -55 -8 C -58 -52, -30 -74, 2 -74 C 36 -74, 58 -50, 55 -8 C 48 -24, 34 -34, 16 -36 C -2 -38, -24 -32, -38 -24 C -46 -18, -51 -14, -55 -8 Z"
            fill={PALETTE.rakaHair}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path
            d="M -22 -56 Q 2 -64 26 -50"
            fill="none"
            stroke={PALETTE.rakaHairHighlight}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>

        <g>
          <path
            d={`M ${shoulderX} ${shoulderY} Q ${elbowX} ${elbowY} ${handX} ${handY}`}
            fill="none"
            stroke={PALETTE.sakuOutline}
            strokeWidth="32"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M ${shoulderX} ${shoulderY} Q ${elbowX} ${elbowY} ${handX} ${handY}`}
            fill="none"
            stroke={PALETTE.rakaSkin}
            strokeWidth="25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx={shoulderX}
            cy={shoulderY + 4}
            r="17"
            fill={PALETTE.rakaShirt}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
          />
        </g>

        <g transform={`translate(${glassX}, ${glassY}) rotate(${glassTilt})`}>
          <path
            d="M -26 -38 L 26 -38 L 20 38 L -20 38 Z"
            fill="rgba(230, 245, 255, 0.45)"
            stroke={PALETTE.glassStroke}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d={`M -23 ${-10 + rippleAmp * 0.4} Q 0 ${-16 - rippleAmp} 23 ${-10 - rippleAmp * 0.4} L 18 35 L -18 35 Z`}
            fill={PALETTE.waterFill}
            opacity="0.88"
          />
          <path
            d={`M -22 ${-10 + rippleAmp * 0.4} Q 0 ${-16 - rippleAmp} 22 ${-10 - rippleAmp * 0.4}`}
            fill="none"
            stroke={PALETTE.waterHighlight}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1="-14"
            y1="-30"
            x2="-11"
            y2="26"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.72"
          />
          <ellipse
            cx="0"
            cy="-38"
            rx="26"
            ry="5"
            fill="rgba(255,255,255,0.28)"
            stroke={PALETTE.glassStroke}
            strokeWidth="2.8"
          />

          <ellipse
            cx="21"
            cy="6"
            rx="11"
            ry="15"
            fill={PALETTE.rakaSkin}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3"
          />

          {waterSplash > 0.15 && (
            <g>
              <circle
                cx={-12 - waterSplash * 18}
                cy={-44 - waterSplash * 26}
                r={4.5 * waterSplash}
                fill={PALETTE.waterFill}
              />
              <circle
                cx={14 + waterSplash * 20}
                cy={-48 - waterSplash * 22}
                r={3.8 * waterSplash}
                fill={PALETTE.waterHighlight}
              />
              <circle
                cx={2 + waterSplash * 8}
                cy={-54 - waterSplash * 30}
                r={3.2 * waterSplash}
                fill={PALETTE.waterFill}
              />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
