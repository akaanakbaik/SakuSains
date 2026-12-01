import React from "react";
import { useCurrentFrame } from "remotion";
import {
  FONT_FAMILY,
  HICCUP_BEATS,
  PALETTE,
  clamp01,
  computeGlottisClosure,
  smootherStep,
} from "../timeline";

interface CalloutProps {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  label: string;
  sublabel?: string;
  accentColor?: string;
  boxWidth?: number;
  opacity: number;
}

const AnatomyCallout: React.FC<CalloutProps> = ({
  x,
  y,
  targetX,
  targetY,
  label,
  sublabel,
  accentColor = PALETTE.brandAccent,
  boxWidth = 376,
  opacity,
}) => {
  if (opacity <= 0.02) return null;
  const halfW = boxWidth / 2;
  return (
    <g opacity={opacity}>
      <line
        x1={x}
        y1={y}
        x2={targetX}
        y2={targetY}
        stroke={accentColor}
        strokeWidth="3"
        strokeDasharray="6 6"
      />
      <circle cx={targetX} cy={targetY} r="7" fill={accentColor} />
      <circle
        cx={targetX}
        cy={targetY}
        r="13"
        fill="none"
        stroke={accentColor}
        strokeWidth="2.4"
        opacity="0.6"
      />
      <rect
        x={x - halfW}
        y={y - 34}
        width={boxWidth}
        height={sublabel ? 80 : 58}
        rx="12"
        fill={PALETTE.labelBg}
        stroke={accentColor}
        strokeWidth="2.4"
      />
      <text
        x={x}
        y={y - 2}
        textAnchor="middle"
        fill={PALETTE.textPrimary}
        fontFamily={FONT_FAMILY}
        fontSize="25"
        fontWeight="800"
      >
        {label}
      </text>
      {sublabel && (
        <text
          x={x}
          y={y + 28}
          textAnchor="middle"
          fill={PALETTE.textMuted}
          fontFamily={FONT_FAMILY}
          fontSize="19"
          fontWeight="600"
        >
          {sublabel}
        </text>
      )}
    </g>
  );
};

export const AnnotationLayer: React.FC = () => {
  const frame = useCurrentFrame();

  const shot3LabelOpacity =
    smootherStep(390, 415, frame) * (1 - smootherStep(500, 520, frame));

  const shot4Opacity =
    smootherStep(520, 545, frame) * (1 - smootherStep(812, 832, frame));
  const isSpasmPhase = frame >= 665 && frame < 828;

  const shot5Opacity =
    smootherStep(835, 860, frame) * (1 - smootherStep(1132, 1152, frame));
  const vagusLabelOpacity =
    smootherStep(920, 945, frame) * (1 - smootherStep(1055, 1075, frame));
  const brainstemLabelOpacity =
    smootherStep(985, 1010, frame) * (1 - smootherStep(1115, 1140, frame));
  const phrenicLabelOpacity =
    smootherStep(1050, 1075, frame) * (1 - smootherStep(1135, 1155, frame));

  const shot6Opacity =
    smootherStep(1160, 1185, frame) * (1 - smootherStep(1412, 1432, frame));
  const glottisClosure = computeGlottisClosure(frame);
  const hicBadgePop =
    clamp01(1 - Math.abs(frame - HICCUP_BEATS.glottisSnapTwo) / 22) *
    (frame >= HICCUP_BEATS.glottisSnapTwo - 2 ? 1 : 0);

  const shot7Opacity =
    smootherStep(1440, 1468, frame) * (1 - smootherStep(1620, 1645, frame));

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <AnatomyCallout
        x={305}
        y={1175}
        targetX={515}
        targetY={1035}
        label="DIAFRAGMA"
        sublabel="Otot kubah di bawah paru-paru"
        accentColor={PALETTE.brandCoral}
        boxWidth={392}
        opacity={shot3LabelOpacity}
      />

      {shot4Opacity > 0.02 && (
        <g opacity={shot4Opacity}>
          <rect
            x="90"
            y="140"
            width="640"
            height="72"
            rx="14"
            fill={PALETTE.labelBg}
            stroke={isSpasmPhase ? PALETTE.brandCoral : PALETTE.brandAccent}
            strokeWidth="2.8"
          />
          <circle
            cx="130"
            cy="176"
            r="10"
            fill={isSpasmPhase ? PALETTE.brandCoral : PALETTE.brandAccent}
          />
          <text
            x="158"
            y="185"
            fill={PALETTE.textPrimary}
            fontFamily={FONT_FAMILY}
            fontSize="26"
            fontWeight="800"
          >
            {isSpasmPhase ? "CEGUKAN: KONTRAKSI MENDADAK" : "PERNAPASAN NORMAL"}
          </text>

          <AnatomyCallout
            x={280}
            y={470}
            targetX={450}
            targetY={690}
            label="OTOT INTERKOSTAL"
            sublabel="Antartulang rusuk"
            accentColor={PALETTE.brandAccent}
            boxWidth={360}
            opacity={shot4Opacity}
          />

          <AnatomyCallout
            x={775}
            y={1195}
            targetX={585}
            targetY={1070}
            label="DIAFRAGMA"
            sublabel={isSpasmPhase ? "Tarik tajam ke bawah" : "Turun perlahan"}
            accentColor={isSpasmPhase ? PALETTE.brandCoral : PALETTE.brandAccent}
            boxWidth={360}
            opacity={shot4Opacity}
          />
        </g>
      )}

      {shot5Opacity > 0.02 && (
        <g opacity={shot5Opacity}>
          <rect
            x="90"
            y="140"
            width="450"
            height="54"
            rx="10"
            fill={PALETTE.labelBg}
            stroke={PALETTE.labelBorder}
            strokeWidth="2"
          />
          <text
            x="315"
            y="175"
            textAnchor="middle"
            fill={PALETTE.textMuted}
            fontFamily={FONT_FAMILY}
            fontSize="21"
            fontWeight="700"
          >
            Ilustrasi konseptual sinyal refleks
          </text>

          <AnatomyCallout
            x={280}
            y={1110}
            targetX={560}
            targetY={1000}
            label="SARAF VAGUS"
            sublabel="Jalur sensorik dari perut"
            accentColor={PALETTE.nervePulse}
            boxWidth={350}
            opacity={vagusLabelOpacity}
          />

          <AnatomyCallout
            x={755}
            y={430}
            targetX={555}
            targetY={585}
            label="JARINGAN BATANG OTAK"
            sublabel="Pemrosesan refleks otomatis"
            accentColor={PALETTE.nervePulse}
            boxWidth={410}
            opacity={brainstemLabelOpacity}
          />

          <AnatomyCallout
            x={280}
            y={790}
            targetX={455}
            targetY={860}
            label="SARAF FRENIKUS"
            sublabel="Perintah refleks ke diafragma"
            accentColor={PALETTE.brandCoral}
            boxWidth={370}
            opacity={phrenicLabelOpacity}
          />
        </g>
      )}

      {shot6Opacity > 0.02 && (
        <g opacity={shot6Opacity}>
          <rect
            x="90"
            y="140"
            width="450"
            height="70"
            rx="14"
            fill={PALETTE.labelBg}
            stroke={
              glottisClosure > 0.6 ? PALETTE.acousticWave : PALETTE.brandAccent
            }
            strokeWidth="2.8"
          />
          <text
            x="315"
            y="184"
            textAnchor="middle"
            fill={PALETTE.textPrimary}
            fontFamily={FONT_FAMILY}
            fontSize="26"
            fontWeight="800"
          >
            {glottisClosure > 0.6 ? "GLOTIS MENUTUP RAPAT" : "GLOTIS TERBUKA"}
          </text>

          <AnatomyCallout
            x={775}
            y={520}
            targetX={560}
            targetY={830}
            label="PITA SUARA & GLOTIS"
            sublabel="Di dalam laring"
            accentColor={PALETTE.acousticWave}
            boxWidth={390}
            opacity={shot6Opacity}
          />

          {hicBadgePop > 0.05 && (
            <g
              transform={`translate(540, 420) scale(${0.82 + hicBadgePop * 0.25})`}
              opacity={hicBadgePop}
            >
              <rect
                x="-110"
                y="-44"
                width="220"
                height="88"
                rx="22"
                fill={PALETTE.acousticWave}
                stroke="#0F172A"
                strokeWidth="4"
              />
              <text
                x="0"
                y="14"
                textAnchor="middle"
                fill="#0F172A"
                fontFamily={FONT_FAMILY}
                fontSize="48"
                fontWeight="900"
              >
                HIK!
              </text>
            </g>
          )}
        </g>
      )}

      {shot7Opacity > 0.02 && (
        <g opacity={shot7Opacity}>
          <AnatomyCallout
            x={270}
            y={300}
            targetX={515}
            targetY={275}
            label="1. SISTEM SARAF"
            accentColor={PALETTE.nervePulse}
            boxWidth={340}
            opacity={shot7Opacity}
          />
          <AnatomyCallout
            x={800}
            y={465}
            targetX={555}
            targetY={435}
            label="3. GLOTIS"
            accentColor={PALETTE.acousticWave}
            boxWidth={290}
            opacity={shot7Opacity}
          />
          <AnatomyCallout
            x={785}
            y={1145}
            targetX={560}
            targetY={1185}
            label="2. OTOT PERNAPASAN"
            accentColor={PALETTE.brandCoral}
            boxWidth={375}
            opacity={shot7Opacity}
          />
        </g>
      )}
    </svg>
  );
};
