import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_FAMILY, PALETTE, SUBTITLES } from "../timeline";

function renderHighlightedText(
  text: string,
  highlight?: string
): React.ReactNode {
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

  const fadeIn = interpolate(frame, [active.start, active.start + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [active.end - 4, active.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(frame, [active.start, active.start + 5], [7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 400,
        left: 84,
        right: 84,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: Math.min(fadeIn, fadeOut),
        transform: `translateY(${slideY}px)`,
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.subtitleBg,
          color: "#FFFFFF",
          fontFamily: FONT_FAMILY,
          fontSize: 34,
          fontWeight: 800,
          lineHeight: 1.32,
          padding: "14px 26px",
          borderRadius: 16,
          textAlign: "center",
          maxWidth: 912,
          border: "2px solid rgba(255, 255, 255, 0.16)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
        }}
      >
        {renderHighlightedText(active.text, active.highlight)}
      </div>
    </div>
  );
};
