import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT_FAMILY } from "../timeline";

interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

// Timed to ElevenLabs v4 voiceover segments (30 FPS).
const SUBTITLES: SubtitleCue[] = [
  { start: 0, end: 45, text: "Pernah penasaran..." },
  { start: 45, end: 104, text: "kenapa tubuh kita bisa bergerak," },
  { start: 104, end: 148, text: "langit terlihat biru," },
  { start: 148, end: 219, text: "atau planet bisa mengelilingi Matahari?" },
  { start: 219, end: 347, text: "Halo! Aku Saku, teman belajar sains kamu di SakuSains." },
  {
    start: 347,
    end: 516,
    text: "Di sini, kita akan mengenal dunia sains dengan cara yang sederhana, menarik, dan mudah dipahami.",
  },
  {
    start: 516,
    end: 722,
    text: "Mulai dari tubuh manusia, biologi, fisika, kimia, luar angkasa, alam, sampai teknologi!",
  },
  {
    start: 722,
    end: 822,
    text: "Nggak harus jago sains untuk bisa ikut belajar.",
  },
  {
    start: 822,
    end: 917,
    text: "Karena hal-hal menarik di sekitar kita selalu punya penjelasan ilmiah.",
  },
  {
    start: 917,
    end: 1060,
    text: "Di video berikutnya, kita akan membahas fakta menarik tentang tubuh manusia.",
  },
  {
    start: 1060,
    end: 1173,
    text: "Salah satunya, kenapa jantung kita bisa berdetak tanpa kita perintah?",
  },
  {
    start: 1173,
    end: 1299,
    text: "Yuk, ikuti SakuSains di YouTube, TikTok, Instagram, dan Facebook!",
  },
  { start: 1299, end: 1406, text: "SakuSains. Kenali Dunia, Pahami Sains!" },
];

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

  return (
    <div
      style={{
        position: "absolute",
        bottom: 54,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: Math.min(fadeIn, fadeOut),
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(17, 24, 39, 0.56)",
          color: "#FFFFFF",
          fontFamily: FONT_FAMILY,
          fontSize: 27,
          fontWeight: 600,
          lineHeight: 1.36,
          padding: "11px 22px",
          borderRadius: 14,
          textAlign: "center",
          maxWidth: 920,
          border: "1px solid rgba(255, 255, 255, 0.14)",
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
