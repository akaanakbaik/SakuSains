import React from "react";
import { useCurrentFrame } from "remotion";
import { PALETTE, clamp, isBlinking } from "../timeline";

interface FriendCharacterProps {
  x?: number;
  y?: number;
  scale?: number;
  yawnAmount?: number; // 0..1
}

export const FriendCharacter: React.FC<FriendCharacterProps> = ({
  x = 300,
  y = 920,
  scale = 1,
  yawnAmount = 0,
}) => {
  const frame = useCurrentFrame();
  const blink = isBlinking(frame, 31);
  const yawn = clamp(yawnAmount, 0, 1);

  const breathY = Math.sin(frame * 0.09 + 1.1) * 2.2 - yawn * 5.0;
  const headTilt = Math.sin(frame * 0.05) * 1.8 - yawn * 6.5;
  const jawDrop = yawn * 12;

  const skin = "#CFA07A";
  const skinShadow = "#B0805C";
  const hair = "#3B2F2A";
  const hoodie = "#4B6B58";
  const hoodieDark = "#385243";
  const outline = PALETTE.sakuOutline;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}, ${scale})`}>
      <ellipse cx="0" cy="282" rx="82" ry="15" fill="rgba(29, 36, 48, 0.14)" />

      <g>
        <path
          d="M -42 92 L -44 252 L -12 252 L -8 112 Z"
          fill="#374151"
          stroke={outline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M 8 112 L 12 252 L 44 252 L 42 92 Z"
          fill="#374151"
          stroke={outline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M -48 250 L -10 250 L -8 272 Q -30 276 -54 270 Q -56 256 -48 250 Z"
          fill="#E5E7EB"
          stroke={outline}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M 10 250 L 48 250 Q 56 256 54 270 Q 30 276 8 272 Z"
          fill="#E5E7EB"
          stroke={outline}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      <g transform={`translate(0, ${breathY})`}>
        <g transform={`translate(-54, -38) rotate(${16 + yawn * 14})`}>
          <rect x="-13" y="-8" width="26" height="94" rx="13" fill={hoodie} stroke={outline} strokeWidth="3.2" />
          <ellipse cx="0" cy="94" rx="11" ry="12" fill={skin} stroke={outline} strokeWidth="3" />
        </g>

        <g transform={`translate(54, -38) rotate(${-14 - yawn * 24})`}>
          <rect x="-13" y="-8" width="26" height="94" rx="13" fill={hoodie} stroke={outline} strokeWidth="3.2" />
          <ellipse cx="0" cy="94" rx="11" ry="12" fill={skin} stroke={outline} strokeWidth="3" />
        </g>

        <path
          d="M -56 -56 Q 0 -68 56 -56 L 62 112 Q 0 118 -62 112 Z"
          fill={hoodie}
          stroke={outline}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M -26 -56 Q 0 -36 26 -56"
          fill={hoodieDark}
          stroke={outline}
          strokeWidth="2.8"
        />
        <line x1="-10" y1="-44" x2="-10" y2="-8" stroke="#E5E7EB" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="10" y1="-44" x2="10" y2="-8" stroke="#E5E7EB" strokeWidth="2.6" strokeLinecap="round" />

        <path
          d="M -14 -90 L -14 -56 Q 0 -50 14 -56 L 14 -90 Z"
          fill={skin}
          stroke={outline}
          strokeWidth="3"
        />
        <path d="M -12 -84 Q 0 -75 12 -84 L 12 -76 Q 0 -67 -12 -76 Z" fill={skinShadow} />

        <g transform={`translate(0, ${-142 - yawn * 4}) rotate(${headTilt})`}>
          <ellipse cx="-52" cy="6" rx="9.5" ry="14" fill={skin} stroke={outline} strokeWidth="3" />
          <ellipse cx="52" cy="6" rx="9.5" ry="14" fill={skin} stroke={outline} strokeWidth="3" />

          <path
            d={`M -50 -16 C -52 -54, 52 -54, 50 -16 C 50 ${24 + jawDrop * 0.45}, 32 ${56 + jawDrop}, 0 ${58 + jawDrop} C -32 ${56 + jawDrop}, -50 ${24 + jawDrop * 0.45}, -50 -16 Z`}
            fill={skin}
            stroke={outline}
            strokeWidth="3.2"
          />

          {yawn > 0.35 ? (
            <g>
              <path d="M -32 0 Q -20 -7 -9 0" fill="none" stroke={outline} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 9 0 Q 20 -7 32 0" fill="none" stroke={outline} strokeWidth="3.2" strokeLinecap="round" />
            </g>
          ) : !blink ? (
            <g>
              <ellipse cx="-20" cy="-1" rx="9" ry="7" fill="#FFFFFF" stroke={outline} strokeWidth="2.4" />
              <circle cx="-18" cy="-1" r="4.8" fill="#3A281E" />
              <circle cx="-19.5" cy="-2.8" r="1.6" fill="#FFFFFF" />
              <ellipse cx="20" cy="-1" rx="9" ry="7" fill="#FFFFFF" stroke={outline} strokeWidth="2.4" />
              <circle cx="22" cy="-1" r="4.8" fill="#3A281E" />
              <circle cx="20.5" cy="-2.8" r="1.6" fill="#FFFFFF" />
            </g>
          ) : (
            <g>
              <path d="M -30 -1 Q -20 3 -10 -1" fill="none" stroke={outline} strokeWidth="3" strokeLinecap="round" />
              <path d="M 10 -1 Q 20 3 30 -1" fill="none" stroke={outline} strokeWidth="3" strokeLinecap="round" />
            </g>
          )}

          <path d={`M -34 ${-16 - yawn * 3} Q -20 ${-19 - yawn * 3} -9 ${-16 - yawn * 3}`} fill="none" stroke={hair} strokeWidth="3.6" strokeLinecap="round" />
          <path d={`M 9 ${-16 - yawn * 3} Q 20 ${-19 - yawn * 3} 34 ${-16 - yawn * 3}`} fill="none" stroke={hair} strokeWidth="3.6" strokeLinecap="round" />

          <path d="M 0 4 Q 4 13 -1 17" fill="none" stroke={outline} strokeWidth="2.5" strokeLinecap="round" />

          {yawn > 0.08 ? (
            <g>
              <ellipse
                cx="0"
                cy={32 + yawn * 7.5}
                rx={6.5 + yawn * 11}
                ry={3.8 + yawn * 15}
                fill="#6B2B2B"
                stroke={outline}
                strokeWidth="2.8"
              />
              <ellipse
                cx="0"
                cy={39 + yawn * 11}
                rx={4.5 + yawn * 7}
                ry={2 + yawn * 5.2}
                fill="#C46B66"
              />
            </g>
          ) : (
            <path d="M -12 31 Q 0 38 12 31" fill="none" stroke="#9A5B52" strokeWidth="3" strokeLinecap="round" />
          )}

          <path
            d="M -52 -12 C -56 -54, -24 -74, 4 -72 C 36 -70, 56 -48, 52 -12 C 44 -26, 26 -34, 4 -34 C -18 -34, -38 -28, -52 -12 Z"
            fill={hair}
            stroke={outline}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
};
