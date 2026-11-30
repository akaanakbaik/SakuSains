import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_FAMILY, PALETTE, VIDEO_HEIGHT, VIDEO_WIDTH, cameraCreep } from "../timeline";
import { HeartAnatomy } from "../components/HeartAnatomy";

export const Shot5ConductionCycle: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = cameraCreep(frame, 285, 1, 1.045);

  const cycleFrames = 54;
  const p = (frame % cycleFrames) / cycleFrames;
  const activeStage = p < 0.3 ? 1 : p < 0.44 ? 2 : 3;

  const stages = [
    { id: 1, label: "1. Serambi Atas" },
    { id: 2, label: "2. Jeda AV Node" },
    { id: 3, label: "3. Bilik Memompa" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgOrgan, fontFamily: FONT_FAMILY }}>
      {/* 3-Step Live Conduction Indicator at top */}
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "center",
          gap: 14,
        }}
      >
        {stages.map((st) => {
          const isActive = st.id === activeStage;
          return (
            <div
              key={st.id}
              style={{
                padding: "12px 18px",
                borderRadius: 14,
                backgroundColor: isActive ? PALETTE.accentGold : "#1E293B",
                color: isActive ? "#0F172A" : "#94A3B8",
                border: `2px solid ${isActive ? PALETTE.accentElectric : "#334155"}`,
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              {st.label}
            </div>
          );
        })}
      </div>

      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
        style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "540px 840px" }}
      >
        <circle cx="540" cy="830" r="390" fill="#1F2E46" />

        <HeartAnatomy
          frame={frame}
          x={540}
          y={850}
          scale={1.48}
          cycleFrames={cycleFrames}
          showCutaway={true}
          showSANode={true}
          showConduction={true}
          showBloodArrows={true}
        />

        {/* Clean anatomical legend labels on sides */}
        <g>
          <rect x="70" y="340" width="235" height="54" rx="12" fill="rgba(15, 23, 42, 0.85)" stroke={PALETTE.accentElectric} strokeWidth="2.5" />
          <text x="187" y="375" textAnchor="middle" fill={PALETTE.accentElectric} fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
            Jalur Listrik
          </text>

          <rect x="775" y="340" width="235" height="54" rx="12" fill="rgba(15, 23, 42, 0.85)" stroke="#FCA5A5" strokeWidth="2.5" />
          <text x="892" y="375" textAnchor="middle" fill="#FCA5A5" fontSize="22" fontWeight="800" fontFamily={FONT_FAMILY}>
            Aliran Darah
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
