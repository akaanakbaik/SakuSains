import React from "react";
import { interpolate } from "remotion";
import { PALETTE } from "../timeline";

interface HeartAnatomyProps {
  frame: number;
  x?: number;
  y?: number;
  scale?: number;
  cycleFrames?: number;
  showCutaway?: boolean;
  showSANode?: boolean;
  showConduction?: boolean;
  showBloodArrows?: boolean;
}

export const HeartAnatomy: React.FC<HeartAnatomyProps> = ({
  frame,
  x = 540,
  y = 780,
  scale = 1,
  cycleFrames = 36,
  showCutaway = true,
  showSANode = true,
  showConduction = false,
  showBloodArrows = false,
}) => {
  // Normalized cardiac cycle phase [0, 1)
  const p = (frame % cycleFrames) / cycleFrames;

  // Phase 1: Atrial systole (0.06 -> 0.30)
  const atrialSqueeze =
    p >= 0.06 && p < 0.18
      ? interpolate(p, [0.06, 0.18], [0, 1])
      : p >= 0.18 && p < 0.32
        ? interpolate(p, [0.18, 0.32], [1, 0])
        : 0;

  // Phase 2: AV Node brief pause (0.28 -> 0.42)
  const avActive =
    p >= 0.26 && p < 0.44
      ? Math.sin(interpolate(p, [0.26, 0.44], [0, Math.PI]))
      : 0;

  // Phase 3: Ventricular systole from apex upward (0.42 -> 0.72)
  const ventSqueeze =
    p >= 0.42 && p < 0.56
      ? interpolate(p, [0.42, 0.56], [0, 1])
      : p >= 0.56 && p < 0.74
        ? interpolate(p, [0.56, 0.74], [1, 0])
        : 0;

  // SA Node firing pulse (0.00 -> 0.20)
  const saPulse =
    p < 0.22 ? Math.sin(interpolate(p, [0, 0.22], [0, Math.PI])) : 0;

  // Conduction wave progress along Bundle of His -> Purkinje (0.40 -> 0.68)
  const purkinjeProgress = interpolate(p, [0.4, 0.68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const atriaScaleX = 1 - atrialSqueeze * 0.06;
  const atriaScaleY = 1 - atrialSqueeze * 0.05;
  const ventScaleX = 1 - ventSqueeze * 0.07;
  const ventScaleY = 1 - ventSqueeze * 0.05;
  const ventLiftY = -ventSqueeze * 8;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Superior & Inferior Vena Cava (Right side of heart = viewer's left) */}
      <path
        d="M -112 -210 L -112 -105 C -112 -90 -72 -90 -72 -105 L -72 -210 Z"
        fill={PALETTE.venaBlue}
        stroke={PALETTE.sakuOutline}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M -104 95 L -104 195 L -66 195 L -66 105 Z"
        fill={PALETTE.venaBlue}
        stroke={PALETTE.sakuOutline}
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* Aortic Arch (rising from Left Ventricle, curving right-to-left then descending) */}
      <g>
        {/* 3 upper aortic branches seamlessly attached to aortic arch */}
        <rect x="-36" y="-228" width="22" height="62" rx="10" fill={PALETTE.aortaRed} stroke={PALETTE.sakuOutline} strokeWidth="4.5" />
        <rect x="-2" y="-236" width="22" height="66" rx="10" fill={PALETTE.aortaRed} stroke={PALETTE.sakuOutline} strokeWidth="4.5" />
        <rect x="30" y="-226" width="22" height="62" rx="10" fill={PALETTE.aortaRed} stroke={PALETTE.sakuOutline} strokeWidth="4.5" />
        <path
          d="M -32 -112 C -36 -196, 60 -220, 96 -140 C 110 -106, 98 -68, 72 -62 L 42 -82 C 56 -92, 60 -114, 52 -130 C 36 -166, -2 -158, 0 -108 Z"
          fill={PALETTE.aortaRed}
          stroke={PALETTE.sakuOutline}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>

      {/* Pulmonary Artery trunk */}
      <path
        d="M -14 -72 C -14 -132, 36 -150, 128 -144 L 128 -110 C 66 -112, 32 -102, 26 -62 Z"
        fill={PALETTE.pulmonaryBlue}
        stroke={PALETTE.sakuOutline}
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* UPPER ATRIA GROUP (contracts first) */}
      <g transform={`scale(${atriaScaleX}, ${atriaScaleY})`}>
        {/* Right Atrium (viewer's left) */}
        <path
          d="M -142 -42 C -156 -114, -92 -136, -34 -112 C -18 -100, -16 -38, -22 -14 L -132 -10 Z"
          fill={PALETTE.heartMuscle}
          stroke={PALETTE.sakuOutline}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Left Atrium (viewer's right) */}
        <path
          d="M 24 -106 C 88 -124, 146 -94, 138 -36 L 126 -10 L 18 -14 Z"
          fill={PALETTE.heartMuscle}
          stroke={PALETTE.sakuOutline}
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>

      {/* LOWER VENTRICLES GROUP (contracts from apex upward after AV delay) */}
      <g transform={`translate(0, ${ventLiftY}) scale(${ventScaleX}, ${ventScaleY})`}>
        {/* Main Ventricular Myocardium silhouette (anatomical apex pointing slightly viewer's right/left-ventricle) */}
        <path
          d="M -134 -20 C -144 68, -74 166, 28 206 C 122 174, 166 72, 134 -24 C 98 -44, -98 -44, -134 -20 Z"
          fill={PALETTE.heartMuscle}
          stroke={PALETTE.sakuOutline}
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        {/* Subtle depth shadow on lower-right ventricular curve */}
        <path
          d="M 28 196 C 110 166, 152 74, 128 -14 C 138 66, 98 152, 24 184 Z"
          fill={PALETTE.heartMuscleDark}
          opacity="0.55"
        />
        {/* Subtle clean muscle highlight */}
        <path
          d="M -108 16 C -112 72, -74 128, -24 158"
          fill="none"
          stroke={PALETTE.heartMuscleLight}
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.55"
        />

        {showCutaway && (
          <g>
            {/* Right Atrium interior cavity */}
            <path
              d="M -116 -34 C -124 -84, -76 -104, -36 -84 C -26 -62, -26 -30, -34 -18 L -110 -18 Z"
              fill={PALETTE.heartChamber}
              stroke={PALETTE.heartMuscleDark}
              strokeWidth="4"
            />
            {/* Left Atrium interior cavity */}
            <path
              d="M 32 -84 C 78 -98, 118 -76, 114 -34 L 106 -18 L 28 -18 Z"
              fill={PALETTE.heartChamber}
              stroke={PALETTE.heartMuscleDark}
              strokeWidth="4"
            />
            {/* Right Ventricle interior cavity */}
            <path
              d="M -106 8 C -106 72, -58 134, -8 158 L -8 12 Z"
              fill={PALETTE.heartChamber}
              stroke={PALETTE.heartMuscleDark}
              strokeWidth="4"
            />
            {/* Left Ventricle interior cavity (thicker outer wall) */}
            <path
              d="M 18 12 L 18 164 C 76 138, 108 72, 102 8 Z"
              fill={PALETTE.heartChamber}
              stroke={PALETTE.heartMuscleDark}
              strokeWidth="4"
            />
            {/* Interventricular septum */}
            <path
              d="M -10 -12 L 20 -12 L 18 172 L -10 164 Z"
              fill={PALETTE.heartMuscle}
              stroke={PALETTE.heartMuscleDark}
              strokeWidth="3.5"
            />
          </g>
        )}

        {/* Blood ejection arrows (distinct blue/red arrows, never confused with electricity) */}
        {showBloodArrows && ventSqueeze > 0.15 && (
          <g opacity={ventSqueeze}>
            <path
              d="M -48 82 L -28 -26 L -14 -88"
              fill="none"
              stroke="#93C5FD"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="10 10"
            />
            <path
              d="M 60 88 L 44 -28 L 22 -104"
              fill="none"
              stroke="#FCA5A5"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="10 10"
            />
          </g>
        )}

        {/* ELECTRICAL CONDUCTION SYSTEM (Distinct golden-electric pathway) */}
        {showConduction && (
          <g>
            {/* Internodal pathways across atria */}
            <path
              d="M -86 -82 Q -46 -94 -14 -20"
              fill="none"
              stroke={PALETTE.accentGold}
              strokeWidth={4 + atrialSqueeze * 4}
              strokeLinecap="round"
              opacity={0.45 + atrialSqueeze * 0.55}
            />
            <path
              d="M -86 -82 Q 4 -102 74 -64"
              fill="none"
              stroke={PALETTE.accentGold}
              strokeWidth={4 + atrialSqueeze * 4}
              strokeLinecap="round"
              opacity={0.45 + atrialSqueeze * 0.55}
            />

            {/* AV Node at lower right atrium / septum */}
            <circle
              cx="-12"
              cy="-16"
              r={11 + avActive * 5}
              fill={avActive > 0.2 ? PALETTE.accentElectric : PALETTE.accentGold}
              stroke={PALETTE.sakuOutline}
              strokeWidth="3"
            />

            {/* Bundle of His & Right/Left Bundle Branches down septum */}
            <path
              d="M -12 -6 L 4 22 L 4 152"
              fill="none"
              stroke={PALETTE.accentGold}
              strokeWidth={5 + ventSqueeze * 3}
              strokeLinecap="round"
              opacity={0.4 + ventSqueeze * 0.6}
            />
            {/* Purkinje Fibers sweeping up outer ventricular walls */}
            <path
              d="M 4 152 Q -56 146 -108 42"
              fill="none"
              stroke={PALETTE.accentElectric}
              strokeWidth={4.5 + ventSqueeze * 3.5}
              strokeLinecap="round"
              strokeDasharray="240"
              strokeDashoffset={240 * (1 - purkinjeProgress)}
            />
            <path
              d="M 4 152 Q 72 148 112 36"
              fill="none"
              stroke={PALETTE.accentElectric}
              strokeWidth={4.5 + ventSqueeze * 3.5}
              strokeLinecap="round"
              strokeDasharray="240"
              strokeDashoffset={240 * (1 - purkinjeProgress)}
            />
          </g>
        )}
      </g>

      {/* SA NODE (Upper wall of Right Atrium near Superior Vena Cava) */}
      {showSANode && (
        <g transform={`translate(-86, -82)`}>
          {/* Expanding electric ripple ring */}
          {saPulse > 0.05 && (
            <circle
              cx="0"
              cy="0"
              r={18 + saPulse * 28}
              fill="none"
              stroke={PALETTE.accentElectric}
              strokeWidth="4"
              opacity={1 - saPulse * 0.85}
            />
          )}
          <circle
            cx="0"
            cy="0"
            r={14 + saPulse * 4}
            fill={PALETTE.accentElectric}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.5"
          />
          <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
        </g>
      )}
    </g>
  );
};
