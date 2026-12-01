import React, { useMemo } from "react";
import * as THREE from "three";
import { AnatomicalMaterialSet } from "./AnatomicalMaterials";
import {
  HICCUP_BEATS,
  PALETTE,
  clamp01,
  computeGlottisClosure,
} from "../timeline";

interface LarynxGlottisModelProps {
  frame: number;
  materials: AnatomicalMaterialSet;
  detailLevel: "macro" | "overview";
}

export const LarynxGlottisModel: React.FC<LarynxGlottisModelProps> = ({
  frame,
  materials,
  detailLevel,
}) => {
  const closure = computeGlottisClosure(frame);
  const foldAngle = 0.24 * (1 - closure);
  const foldGapX = 0.095 * (1 - closure);
  const scaleFactor = detailLevel === "macro" ? 1.55 : 0.72;

  const acousticPulse = useMemo(() => {
    const checkWave = (beat: number): number => {
      const dt = frame - beat;
      if (dt < 0 || dt > 24) return -1;
      return clamp01(dt / 24);
    };
    return Math.max(
      checkWave(HICCUP_BEATS.glottisSnapOne),
      checkWave(HICCUP_BEATS.glottisSnapTwo),
      checkWave(HICCUP_BEATS.systemCycleGlottis)
    );
  }, [frame]);

  const macroAirParticles = useMemo(() => {
    if (detailLevel !== "macro") return [];
    const list: { id: number; x: number; y: number; z: number }[] = [];
    for (let i = 0; i < 10; i++) {
      const cycle = ((frame * 0.085 + i / 10) % 1 + 1) % 1;
      const blockedCycle = closure > 0.65 ? Math.min(cycle, 0.32) : cycle;
      const y = 0.48 - blockedCycle * 0.96;
      const spread = (1 - closure * 0.85) * 0.075;
      const x = Math.sin(i * 1.9 + frame * 0.14) * spread;
      const z = Math.cos(i * 2.2) * 0.055;
      list.push({ id: i, x, y, z });
    }
    return list;
  }, [detailLevel, frame, closure]);

  return (
    <group position={[0, 1.95, 0.02]} scale={[scaleFactor, scaleFactor, scaleFactor]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.larynxCartilage}>
        <torusGeometry args={[0.31, 0.068, 14, 32]} />
      </mesh>

      <mesh
        position={[0, -0.14, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        material={materials.larynxCartilage}
      >
        <torusGeometry args={[0.26, 0.052, 12, 28]} />
      </mesh>

      <mesh position={[0, 0.02, 0]} material={materials.larynxMucosa}>
        <cylinderGeometry args={[0.26, 0.24, 0.22, 24, 1, true]} />
      </mesh>

      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.16, 20]} />
        <meshStandardMaterial color="#1D1218" roughness={0.95} />
      </mesh>

      <group position={[0, 0.06, 0.16]}>
        <group
          position={[0, 0, 0]}
          rotation={[0, -0.34 * (1 - closure), 0]}
        >
          <mesh
            position={[-0.048 - foldGapX * 0.28, 0, -0.16]}
            material={materials.vocalFold}
          >
            <boxGeometry args={[0.095, 0.06, 0.36]} />
          </mesh>
        </group>

        <group
          position={[0, 0, 0]}
          rotation={[0, 0.34 * (1 - closure), 0]}
        >
          <mesh
            position={[0.048 + foldGapX * 0.28, 0, -0.16]}
            material={materials.vocalFold}
          >
            <boxGeometry args={[0.095, 0.06, 0.36]} />
          </mesh>
        </group>
      </group>

      <mesh
        position={[-0.12, 0.03, -0.16]}
        material={materials.larynxCartilage}
      >
        <sphereGeometry args={[0.055, 10, 10]} />
      </mesh>
      <mesh
        position={[0.12, 0.03, -0.16]}
        material={materials.larynxCartilage}
      >
        <sphereGeometry args={[0.055, 10, 10]} />
      </mesh>

      {macroAirParticles.map((p) => (
        <mesh
          key={`macro-air-${p.id}`}
          position={[p.x, p.y, p.z]}
          material={materials.airflowParticle}
        >
          <sphereGeometry args={[0.032, 10, 10]} />
        </mesh>
      ))}

      {acousticPulse >= 0 && (
        <group position={[0, 0.11, 0]}>
          {[0, 0.16].map((delay, idx) => {
            const p = clamp01((acousticPulse - delay) / (1 - delay));
            if (p <= 0) return null;
            const radius = 0.14 + p * 0.44;
            const opacity = (1 - p) * 0.9;
            return (
              <mesh
                key={`acoustic-${idx}`}
                position={[0, p * 0.12, 0]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <ringGeometry args={[radius, radius + 0.038, 32]} />
                <meshBasicMaterial
                  color={PALETTE.acousticWave}
                  transparent
                  opacity={opacity}
                  side={THREE.DoubleSide}
                />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
};
