import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_FAMILY } from "../timeline";

interface SubtitleCue {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

// Lower-middle subtitle standard (Video 002+): bottom 400px, max 2 lines, safe across TikTok/Reels/Shorts.
const SUBTITLES: SubtitleCue[] = [
  { start: 0, end: 82, text: "Pernah sadar nggak... waktu kamu tidur nyenyak," },
  {
    start: 82,
    end: 165,
    text: "jantungmu tetap berdetak tanpa pernah kamu suruh?",
    highlight: "tetap berdetak",
  },
  { start: 165, end: 285, text: "Kok bisa, ya? Yuk, kita lihat langsung ke dalam dada kita!" },
  {
    start: 285,
    end: 390,
    text: "Ternyata, jantung punya generator listrik alaminya sendiri!",
    highlight: "generator listrik alaminya",
  },
  {
    start: 390,
    end: 495,
    text: "Namanya nodus sinoatrial, di bagian atas serambi kanan.",
    highlight: "nodus sinoatrial",
  },
  {
    start: 495,
    end: 645,
    text: "Sel-sel khusus di sini otomatis memicu sinyal listrik secara teratur.",
    highlight: "sinyal listrik",
  },
  {
    start: 645,
    end: 745,
    text: "Sinyal menyebar ke serambi atas supaya berkontraksi dulu,",
    highlight: "serambi atas",
  },
  {
    start: 745,
    end: 830,
    text: "jeda sekejap di tengah, lalu turun ke bilik bawah",
    highlight: "bilik bawah",
  },
  {
    start: 830,
    end: 930,
    text: "supaya jantung memompa darah ke seluruh tubuh!",
    highlight: "memompa darah",
  },
  {
    start: 930,
    end: 1020,
    text: "Otak nggak perlu menyuruh jantung berdetak tiap detik.",
  },
  {
    start: 1020,
    end: 1105,
    text: "Tapi lewat sistem saraf otonom, otak mengatur kecepatannya...",
    highlight: "sistem saraf otonom",
  },
  {
    start: 1105,
    end: 1185,
    text: "melambat saat kamu tidur, dan mengebut saat berlari!",
    highlight: "melambat",
  },
  {
    start: 1185,
    end: 1265,
    text: "Jadi, jantung berdetak karena listrik alaminya sendiri.",
    highlight: "listrik alaminya sendiri",
  },
  {
    start: 1265,
    end: 1316,
    text: "SakuSains. Kenali Dunia, Pahami Sains!",
    highlight: "SakuSains.",
  },
];

function renderHighlightedText(text: string, highlight?: string): React.ReactNode {
  if (!highlight) return text;
  const idx = text.indexOf(highlight);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: "#FDE047" }}>{highlight}</span>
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
  const slideY = interpolate(frame, [active.start, active.start + 5], [8, 0], {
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
          backgroundColor: "rgba(15, 23, 42, 0.78)",
          color: "#FFFFFF",
          fontFamily: FONT_FAMILY,
          fontSize: 34,
          fontWeight: 800,
          lineHeight: 1.32,
          padding: "14px 26px",
          borderRadius: 16,
          textAlign: "center",
          maxWidth: 912,
          border: "2px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.28)",
        }}
      >
        {renderHighlightedText(active.text, active.highlight)}
      </div>
    </div>
  );
};
