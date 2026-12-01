import React from "react";
import { useCurrentFrame } from "remotion";
import { SupportingCharacter } from "../components/SupportingCharacter";
import { PALETTE, smootherStep } from "../timeline";

export const Shot3BodyDiveOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 195 || frame > 248) return null;

  const progress = smootherStep(195, 245, frame);
  const overlayOpacity = 1 - smootherStep(210, 246, frame);
  const zoom = 1.24 + progress * 2.4;
  const portalRadius = 32 + progress * 680;

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        opacity: overlayOpacity,
        pointerEvents: "none",
      }}
    >
      <defs>
        <mask id="chestPortalMask">
          <rect width="1080" height="1920" fill="white" />
          <circle cx="540" cy="910" r={portalRadius} fill="black" />
        </mask>
      </defs>

      <g mask="url(#chestPortalMask)">
        <rect width="1080" height="1920" fill={PALETTE.roomWall} />
        <g
          transform={`translate(540, 910) scale(${zoom}) translate(-350, -940)`}
        >
          <SupportingCharacter
            mood="confused"
            x={350}
            y={940}
            scale={1.18}
            glassRaise={0.08}
          />
        </g>
      </g>

      <circle
        cx="540"
        cy="910"
        r={portalRadius}
        fill="none"
        stroke={PALETTE.brandAccent}
        strokeWidth="4"
        opacity={1 - progress}
      />
    </svg>
  );
};
