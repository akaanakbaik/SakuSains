import React from "react";
import { useCurrentFrame } from "remotion";
import { SakuCharacter } from "./SakuCharacter";
import {
  FONT_FAMILY,
  PALETTE,
  SHOTS,
  lerp,
  smootherStep,
} from "../timeline";

export const ClosingStudioScene: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < SHOTS.scienceSummary.start) return null;

  const sceneEnter = smootherStep(
    SHOTS.scienceSummary.start,
    SHOTS.scienceSummary.start + 18,
    frame
  );

  const isClosing = frame >= SHOTS.closing.start;

  const card1In = smootherStep(1268, 1286, frame);
  const card2In = smootherStep(1352, 1370, frame);
  const summaryOut = 1 - smootherStep(1434, 1446, frame);

  const brandIn = smootherStep(1444, 1464, frame);

  const pose = isClosing ? "wave" : "explain";
  const expression = isClosing ? "excited" : frame < 1358 ? "smile" : "curious";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: sceneEnter,
        pointerEvents: "none",
        fontFamily: FONT_FAMILY,
      }}
    >
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <rect x="0" y="1290" width="1080" height="630" fill={PALETTE.studioFloor} />
        <rect x="0" y="1282" width="1080" height="14" fill={PALETTE.studioFloorTrim} />

        <g transform="translate(760, 310)">
          <rect
            x="0"
            y="0"
            width="210"
            height="270"
            rx="14"
            fill="rgba(12, 23, 48, 0.72)"
            stroke="rgba(148, 163, 184, 0.25)"
            strokeWidth="3"
          />
          <line
            x1="105"
            y1="0"
            x2="105"
            y2="270"
            stroke="rgba(148, 163, 184, 0.22)"
            strokeWidth="3"
          />
          <line
            x1="0"
            y1="135"
            x2="210"
            y2="135"
            stroke="rgba(148, 163, 184, 0.22)"
            strokeWidth="3"
          />
          <circle cx="155" cy="58" r="18" fill="#FDE68A" />
          <circle cx="163" cy="52" r="15" fill="rgba(12, 23, 48, 0.95)" />
        </g>

        <ellipse cx="298" cy="560" rx="205" ry="205" fill="rgba(246, 196, 83, 0.08)" />
        <circle
          cx="298"
          cy="560"
          r="196"
          fill="none"
          stroke="rgba(138, 180, 248, 0.28)"
          strokeWidth="2.5"
          strokeDasharray="10 8"
        />

        <SakuCharacter
          x={748}
          y={972}
          scale={1.12}
          pose={pose}
          expression={expression}
        />
      </svg>

      {summaryOut > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 938,
            left: 84,
            width: 492,
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: summaryOut,
          }}
        >
          <div
            style={{
              opacity: card1In,
              transform: `translateY(${lerp(18, 0, card1In)}px)`,
              backgroundColor: PALETTE.hudBg,
              border: `2px solid ${PALETTE.activeGold}`,
              borderRadius: 18,
              padding: "16px 22px",
            }}
          >
            <div style={{ color: PALETTE.activeGold, fontSize: 20, fontWeight: 800 }}>
              HIPOTESIS ILMIAH
            </div>
            <div style={{ color: "#F8FAFC", fontSize: 22, fontWeight: 700, marginTop: 4 }}>
              Membantu mengolah memori & emosi saat tidur
            </div>
          </div>

          <div
            style={{
              opacity: card2In,
              transform: `translateY(${lerp(18, 0, card2In)}px)`,
              backgroundColor: PALETTE.hudBg,
              border: `2px solid ${PALETTE.calmTeal}`,
              borderRadius: 18,
              padding: "16px 22px",
            }}
          >
            <div style={{ color: PALETTE.calmTeal, fontSize: 20, fontWeight: 800 }}>
              STATUS RISET SAAT INI
            </div>
            <div style={{ color: "#F1F5F9", fontSize: 22, fontWeight: 700, marginTop: 4 }}>
              Fungsi pastinya masih terus diteliti ilmuwan
            </div>
          </div>
        </div>
      )}

      {brandIn > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 112,
            left: 84,
            right: 84,
            display: "flex",
            justifyContent: "center",
            opacity: brandIn,
            transform: `translateY(${lerp(16, 0, brandIn)}px) scale(${lerp(0.95, 1, brandIn)})`,
          }}
        >
          <div
            style={{
              backgroundColor: PALETTE.hudBg,
              border: `2.5px solid ${PALETTE.activeGold}`,
              borderRadius: 22,
              padding: "18px 42px",
              textAlign: "center",
              boxShadow: "0 14px 36px rgba(0, 0, 0, 0.35)",
            }}
          >
            <div
              style={{
                color: "#FFFFFF",
                fontSize: 48,
                fontWeight: 900,
                letterSpacing: "-0.02em",
              }}
            >
              SakuSains
            </div>
            <div
              style={{
                color: PALETTE.subtitleHighlight,
                fontSize: 26,
                fontWeight: 800,
                marginTop: 4,
              }}
            >
              Kenali Dunia, Pahami Sains!
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
