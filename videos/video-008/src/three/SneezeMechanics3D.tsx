import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES, clamp, lerp, smootherStep } from "../timeline";

interface SneezeMechanics3DProps {
  frame: number;
}

const CLOUD_COUNT = 96;

export const SneezeMechanics3D: React.FC<SneezeMechanics3DProps> = ({
  frame,
}) => {
  const localFrame = Math.max(0, frame - SCENES.s5Start);
  const dur = SCENES.s5End - SCENES.s5Start;
  const raw = clamp(localFrame / dur, 0, 1);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const inhaleT = smootherStep(raw / 0.36);
  const compressT = smootherStep((raw - 0.36) / 0.22);
  const expelT = smootherStep((raw - 0.58) / 0.42);

  const lungScale =
    raw < 0.36
      ? lerp(0.88, 1.18, inhaleT)
      : raw < 0.58
        ? lerp(1.18, 0.84, compressT)
        : lerp(0.84, 0.78, expelT);

  const diaphragmY =
    raw < 0.36
      ? lerp(-0.85, -1.18, inhaleT)
      : raw < 0.58
        ? lerp(-1.18, -0.62, compressT)
        : lerp(-0.62, -0.72, expelT);

  const glottisClosed = raw >= 0.34 && raw < 0.58;

  const lungGeo = useMemo(() => {
    const geo = new THREE.SphereGeometry(0.68, 40, 30);
    geo.scale(0.78, 1.32, 0.72);
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <group position={[0, -0.18, 0]} scale={0.78}>
      <mesh position={[0, 0.88, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 1.05, 24]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.55} />
      </mesh>

      <mesh position={[-0.36, 0.28, 0]} rotation={[0, 0, -0.68]}>
        <cylinderGeometry args={[0.11, 0.13, 0.72, 18]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.55} />
      </mesh>

      <mesh position={[0.36, 0.28, 0]} rotation={[0, 0, 0.68]}>
        <cylinderGeometry args={[0.11, 0.13, 0.72, 18]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.55} />
      </mesh>

      <mesh position={[0, 1.42, 0]} scale={[glottisClosed ? 1.15 : 0.85, 0.35, 1.15]}>
        <torusGeometry args={[0.16, 0.055, 14, 24]} />
        <meshStandardMaterial
          color={glottisClosed ? "#F59E0B" : "#38BDF8"}
          emissive={glottisClosed ? "#D97706" : "#0284C7"}
          emissiveIntensity={glottisClosed ? 0.85 : 0.45}
        />
      </mesh>

      <mesh geometry={lungGeo} position={[-0.78, 0.08, 0]} scale={lungScale}>
        <meshStandardMaterial
          color={glottisClosed ? "#E06A68" : "#D47472"}
          roughness={0.44}
        />
      </mesh>

      <mesh geometry={lungGeo} position={[0.78, 0.08, 0]} scale={lungScale}>
        <meshStandardMaterial
          color={glottisClosed ? "#E06A68" : "#D47472"}
          roughness={0.44}
        />
      </mesh>

      <mesh position={[0, diaphragmY, 0]} scale={[1.55, 0.32, 0.88]}>
        <sphereGeometry args={[0.92, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#B85658" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>

      <instancedMesh
        ref={(mesh) => {
          if (!mesh) return;
          for (let i = 0; i < CLOUD_COUNT; i++) {
            if (raw < 0.58) {
              dummy.position.set(0, -10, 0);
              dummy.scale.setScalar(0.001);
            } else {
              const p = clamp(expelT * 1.35 - (i % 12) * 0.03, 0, 1);
              const ang = i * 2.39996;
              const spread = Math.pow(p, 0.85) * (0.45 + (i % 7) * 0.16);
              const y = 1.55 + p * (1.85 + (i % 5) * 0.22);
              const x = Math.cos(ang) * spread;
              const z = Math.sin(ang) * spread * 0.8 + p * 0.55;
              dummy.position.set(x, y, z);
              dummy.scale.setScalar((0.03 + (i % 4) * 0.015) * (1 - p * 0.35));
            }
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
          }
          mesh.instanceMatrix.needsUpdate = true;
        }}
        args={[undefined, undefined, CLOUD_COUNT]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial
          color="#FDE047"
          emissive="#F59E0B"
          emissiveIntensity={0.68}
        />
      </instancedMesh>
    </group>
  );
};
