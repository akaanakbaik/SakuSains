import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_FAMILY, PALETTE, SUBTITLES } from "../timeline";

function renderHighlightedText(text: string, highlight?: string): React.ReactNode {
  if (!highlight) return text;
  const idx = text.indexOf(highlight);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: PALETTE.subtitleHighlight }}>{highlight}</span>
      {text.slice(idx + highlight.length)}
    </>
  );
}

export const SubtitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const active = SUBTITLES.find((c) => frame >= c.start && frame < c.end);

  if (!active) {
    return null;
  }

  const fadeIn = interpolate(frame, [active.start, active.start + 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [active.end - 4, active.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(frame, [active.start, active.start + 6], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scaleIn = interpolate(
    frame,
    [active.start, active.start + 6],
    [0.97, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 420,
        left: 84,
        right: 84,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
        opacity: Math.min(fadeIn, fadeOut),
        transform: `translateY(${slideY}px) scale(${scaleIn})`,
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.subtitleBg,
          color: "#FFFFFF",
          fontFamily: FONT_FAMILY,
          fontSize: 36,
          fontWeight: 800,
          lineHeight: 1.32,
          padding: "15px 28px",
          borderRadius: 18,
          textAlign: "center",
          whiteSpace: "pre-line",
          maxWidth: 912,
          border: "2px solid rgba(255, 255, 255, 0.18)",
          boxShadow: "0 10px 28px rgba(0, 0, 0, 0.36)",
          textShadow: "0 2px 6px rgba(0, 0, 0, 0.65)",
        }}
      >
        {renderHighlightedText(active.text, active.highlight)}
      </div>
    </div>
  );
};
