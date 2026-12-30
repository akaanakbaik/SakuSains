import React from "react";
import type { SocialPlatformId } from "./socialAccounts";

interface PlatformIconProps {
  id: SocialPlatformId;
  color: string;
  size?: number;
}

export const PlatformIcon: React.FC<PlatformIconProps> = ({ id, color, size = 28 }) => {
  const s = {
    width: size,
    height: size,
    display: "block",
    flexShrink: 0,
  };

  switch (id) {
    case "website":
      return (
        <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <line x1="3.4" y1="9" x2="20.6" y2="9" />
          <line x1="3.4" y1="15" x2="20.6" y2="15" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4.5" />
          <path d="M15.2 8.2h-1.6c-1.1 0-1.9.8-1.9 1.9V21" />
          <line x1="9.6" y1="13" x2="14.8" y2="13" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 4v10.2a3.6 3.6 0 1 1-2.6-3.46" />
          <path d="M14 4c.4 2.4 2.2 4.1 4.6 4.3" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill={color} stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <polygon points="10.2,9.1 15.6,12 10.2,14.9" fill={color} stroke="none" />
        </svg>
      );
    case "threads":
      return (
        <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16.5 11.4c-.2-3.4-2.1-5.4-4.8-5.4-2.7 0-4.9 2.2-4.9 6s2.1 6 5.2 6c2.1 0 3.7-.9 4.5-2.3" />
          <path d="M14.7 12.1c-.4 1.8-1.5 2.7-2.9 2.7-1.4 0-2.3-.9-2.3-2.1 0-1.3 1-2.1 2.7-2.1 1.4 0 2.6.5 3.6 1.5 1.1 1.1 1.3 2.7.5 4.2" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" style={s} fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="4.5" y1="4.5" x2="19.5" y2="19.5" />
          <line x1="19.5" y1="4.5" x2="4.5" y2="19.5" />
        </svg>
      );
  }
};
