import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { SakuCharacter } from "../components/SakuCharacter";

const TOPICS = [
  { name: "Tubuh & Biologi", color: "#D9534F", delay: 8 },
  { name: "Fisika", color: "#3B82C4", delay: 32 },
  { name: "Kimia", color: "#2B8A78", delay: 56 },
  { name: "Luar Angkasa", color: "#263B59", delay: 80 },
  { name: "Alam", color: "#4D8B31", delay: 104 },
  { name: "Teknologi", color: "#D97706", delay: 128 },
];

const TopicIcon: React.FC<{ index: number; color: string }> = ({ index, color }) => {
  switch (index) {
    case 0: // Heart/Biology
      return (
        <svg width="56" height="56" viewBox="0 0 56 56">
          <path
            d="M28 46 C12 36 8 22 16 14 C21 9 26 12 28 17 C30 12 35 9 40 14 C48 22 44 36 28 46 Z"
            fill={color}
          />
        </svg>
      );
    case 1: // Physics Atom
      return (
        <svg width="56" height="56" viewBox="0 0 56 56">
          <ellipse cx="28" cy="28" rx="22" ry="9" fill="none" stroke={color} strokeWidth="3.2" transform="rotate(30 28 28)" />
          <ellipse cx="28" cy="28" rx="22" ry="9" fill="none" stroke={color} strokeWidth="3.2" transform="rotate(-30 28 28)" />
          <circle cx="28" cy="28" r="5" fill={color} />
        </svg>
      );
    case 2: // Chemistry Flask
      return (
        <svg width="56" height="56" viewBox="0 0 56 56">
          <path d="M22 10 L34 10 L34 22 L44 44 L12 44 L22 22 Z" fill="none" stroke={color} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M17 34 L39 34 L43 44 L13 44 Z" fill={color} opacity="0.85" />
        </svg>
      );
    case 3: // Space Planet
      return (
        <svg width="56" height="56" viewBox="0 0 56 56">
          <circle cx="28" cy="28" r="13" fill={color} />
          <ellipse cx="28" cy="28" rx="24" ry="7" fill="none" stroke={PALETTE.sakuOutline} strokeWidth="3" transform="rotate(-20 28 28)" />
        </svg>
      );
    case 4: // Nature Leaf
      return (
        <svg width="56" height="56" viewBox="0 0 56 56">
          <path d="M14 42 C14 20 28 12 44 12 C44 28 36 42 14 42 Z" fill={color} />
          <line x1="14" y1="42" x2="36" y2="20" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    default: // Technology Chip
      return (
        <svg width="56" height="56" viewBox="0 0 56 56">
          <rect x="16" y="16" width="24" height="24" rx="4" fill={color} />
          <rect x="22" y="22" width="12" height="12" rx="2" fill="#FFFFFF" />
          <line x1="28" y1="8" x2="28" y2="16" stroke={color} strokeWidth="3.5" />
          <line x1="28" y1="40" x2="28" y2="48" stroke={color} strokeWidth="3.5" />
          <line x1="8" y1="28" x2="16" y2="28" stroke={color} strokeWidth="3.5" />
          <line x1="40" y1="28" x2="48" y2="28" stroke={color} strokeWidth="3.5" />
        </svg>
      );
  }
};

export const Shot4Topics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = cameraCreep(frame, 195, 1, 1.03);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgLight, fontFamily: FONT_FAMILY }}>
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 70,
          right: 70,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 50, fontWeight: 800, color: PALETTE.textPrimary }}>
          Semua Topik Sains Ada di Sini
        </div>
      </div>

      {/* 2x3 Grid of topics */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 72,
          right: 72,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
        }}
      >
        {TOPICS.map((t, idx) => {
          const s = spring({ frame: Math.max(0, frame - t.delay), fps, config: { damping: 14 } });
          return (
            <div
              key={t.name}
              style={{
                backgroundColor: PALETTE.cardBg,
                border: `3px solid ${PALETTE.sakuOutline}`,
                borderRadius: 20,
                padding: "22px 20px",
                display: "flex",
                alignItems: "center",
                gap: 18,
                opacity: s,
                transform: `scale(${interpolate(s, [0, 1], [0.88, 1])})`,
              }}
            >
              <TopicIcon index={idx} color={t.color} />
              <div style={{ fontSize: 30, fontWeight: 800, color: PALETTE.textPrimary }}>
                {t.name}
              </div>
            </div>
          );
        })}
      </div>

      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, pointerEvents: "none" }}
      >
        <SakuCharacter pose="welcome" expression="smile" scale={1.32} x={540} y={1420} />
      </svg>
    </AbsoluteFill>
  );
};
