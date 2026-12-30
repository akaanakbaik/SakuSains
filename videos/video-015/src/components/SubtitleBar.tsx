import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, SUBTITLES, SCENES, easeOutCubic, evalEase, smootherStep } from "../timeline";

const renderHighlighted = (text: string, highlight?: string) => {
  if (!highlight) return text;
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: PALETTE.amber }}>{text.slice(idx, idx + highlight.length)}</span>
      {text.slice(idx + highlight.length)}
    </>
  );
};

export const SubtitleBar: React.FC = () => {
  const frame = useCurrentFrame();
  const active = SUBTITLES.find((s) => frame >= s.start && frame <= s.end);
  if (!active) return null;

  const isOutro = frame >= SCENES.s10Start;
  const fadeIn = evalEase(easeOutCubic, (frame - active.start) / 9);
  const fadeOut = smootherStep((active.end - frame) / 8);
  const opacity = Math.min(fadeIn, fadeOut);
  const rise = (1 - fadeIn) * 10;

  return (
    <div
      style={{
        position: "absolute",
        left: 84,
        right: 84,
        bottom: isOutro ? 265 : 365,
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
          borderRadius: 16,
          backgroundColor: "rgba(15, 20, 27, 0.92)",
          border: "1.5px solid rgba(244, 244, 242, 0.22)",
          textAlign: "center",
          fontFamily: "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif",
          fontSize: 31,
          fontWeight: 700,
          lineHeight: 1.32,
          color: PALETTE.offWhite,
          letterSpacing: "-0.01em",
        }}
      >
        <div>{renderHighlighted(active.line1, active.highlight)}</div>
        {active.line2 ? <div>{renderHighlighted(active.line2, active.highlight)}</div> : null}
      </div>
    </div>
  );
};
