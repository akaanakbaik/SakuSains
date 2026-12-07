import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, SUBTITLES, smootherStep } from "../timeline";

const renderHighlighted = (text: string, highlight?: string) => {
  if (!highlight) return text;
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlight.length);
  const after = text.slice(idx + highlight.length);
  return (
    <>
      {before}
      <span style={{ color: PALETTE.reflexBright }}>{match}</span>
      {after}
    </>
  );
};

export const SubtitleBar: React.FC = () => {
  const frame = useCurrentFrame();
  const active = SUBTITLES.find((s) => frame >= s.start && frame <= s.end);
  if (!active) return null;

  const fadeIn = smootherStep((frame - active.start) / 6);
  const fadeOut = smootherStep((active.end - frame) / 6);
  const opacity = Math.min(fadeIn, fadeOut);
  const rise = (1 - fadeIn) * 10;

  return (
    <div
      style={{
        position: "absolute",
        left: 84,
        right: 84,
        bottom: 420,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        transform: `translateY(${rise}px)`,
      }}
    >
      <div
        style={{
          maxWidth: 912,
          padding: "16px 28px",
          borderRadius: 18,
          backgroundColor: "rgba(17, 24, 39, 0.86)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          textAlign: "center",
          fontFamily:
            "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, sans-serif",
          fontSize: 36,
          fontWeight: 700,
          lineHeight: 1.32,
          color: PALETTE.white,
          letterSpacing: "-0.01em",
        }}
      >
        <div>{renderHighlighted(active.line1, active.highlight)}</div>
        {active.line2 ? (
          <div>{renderHighlighted(active.line2, active.highlight)}</div>
        ) : null}
      </div>
    </div>
  );
};
