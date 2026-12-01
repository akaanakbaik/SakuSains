import React from "react";
import { useCurrentFrame } from "remotion";
import { SakuCharacter } from "../components/SakuCharacter";
import { SupportingCharacter } from "../components/SupportingCharacter";
import { FONT_FAMILY, PALETTE, smootherStep } from "../timeline";

export const Shot8Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const localFrame = frame - 1640;

  const reveal = smootherStep(0, 34, localFrame);
  const pullOutScale = 1.45 - reveal * 0.45 + smootherStep(34, 220, localFrame) * 0.03;
  const brandOpacity = smootherStep(118, 144, localFrame);
  const brandSlide = (1 - brandOpacity) * 18;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: reveal,
      }}
    >
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <rect width="1080" height="1920" fill={PALETTE.roomWall} />

        <g
          transform={`translate(540, 900) scale(${pullOutScale}) translate(-540, -900)`}
        >
          <rect
            x="100"
            y="230"
            width="330"
            height="420"
            rx="12"
            fill={PALETTE.windowSky}
            stroke="#C9C0B1"
            strokeWidth="10"
          />
          <line x1="265" y1="230" x2="265" y2="650" stroke="#C9C0B1" strokeWidth="8" />
          <line x1="100" y1="440" x2="430" y2="440" stroke="#C9C0B1" strokeWidth="8" />

          <rect x="0" y="1140" width="1080" height="780" fill={PALETTE.roomWallShade} />

          <SupportingCharacter
            mood="relieved"
            x={345}
            y={940}
            scale={1.16}
            glassRaise={0.14}
          />

          <SakuCharacter
            pose={localFrame > 80 ? "wave" : "explain"}
            expression="smile"
            x={735}
            y={920}
            scale={1.14}
            flipX
          />

          <rect
            x="0"
            y="1175"
            width="1080"
            height="36"
            fill={PALETTE.tableWood}
            stroke={PALETTE.sakuOutline}
            strokeWidth="3.2"
          />
          <rect x="0" y="1211" width="1080" height="710" fill={PALETTE.tableWoodDark} />
        </g>

        {brandOpacity > 0.01 && (
          <g
            transform={`translate(540, ${260 + brandSlide})`}
            opacity={brandOpacity}
          >
            <rect
              x="-290"
              y="-66"
              width="580"
              height="132"
              rx="22"
              fill="#0F1A2B"
              stroke={PALETTE.brandAccent}
              strokeWidth="3.5"
            />
            <text
              x="0"
              y="-6"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={FONT_FAMILY}
              fontSize="48"
              fontWeight="900"
              letterSpacing="1"
            >
              SakuSains
            </text>
            <text
              x="0"
              y="38"
              textAnchor="middle"
              fill={PALETTE.subtitleHighlight}
              fontFamily={FONT_FAMILY}
              fontSize="24"
              fontWeight="700"
            >
              Kenali Dunia, Pahami Sains!
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
