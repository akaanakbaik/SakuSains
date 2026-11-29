import React from "react";
import { interpolate } from "remotion";
import { PALETTE } from "../timeline";

export const MuscleArmDiagram: React.FC<{ frame: number }> = ({ frame }) => {
  const flex = interpolate(Math.sin(frame * 0.18), [-1, 1], [-10, -58]);
  const pulse = (frame % 24) / 24;

  return (
    <g transform="translate(540, 860)">
      {/* Clean circular stage */}
      <circle cx="0" cy="0" r="240" fill="#E8EEF5" stroke={PALETTE.sakuOutline} strokeWidth="4" />
      {/* Upper arm */}
      <rect
        x="-140"
        y="-28"
        width="160"
        height="56"
        rx="28"
        fill={PALETTE.sakuSkin}
        stroke={PALETTE.sakuOutline}
        strokeWidth="4"
      />
      {/* Bicep highlight */}
      <ellipse
        cx="-60"
        cy="-14"
        rx={interpolate(flex, [-58, -10], [44, 28])}
        ry={interpolate(flex, [-58, -10], [20, 12])}
        fill={PALETTE.accentCoral}
        opacity="0.85"
      />
      {/* Forearm rotating at elbow */}
      <g transform={`translate(0, 0) rotate(${flex})`}>
        <rect
          x="-18"
          y="-24"
          width="160"
          height="48"
          rx="24"
          fill={PALETTE.sakuSkin}
          stroke={PALETTE.sakuOutline}
          strokeWidth="4"
        />
        <circle cx="145" cy="0" r="24" fill={PALETTE.sakuSkin} stroke={PALETTE.sakuOutline} strokeWidth="4" />
      </g>
      {/* Joint pivot */}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="4" />
      {/* Nerve impulse dot */}
      <circle
        cx={interpolate(pulse, [0, 1], [-120, 0])}
        cy="0"
        r="8"
        fill={PALETTE.accentGold}
      />
    </g>
  );
};

export const BlueSkyDiagram: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = Math.sin(frame * 0.08) * 14;
  return (
    <g transform="translate(540, 860)">
      <circle cx="0" cy="0" r="240" fill="#7EC8F2" stroke={PALETTE.sakuOutline} strokeWidth="4" />
      {/* Sun */}
      <circle cx="-115" cy="-110" r="46" fill="#FBBF24" stroke={PALETTE.sakuOutline} strokeWidth="3.5" />
      {/* Light scattering rays */}
      <line x1="-70" y1="-70" x2="-10" y2="-15" stroke="#FEF08A" strokeWidth="5" strokeLinecap="round" />
      <line x1="-15" y1="-15" x2="35" y2="-45" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
      <line x1="-15" y1="-15" x2="45" y2="15" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
      <line x1="-15" y1="-15" x2="-45" y2="35" stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" />
      {/* Air molecule */}
      <circle cx="-10" cy="-15" r="14" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="3" />
      {/* Clean flat clouds */}
      <g transform={`translate(${drift}, 85)`}>
        <rect x="-90" y="0" width="130" height="44" rx="22" fill="#FFFFFF" stroke={PALETTE.sakuOutline} strokeWidth="3" />
        <circle cx="-45" cy="0" r="24" fill="#FFFFFF" />
        <circle cx="-10" cy="-8" r="28" fill="#FFFFFF" />
      </g>
    </g>
  );
};

export const BeatingHeartDiagram: React.FC<{ frame: number }> = ({ frame }) => {
  // Lub-dub heartbeat cycle every 28 frames
  const beatCycle = frame % 28;
  const beatScale =
    beatCycle < 4
      ? interpolate(beatCycle, [0, 4], [1, 1.12])
      : beatCycle < 9
        ? interpolate(beatCycle, [4, 9], [1.12, 1.02])
        : beatCycle < 13
          ? interpolate(beatCycle, [9, 13], [1.02, 1.08])
          : interpolate(beatCycle, [13, 28], [1.08, 1]);

  const ecgOffset = (frame * 8) % 240;

  return (
    <g transform="translate(540, 740)">
      {/* ECG Wave Line behind heart */}
      <g opacity="0.55">
        <path
          d={`M -420 0 L -220 0 L -190 -24 L -165 0 L -145 25 L -120 -95 L -95 55 L -75 0 L -35 -28 L 0 0 L 420 0`}
          fill="none"
          stroke="#4ADE80"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={`translate(${ecgOffset - 120}, 0)`}
        />
      </g>

      {/* Stylized clean anatomical/cartoon heart */}
      <g transform={`scale(${beatScale})`}>
        {/* Aorta */}
        <path
          d="M -20 -95 C -20 -150, 45 -155, 52 -105"
          fill="none"
          stroke="#C53030"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M -20 -95 C -20 -150, 45 -155, 52 -105"
          fill="none"
          stroke={PALETTE.sakuOutline}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Heart body */}
        <path
          d="M 0 130 C -115 65, -145 -45, -75 -95 C -35 -122, -5 -95, 0 -68 C 5 -95, 35 -122, 75 -95 C 145 -45, 115 65, 0 130 Z"
          fill="#E53E3E"
          stroke={PALETTE.sakuOutline}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Highlight */}
        <path
          d="M -72 -58 Q -85 -22 -65 15"
          fill="none"
          stroke="#FEB2B2"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Curious face on heart? Keep it clean scientific cartoon without clutter */}
      </g>
    </g>
  );
};
