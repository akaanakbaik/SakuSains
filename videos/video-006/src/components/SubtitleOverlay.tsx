import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, SUBTITLES, smootherStep } from "../timeline";

const FONT_STACK = "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif";

export const SubtitleOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const active = SUBTITLES.find((c) => frame >= c.start && frame <= c.end);

  if (!active) {
    return null;
  }

  const fadeIn = smootherStep(active.start, active.start + 6, frame);
  const fadeOut = 1 - smootherStep(active.end - 6, active.end, frame);
  const opacity = fadeIn * fadeOut;

  const renderLine = (line: string, highlight?: string) => {
    if (!highlight || !line.includes(highlight)) {
      return line;
    }
    const idx = line.indexOf(highlight);
    return (
      <>
        {line.slice(0, idx)}
        <span style={{ color: PALETTE.amberSoft }}>{highlight}</span>
        {line.slice(idx + highlight.length)}
      </>
    );
  };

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
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(19, 26, 38, 0.86)",
          border: "1px solid rgba(248, 250, 252, 0.16)",
          borderRadius: 16,
          padding: "16px 28px",
          textAlign: "center",
          fontFamily: FONT_STACK,
          fontSize: 36,
          fontWeight: 800,
          lineHeight: 1.28,
          color: PALETTE.textLight,
          maxWidth: 912,
        }}
      >
        {active.lines.map((line, i) => (
          <div key={i}>{renderLine(line, active.highlight)}</div>
        ))}
      </div>
    </div>
  );
};
