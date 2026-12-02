import React from "react";
import { useCurrentFrame } from "remotion";
import {
  FONT_FAMILY,
  PALETTE,
  SHOTS,
  lerp,
  smootherStep,
} from "../timeline";

function panelEntrance(
  frame: number,
  start: number,
  end: number
): { opacity: number; y: number; scale: number } {
  const enter = smootherStep(start, start + 18, frame);
  const exit = 1 - smootherStep(end - 12, end, frame);
  const vis = Math.min(enter, exit);
  return {
    opacity: vis,
    y: lerp(18, 0, enter) + lerp(0, -10, 1 - exit),
    scale: lerp(0.95, 1, enter),
  };
}

export const ScientificHUD: React.FC = () => {
  const frame = useCurrentFrame();

  const bedroomClockAnim = panelEntrance(frame, 6, 160);
  const sleepWaveAnim = panelEntrance(frame, 182, 460);
  const hotZoneLabelAnim = panelEntrance(frame, 308, 460);
  const remBadgeAnim = panelEntrance(frame, 474, 780);
  const eyeInsetAnim = panelEntrance(frame, 558, 780);
  const atoniaInsetAnim = panelEntrance(frame, 642, 780);
  const neuronBadgeAnim = panelEntrance(frame, 792, 902);
  const activeZonesAnim = panelEntrance(frame, 898, 1028);
  const logicZoneAnim = panelEntrance(frame, 926, 1028);
  const dreamBadgeAnim = panelEntrance(frame, 1046, 1246);

  const isRemWave = smootherStep(246, 294, frame);

  const eegPoints = Array.from({ length: 56 }, (_, i) => {
    const x = i * 11;
    const t = i * 0.36 - frame * 0.22;
    const slowY = Math.sin(t * 0.75) * 16 + Math.cos(t * 0.4) * 6;
    const fastY =
      Math.sin(t * 2.8) * 9 +
      Math.cos(t * 4.3) * 6 +
      Math.sin(t * 6.1) * 4;
    const y = 28 + lerp(slowY, fastY, isRemWave);
    return `${x},${y.toFixed(1)}`;
  }).join(" ");

  const eyeSaccadeX =
    Math.sin(frame * 0.34) * 14 +
    Math.sin(frame * 0.78) * 6;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        fontFamily: FONT_FAMILY,
      }}
    >
      {frame < SHOTS.sleepCycleBrain.start && bedroomClockAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 96,
            left: 84,
            opacity: bedroomClockAnim.opacity,
            transform: `translateY(${bedroomClockAnim.y}px) scale(${bedroomClockAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `1.5px solid ${PALETTE.hudBorder}`,
            borderRadius: 14,
            padding: "12px 20px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: PALETTE.moonBeam,
            }}
          />
          <div style={{ color: "#E2E8F0", fontSize: 22, fontWeight: 700 }}>
            02:14 Dini Hari · Tubuh Terlelap
          </div>
        </div>
      )}

      {sleepWaveAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 96,
            left: 84,
            right: 84,
            opacity: sleepWaveAnim.opacity,
            transform: `translateY(${sleepWaveAnim.y}px) scale(${sleepWaveAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `1.5px solid ${PALETTE.hudBorder}`,
            borderRadius: 18,
            padding: "16px 24px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <span style={{ color: "#94A3B8", fontSize: 20, fontWeight: 700 }}>
              SIKLUS TIDUR (~90 MENIT)
            </span>
            <div style={{ display: "flex", gap: 10 }}>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 8,
                  fontSize: 19,
                  fontWeight: 800,
                  backgroundColor:
                    isRemWave < 0.5 ? "rgba(96, 165, 250, 0.28)" : "rgba(148, 163, 184, 0.14)",
                  color: isRemWave < 0.5 ? "#93C5FD" : "#94A3B8",
                }}
              >
                Non-REM
              </span>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 8,
                  fontSize: 19,
                  fontWeight: 800,
                  backgroundColor:
                    isRemWave >= 0.5 ? "rgba(246, 196, 83, 0.28)" : "rgba(148, 163, 184, 0.14)",
                  color: isRemWave >= 0.5 ? PALETTE.activeGold : "#94A3B8",
                }}
              >
                REM
              </span>
            </div>
          </div>
          <svg width="100%" height="56" viewBox="0 0 610 56">
            <polyline
              fill="none"
              stroke={isRemWave >= 0.5 ? PALETTE.activeGold : "#60A5FA"}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={eegPoints}
            />
          </svg>
        </div>
      )}

      {hotZoneLabelAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 980,
            right: 84,
            opacity: hotZoneLabelAnim.opacity,
            transform: `translateY(${hotZoneLabelAnim.y}px) scale(${hotZoneLabelAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `2px solid ${PALETTE.activeGold}`,
            borderRadius: 16,
            padding: "14px 22px",
            maxWidth: 470,
          }}
        >
          <div style={{ color: PALETTE.activeGold, fontSize: 22, fontWeight: 800 }}>
            JARINGAN SENSORIK BELAKANG
          </div>
          <div style={{ color: "#F1F5F9", fontSize: 19, fontWeight: 600, marginTop: 4 }}>
            Aktif saat mimpi di fase Non-REM maupun REM
          </div>
        </div>
      )}

      {remBadgeAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 92,
            left: 84,
            opacity: remBadgeAnim.opacity,
            transform: `translateY(${remBadgeAnim.y}px) scale(${remBadgeAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `2px solid ${PALETTE.activeGold}`,
            borderRadius: 14,
            padding: "10px 20px",
          }}
        >
          <span style={{ color: PALETTE.activeGold, fontSize: 22, fontWeight: 800 }}>
            FASE REM · Rapid Eye Movement
          </span>
        </div>
      )}

      {eyeInsetAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 172,
            left: 84,
            width: 430,
            opacity: eyeInsetAnim.opacity,
            transform: `translateY(${eyeInsetAnim.y}px) scale(${eyeInsetAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `1.5px solid ${PALETTE.hudBorder}`,
            borderRadius: 18,
            padding: "16px 20px",
          }}
        >
          <div style={{ color: "#F8FAFC", fontSize: 21, fontWeight: 800, marginBottom: 8 }}>
            1. Gerak Mata Cepat
          </div>
          <svg width="390" height="96" viewBox="0 0 390 96">
            <rect x="8" y="8" width="374" height="80" rx="14" fill="#13223F" />
            <ellipse
              cx={195 + eyeSaccadeX}
              cy="48"
              rx="34"
              ry="26"
              fill="#E2E8F0"
              opacity="0.32"
            />
            <circle
              cx={195 + eyeSaccadeX}
              cy="48"
              r="13"
              fill={PALETTE.activeGold}
              opacity="0.78"
            />
            <path
              d="M 115 48 Q 195 16 275 48 Q 195 66 115 48 Z"
              fill="#D8A47F"
              opacity="0.72"
              stroke="#303238"
              strokeWidth="2.5"
            />
            <path
              d="M 118 49 Q 195 65 272 49"
              fill="none"
              stroke="#231F20"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 74 48 L 98 48 M 82 41 L 74 48 L 82 55"
              fill="none"
              stroke={PALETTE.activeGold}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M 292 48 L 316 48 M 308 41 L 316 48 L 308 55"
              fill="none"
              stroke={PALETTE.activeGold}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
          <div style={{ color: "#CBD5E1", fontSize: 18, fontWeight: 600, marginTop: 6 }}>
            Bola mata bergerak di balik kelopak tertutup
          </div>
        </div>
      )}

      {atoniaInsetAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 172,
            right: 84,
            width: 454,
            opacity: atoniaInsetAnim.opacity,
            transform: `translateY(${atoniaInsetAnim.y}px) scale(${atoniaInsetAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `1.5px solid ${PALETTE.calmTeal}`,
            borderRadius: 18,
            padding: "16px 20px",
          }}
        >
          <div style={{ color: PALETTE.calmTeal, fontSize: 21, fontWeight: 800, marginBottom: 8 }}>
            2. Atonia Otot (Batang Otak)
          </div>
          <svg width="414" height="96" viewBox="0 0 414 96">
            <rect x="8" y="8" width="398" height="80" rx="14" fill="#13223F" />
            <rect x="34" y="64" width="346" height="12" rx="6" fill="#334155" />
            <circle cx="82" cy="48" r="16" fill="#D8A47F" />
            <circle cx="88" cy="48" r="6" fill={PALETTE.activeGold} />
            <rect x="102" y="40" width="128" height="22" rx="10" fill="#355C7D" />
            <rect x="230" y="43" width="112" height="17" rx="8" fill="#253A63" />
            <line
              x1="94"
              y1="50"
              x2="265"
              y2="50"
              stroke={PALETTE.calmTeal}
              strokeWidth="4"
              strokeDasharray="8 5"
            />
            <circle cx="368" cy="42" r="16" fill="rgba(78, 205, 196, 0.2)" stroke={PALETTE.calmTeal} strokeWidth="2.5" />
            <rect x="361" y="41" width="14" height="11" rx="2.5" fill={PALETTE.calmTeal} />
            <path
              d="M 364 41 V 36 A 4 4 0 0 1 372 36 V 41"
              fill="none"
              stroke={PALETTE.calmTeal}
              strokeWidth="2.4"
            />
          </svg>
          <div style={{ color: "#CBD5E1", fontSize: 18, fontWeight: 600, marginTop: 6 }}>
            Otot tubuh dikunci sementara agar aman di kasur
          </div>
        </div>
      )}

      {neuronBadgeAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 96,
            left: 84,
            opacity: neuronBadgeAnim.opacity,
            transform: `translateY(${neuronBadgeAnim.y}px) scale(${neuronBadgeAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `1.5px solid ${PALETTE.activeGold}`,
            borderRadius: 14,
            padding: "12px 22px",
          }}
        >
          <div style={{ color: PALETTE.activeGold, fontSize: 22, fontWeight: 800 }}>
            KOMUNIKASI NEURON & SINAPSIS
          </div>
          <div style={{ color: "#E2E8F0", fontSize: 18, fontWeight: 600 }}>
            Sinyal listrik & kimia aktif merangkai persepsi internal
          </div>
        </div>
      )}

      {activeZonesAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 108,
            right: 84,
            width: 440,
            opacity: activeZonesAnim.opacity,
            transform: `translateY(${activeZonesAnim.y}px) scale(${activeZonesAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `2px solid ${PALETTE.activeGold}`,
            borderRadius: 16,
            padding: "14px 20px",
          }}
        >
          <div style={{ color: PALETTE.activeGold, fontSize: 22, fontWeight: 800 }}>
            MENYALA KUAT
          </div>
          <div style={{ color: "#F8FAFC", fontSize: 19, fontWeight: 600, marginTop: 4 }}>
            Korteks Visual · Amigdala (Emosi) · Hipokampus (Memori)
          </div>
        </div>
      )}

      {logicZoneAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 236,
            left: 84,
            width: 420,
            opacity: logicZoneAnim.opacity,
            transform: `translateY(${logicZoneAnim.y}px) scale(${logicZoneAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `2px solid ${PALETTE.calmTeal}`,
            borderRadius: 16,
            padding: "14px 20px",
          }}
        >
          <div style={{ color: PALETTE.calmTeal, fontSize: 22, fontWeight: 800 }}>
            MELAMBAT (ISTIRAHAT)
          </div>
          <div style={{ color: "#E2E8F0", fontSize: 19, fontWeight: 600, marginTop: 4 }}>
            Korteks Prefrontal Depan · Pengatur Logika
          </div>
        </div>
      )}

      {dreamBadgeAnim.opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 96,
            left: 84,
            opacity: dreamBadgeAnim.opacity,
            transform: `translateY(${dreamBadgeAnim.y}px) scale(${dreamBadgeAnim.scale})`,
            backgroundColor: PALETTE.hudBg,
            border: `1.5px solid ${PALETTE.dreamGold}`,
            borderRadius: 14,
            padding: "12px 22px",
          }}
        >
          <div style={{ color: PALETTE.dreamGold, fontSize: 22, fontWeight: 800 }}>
            SIMULASI DUNIA MIMPI
          </div>
          <div style={{ color: "#F1F5F9", fontSize: 18, fontWeight: 600 }}>
            Potongan ingatan harian + emosi tanpa filter logika ketat
          </div>
        </div>
      )}
    </div>
  );
};
