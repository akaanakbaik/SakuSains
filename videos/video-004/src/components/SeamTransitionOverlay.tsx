import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, smootherStep } from "../timeline";

function seamBell(frame: number, center: number, halfWidth: number): number {
  const up = smootherStep(center - halfWidth, center, frame);
  const down = 1 - smootherStep(center, center + halfWidth, frame);
  return Math.min(up, down);
}

export const SeamTransitionOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  const diveCranial = seamBell(frame, 174, 12);
  const diveNeuron = seamBell(frame, 786, 10);
  const diveDream = seamBell(frame, 1036, 12);
  const exitDream = seamBell(frame, 1255, 12);

  const strength = Math.max(diveCranial, diveNeuron, diveDream, exitDream);
  if (strength <= 0.01) return null;

  const tint =
    diveDream > 0.05
      ? "rgba(32, 48, 92, 0.72)"
      : diveCranial > 0.05
        ? "rgba(17, 31, 61, 0.78)"
        : exitDream > 0.05
          ? "rgba(16, 29, 56, 0.78)"
          : "rgba(14, 24, 48, 0.7)";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundColor: tint,
        opacity: strength,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 480 + strength * 360,
          height: 480 + strength * 360,
          borderRadius: 9999,
          border: `3px solid ${PALETTE.activeGold}`,
          opacity: strength * 0.35,
        }}
      />
    </div>
  );
};
