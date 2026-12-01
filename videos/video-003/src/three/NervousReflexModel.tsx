import React, { useMemo } from "react";
import * as THREE from "three";
import { AnatomicalMaterialSet } from "./AnatomicalMaterials";
import { PALETTE, clamp01, smootherStep } from "../timeline";

interface NervousReflexModelProps {
  frame: number;
  materials: AnatomicalMaterialSet;
  visibility: number;
}

export const NervousReflexModel: React.FC<NervousReflexModelProps> = ({
  frame,
  materials,
  visibility,
}) => {
  const vagusCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.48, -1.42, 0.24),
        new THREE.Vector3(0.32, -0.95, 0.18),
        new THREE.Vector3(0.24, -0.15, 0.08),
        new THREE.Vector3(0.22, 0.85, -0.05),
        new THREE.Vector3(0.18, 1.78, -0.14),
        new THREE.Vector3(0.12, 2.52, -0.22),
      ]),
    []
  );

  const phrenicRightCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.14, 2.42, -0.24),
        new THREE.Vector3(-0.34, 1.65, -0.1),
        new THREE.Vector3(-0.46, 0.72, 0.08),
        new THREE.Vector3(-0.56, -0.22, 0.14),
        new THREE.Vector3(-0.52, -0.64, 0.06),
      ]),
    []
  );

  const phrenicLeftCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.14, 2.42, -0.24),
        new THREE.Vector3(0.38, 1.65, -0.08),
        new THREE.Vector3(0.52, 0.72, 0.1),
        new THREE.Vector3(0.58, -0.24, 0.16),
        new THREE.Vector3(0.5, -0.68, 0.06),
      ]),
    []
  );

  const recurrentLaryngealCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.22, 0.85, -0.05),
        new THREE.Vector3(0.34, 0.56, 0.06),
        new THREE.Vector3(0.24, 1.18, 0.12),
        new THREE.Vector3(0.12, 1.92, 0.06),
      ]),
    []
  );

  const vagusGeo = useMemo(
    () => new THREE.TubeGeometry(vagusCurve, 44, 0.032, 8, false),
    [vagusCurve]
  );
  const phrenicRightGeo = useMemo(
    () => new THREE.TubeGeometry(phrenicRightCurve, 40, 0.028, 8, false),
    [phrenicRightCurve]
  );
  const phrenicLeftGeo = useMemo(
    () => new THREE.TubeGeometry(phrenicLeftCurve, 40, 0.028, 8, false),
    [phrenicLeftCurve]
  );
  const laryngealGeo = useMemo(
    () => new THREE.TubeGeometry(recurrentLaryngealCurve, 28, 0.02, 8, false),
    [recurrentLaryngealCurve]
  );

  const brainstemNodes = useMemo(
    () => [
      { id: "n1", pos: [0.0, 2.66, -0.24] as [number, number, number], r: 0.085 },
      { id: "n2", pos: [-0.14, 2.54, -0.18] as [number, number, number], r: 0.072 },
      { id: "n3", pos: [0.15, 2.52, -0.19] as [number, number, number], r: 0.075 },
      { id: "n4", pos: [-0.07, 2.4, -0.26] as [number, number, number], r: 0.068 },
      { id: "n5", pos: [0.08, 2.38, -0.25] as [number, number, number], r: 0.068 },
      { id: "n6", pos: [0.0, 2.26, -0.22] as [number, number, number], r: 0.064 },
    ],
    []
  );

  const afferentProgress =
    frame >= 925 && frame <= 1055
      ? smootherStep(925, 1035, frame)
      : frame >= 1455 && frame <= 1525
        ? smootherStep(1455, 1505, frame)
        : -1;

  const efferentProgress =
    frame >= 1030 && frame <= 1145
      ? smootherStep(1030, 1115, frame)
      : frame >= 1500 && frame <= 1575
        ? smootherStep(1500, 1550, frame)
        : -1;

  const brainstemActivity =
    frame >= 1005 && frame <= 1075
      ? 0.5 + Math.sin((frame - 1005) * 0.35) * 0.5
      : frame >= 1490 && frame <= 1530
        ? 0.65 + Math.sin((frame - 1490) * 0.4) * 0.35
        : 0.12;

  const stomachBloat =
    frame >= 828 && frame <= 965
      ? 1 + Math.sin(clamp01((frame - 828) / 100) * Math.PI) * 0.12
      : 1;

  if (visibility <= 0.01) return null;

  const vagusPulsePos =
    afferentProgress >= 0 && afferentProgress <= 1
      ? vagusCurve.getPoint(afferentProgress)
      : null;

  const phrenicRightPulse =
    efferentProgress >= 0 && efferentProgress <= 1
      ? phrenicRightCurve.getPoint(efferentProgress)
      : null;

  const phrenicLeftPulse =
    efferentProgress >= 0 && efferentProgress <= 1
      ? phrenicLeftCurve.getPoint(efferentProgress)
      : null;

  const laryngealPulse =
    efferentProgress >= 0.25 && efferentProgress <= 1
      ? recurrentLaryngealCurve.getPoint(clamp01((efferentProgress - 0.25) / 0.75))
      : null;

  return (
    <group>
      <group
        position={[0.52, -1.42, 0.16]}
        scale={[stomachBloat, stomachBloat, stomachBloat]}
      >
        <mesh scale={[1.15, 0.85, 0.72]} material={materials.stomachTissue}>
          <sphereGeometry args={[0.48, 20, 18]} />
        </mesh>
        <mesh
          position={[-0.28, -0.18, 0.05]}
          rotation={[0, 0, -0.6]}
          material={materials.stomachTissue}
        >
          <capsuleGeometry args={[0.24, 0.42, 8, 14]} />
        </mesh>
        {frame >= 828 &&
          frame <= 980 &&
          Array.from({ length: 6 }).map((_, idx) => {
            const bubbleY = (((frame * 0.025 + idx * 0.22) % 1) - 0.5) * 0.55;
            const bubbleX = Math.sin(idx * 2.3) * 0.24;
            return (
              <mesh
                key={`soda-bubble-${idx}`}
                position={[bubbleX, bubbleY, 0.36]}
              >
                <sphereGeometry args={[0.042, 10, 10]} />
                <meshStandardMaterial
                  color="#D8F3FF"
                  roughness={0.2}
                  transparent
                  opacity={0.72}
                />
              </mesh>
            );
          })}
      </group>

      <group>
        <mesh position={[0, 2.55, -0.24]} scale={[0.92, 1.2, 0.8]}>
          <sphereGeometry args={[0.38, 18, 16]} />
          <meshStandardMaterial
            color={PALETTE.brainstemBase}
            roughness={0.75}
            transparent
            opacity={0.28}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[-0.32, 2.62, -0.34]} scale={[0.85, 0.72, 0.75]}>
          <sphereGeometry args={[0.32, 16, 14]} />
          <meshStandardMaterial
            color="#A99288"
            roughness={0.78}
            transparent
            opacity={0.24}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0.32, 2.62, -0.34]} scale={[0.85, 0.72, 0.75]}>
          <sphereGeometry args={[0.32, 16, 14]} />
          <meshStandardMaterial
            color="#A99288"
            roughness={0.78}
            transparent
            opacity={0.24}
            depthWrite={false}
          />
        </mesh>

        {brainstemNodes.map((node, idx) => {
          const pulse =
            brainstemActivity * (0.65 + 0.35 * Math.sin(frame * 0.25 + idx * 1.4));
          return (
            <mesh key={node.id} position={node.pos}>
              <sphereGeometry args={[node.r, 12, 12]} />
              <meshStandardMaterial
                color={PALETTE.nervePulse}
                emissive={PALETTE.nervePulse}
                emissiveIntensity={0.35 + pulse * 1.25}
                roughness={0.32}
                transparent
                opacity={0.92}
              />
            </mesh>
          );
        })}
      </group>

      <mesh geometry={vagusGeo} material={materials.nervePath} />
      <mesh geometry={phrenicRightGeo} material={materials.nervePath} />
      <mesh geometry={phrenicLeftGeo} material={materials.nervePath} />
      <mesh geometry={laryngealGeo} material={materials.nervePath} />

      {vagusPulsePos && (
        <mesh position={vagusPulsePos} material={materials.nervePulse}>
          <sphereGeometry args={[0.09, 14, 14]} />
        </mesh>
      )}
      {phrenicRightPulse && (
        <mesh position={phrenicRightPulse} material={materials.nervePulse}>
          <sphereGeometry args={[0.085, 14, 14]} />
        </mesh>
      )}
      {phrenicLeftPulse && (
        <mesh position={phrenicLeftPulse} material={materials.nervePulse}>
          <sphereGeometry args={[0.085, 14, 14]} />
        </mesh>
      )}
      {laryngealPulse && (
        <mesh position={laryngealPulse} material={materials.nervePulse}>
          <sphereGeometry args={[0.07, 12, 12]} />
        </mesh>
      )}
    </group>
  );
};
