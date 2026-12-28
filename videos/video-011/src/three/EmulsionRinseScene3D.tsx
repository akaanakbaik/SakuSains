import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES, clamp, posMod, smootherStep } from "../timeline";
import { createSkinTextures } from "./proceduralTextures";

interface EmulsionRinseScene3DProps {
  frame: number;
  visible: boolean;
}

const CoatedDroplet: React.FC<{
  position: [number, number, number];
  scale: number;
  spin: number;
}> = ({ position, scale, spin }) => {
  const dirs = useMemo(() => {
    const count = 18;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const v = new THREE.Vector3(Math.cos(theta) * rad, y, Math.sin(theta) * rad).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
      return { v, q };
    });
  }, []);

  return (
    <group position={position} rotation={[0.25, spin * 0.7, spin * 0.45]} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.48, 24, 24]} />
        <meshPhysicalMaterial
          color="#D99B2B"
          roughness={0.14}
          clearcoat={0.92}
        />
      </mesh>
      {dirs.map((d, idx) => (
        <group key={idx} quaternion={d.q}>
          <mesh position={[0, 0.72, 0]}>
            <sphereGeometry args={[0.095, 14, 14]} />
            <meshPhysicalMaterial
              color="#38BDF8"
              roughness={0.16}
              clearcoat={0.8}
            />
          </mesh>
          <mesh position={[0, 0.56, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.24, 8]} />
            <meshStandardMaterial color="#64748B" roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export const EmulsionRinseScene3D: React.FC<EmulsionRinseScene3DProps> = ({
  frame,
  visible,
}) => {
  const local = clamp(
    (frame - SCENES.s5aStart) / (SCENES.s5aEnd - SCENES.s5aStart),
    0,
    1
  );
  const sweep = smootherStep(local);
  const skinTex = useMemo(() => createSkinTextures(), []);

  const droplets = useMemo(
    () => [
      { x0: -1.7, y0: -0.65, z0: 0.25, speed: 3.9, scale: 0.88, lift: 1.3 },
      { x0: -0.7, y0: -0.58, z0: -0.22, speed: 4.5, scale: 0.72, lift: 1.65 },
      { x0: 0.25, y0: -0.62, z0: 0.32, speed: 4.9, scale: 0.62, lift: 1.9 },
      { x0: -2.4, y0: -0.7, z0: -0.1, speed: 3.4, scale: 0.54, lift: 1.1 },
    ],
    []
  );

  const streams = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        y: -0.4 + (i % 5) * 0.72,
        z: -1.2 + (i % 4) * 0.7,
        phase: i * 0.14,
        len: 1.4 + (i % 3) * 0.55,
      })),
    []
  );

  return (
    <group visible={visible}>
      <mesh position={[0, -2.05, 0]} receiveShadow>
        <boxGeometry args={[10.2, 1.35, 5.2]} />
        <meshStandardMaterial
          map={skinTex.map}
          bumpMap={skinTex.bumpMap}
          bumpScale={0.08}
          roughnessMap={skinTex.roughnessMap}
          roughness={0.78}
        />
      </mesh>

      {streams.map((s, idx) => {
        const flowT = posMod(local * 2.2 + s.phase, 1);
        const x = -5.4 + flowT * 10.8;
        return (
          <mesh key={idx} position={[x, s.y, s.z]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.04, s.len, 6, 8]} />
            <meshPhysicalMaterial
              color="#38BDF8"
              emissive="#0284C7"
              emissiveIntensity={0.42}
              roughness={0.12}
              transparent
              opacity={0.56}
              depthWrite={false}
            />
          </mesh>
        );
      })}

      {droplets.map((d, idx) => {
        const x = d.x0 + sweep * d.speed;
        const y = d.y0 + Math.pow(sweep, 0.78) * d.lift + Math.sin(frame * 0.05 + idx) * 0.12;
        return (
          <CoatedDroplet
            key={idx}
            position={[x, y, d.z0]}
            scale={d.scale}
            spin={frame * 0.025 + idx}
          />
        );
      })}
    </group>
  );
};
