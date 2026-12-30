import React from "react";
import { PlatformIcon } from "./PlatformIcons";
import {
  SAKUSAINS_DEFAULT_SLOGAN,
  SAKUSAINS_SOCIAL_ACCOUNTS,
  type SocialAccountEntry,
} from "./socialAccounts";

export interface SakuSainsSocialOutroProps {
  localFrame: number;
  fps: number;
  slogan?: string;
  brandTitle?: string;
  subtitleNote?: string;
  accounts?: readonly SocialAccountEntry[];
  accentColor?: string;
  cardBg?: string;
  cardBorder?: string;
  inkPrimary?: string;
  inkSecondary?: string;
  cardLeft?: number;
  cardTop?: number;
  cardWidth?: number;
  durationSec?: number;
  children?: React.ReactNode;
}

const easeOutQuart = (t: number): number => {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 4);
};

export const SakuSainsSocialOutro: React.FC<SakuSainsSocialOutroProps> = ({
  localFrame,
  fps,
  slogan = SAKUSAINS_DEFAULT_SLOGAN,
  brandTitle = "SakuSains",
  subtitleNote = "Ikuti untuk eksperimen & penjelasan sains lainnya",
  accounts = SAKUSAINS_SOCIAL_ACCOUNTS,
  accentColor = "#E8A838",
  cardBg = "#171F2A",
  cardBorder = "rgba(244, 244, 242, 0.16)",
  inkPrimary = "#F4F4F2",
  inkSecondary = "#B8C4D4",
  cardLeft = 456,
  cardTop = 438,
  cardWidth = 548,
  durationSec = 9,
  children,
}) => {
  const tSec = Math.max(0, localFrame / fps);
  const compact = durationSec < 7;
  // Subtle continuous camera push keeps the final hold alive without noisy bounce.
  const livingScale = 1 + Math.min(0.024, tSec * (compact ? 0.0042 : 0.0026));
  const livingShiftY = -Math.min(10, tSec * (compact ? 1.8 : 1.1));

  const headerIn = easeOutQuart(tSec / (compact ? 0.38 : 0.45));
  const cardIn = easeOutQuart((tSec - (compact ? 0.34 : 0.55)) / (compact ? 0.44 : 0.52));

  // Non-uniform stagger delays per Emil Kowalski choreograph rules.
  const rowDelays = compact
    ? [0.62, 0.74, 0.85, 0.95, 1.04, 1.12, 1.20]
    : [0.95, 1.12, 1.26, 1.38, 1.49, 1.59, 1.68];

  const hlStart = compact ? 1.45 : 2.2;
  const hlStep = compact ? 0.48 : 0.6;
  const hlEnd = hlStart + hlStep * accounts.length;
  const activeHighlightIdx =
    tSec >= hlStart && tSec < hlEnd ? Math.floor((tSec - hlStart) / hlStep) % accounts.length : -1;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        transform: `scale(${livingScale}) translateY(${livingShiftY}px)`,
        transformOrigin: "50% 44%",
        fontFamily: "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 158,
          left: 72,
          right: 72,
          opacity: headerIn,
          transform: `translateY(${(1 - headerIn) * 18}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 10,
            backgroundColor: accentColor,
            color: "#151A22",
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: "0.02em",
            marginBottom: 14,
          }}
        >
          {brandTitle}
        </div>
        <div
          style={{
            color: "#1E242D",
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1.16,
            letterSpacing: "-0.025em",
            maxWidth: 880,
          }}
        >
          {slogan}
        </div>
      </div>

      {children}

      <div
        style={{
          position: "absolute",
          left: cardLeft,
          top: cardTop,
          width: cardWidth,
          borderRadius: 24,
          backgroundColor: cardBg,
          border: `2px solid ${cardBorder}`,
          padding: "28px 28px 24px 28px",
          boxSizing: "border-box",
          boxShadow: "0 20px 44px rgba(15, 20, 27, 0.22)",
          opacity: cardIn,
          transform: `translateX(${(1 - cardIn) * 36}px) scale(${0.95 + cardIn * 0.05})`,
          transformOrigin: "0% 40%",
        }}
      >
        <div
          style={{
            color: accentColor,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          Kanal Resmi
        </div>
        <div
          style={{
            color: inkPrimary,
            fontSize: 24,
            fontWeight: 600,
            lineHeight: 1.28,
            marginBottom: 18,
            paddingBottom: 14,
            borderBottom: `1px solid ${cardBorder}`,
          }}
        >
          {subtitleNote}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {accounts.map((acc, idx) => {
            const delay = rowDelays[idx] ?? 0.95 + idx * 0.09;
            const p = easeOutQuart((tSec - delay) / 0.36);
            const isHighlighted = idx === activeHighlightIdx;

            return (
              <div
                key={acc.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "11px 14px",
                  borderRadius: 14,
                  backgroundColor: isHighlighted
                    ? "rgba(232, 168, 56, 0.14)"
                    : "rgba(244, 244, 242, 0.05)",
                  border: isHighlighted
                    ? `1.5px solid ${accentColor}`
                    : "1.5px solid transparent",
                  opacity: p,
                  transform: `translateY(${(1 - p) * 12}px)`,
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 11,
                    backgroundColor: isHighlighted
                      ? accentColor
                      : "rgba(244, 244, 242, 0.10)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <PlatformIcon
                    id={acc.id}
                    color={isHighlighted ? "#151A22" : inkPrimary}
                    size={24}
                  />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                      color: isHighlighted ? accentColor : inkSecondary,
                      lineHeight: 1.15,
                    }}
                  >
                    {acc.label}
                  </div>
                  <div
                    style={{
                      fontSize: 27,
                      fontWeight: 700,
                      color: inkPrimary,
                      lineHeight: 1.2,
                      letterSpacing: "-0.01em",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {acc.handle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
