import React, { useMemo } from "react";
import { SCENES, clamp, smootherStep } from "../timeline";
import { createOilRippleTexture } from "./proceduralTextures";

interface PolarityScene3DProps {
  frame: number;
  visible: boolean;
}

const WaterMolecule: React.FC<{
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}> = ({ position, rotation, scale = 1 }) => {
  const halfAngle = (104.5 * Math.PI) / 360;
  const bondLen = 0.34;
  const hx = Math.sin(halfAngle) * bondLen;
  const hy = Math.cos(halfAngle) * bondLen;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.21, 20, 20]} />
        <meshPhysicalMaterial
          color="#EF4444"
          roughness={0.22}
          metalness={0.05}
          clearcoat={0.5}
        />
      </mesh>
      <mesh position={[hx, hy, 0]}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshPhysicalMaterial
          color="#F8FAFC"
          roughness={0.26}
          metalness={0.02}
          clearcoat={0.35}
        />
      </mesh>
      <mesh position={[-hx, hy, 0]}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshPhysicalMaterial
          color="#F8FAFC"
          roughness={0.26}
          metalness={0.02}
          clearcoat={0.35}
        />
      </mesh>
      <mesh position={[hx * 0.5, hy * 0.5, 0]} rotation={[0, 0, -halfAngle]}>
        <cylinderGeometry args={[0.048, 0.048, bondLen, 10]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.35} />
      </mesh>
      <mesh position={[-hx * 0.5, hy * 0.5, 0]} rotation={[0, 0, halfAngle]}>
        <cylinderGeometry args={[0.048, 0.048, bondLen, 10]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.35} />
      </mesh>
    </group>
  );
};

export const PolarityScene3D: React.FC<PolarityScene3DProps> = ({
  frame,
  visible,
}) => {
  const local = clamp(
    (frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start),
    0,
    1
  );
  const drift = smootherStep(clamp(local * 1.1, 0, 1));
  const oilBump = useMemo(() => createOilRippleTexture(), []);

  const waterSeeds = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        return {
          x: -2.2 + col * 0.88 + (row % 2 === 0 ? 0.16 : -0.16),
          y: 0.72 + row * 0.62 + Math.sin(i * 1.7) * 0.12,
          z: ((i % 3) - 1) * 0.52,
          rotSpeed: 0.012 + (i % 4) * 0.004,
          phase: i * 0.75,
        };
      }),
    []
  );

  const oilChains = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        x: -2.15 + i * 0.54,
        y: -0.92 + (i % 2 === 0 ? 0.16 : -0.14),
        z: ((i % 3) - 1) * 0.36,
        phase: i * 0.55,
      })),
    []
  );

  return (
    <group visible={visible}>
      <mesh position={[0, -1.18, 0]} receiveShadow>
        <boxGeometry args={[9.2, 2.2, 4.4]} />
        <meshPhysicalMaterial
          color="#9E6814"
          roughness={0.2}
          metalness={0.06}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
          bumpMap={oilBump}
          bumpScale={0.06}
        />
      </mesh>

      <mesh position={[0, -0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[9.2, 4.4]} />
        <meshPhysicalMaterial
          color="#D99B2B"
          roughness={0.12}
          metalness={0.08}
          transparent
          opacity={0.78}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, 1.35, -0.3]}>
        <boxGeometry args={[9.2, 2.65, 4.0]} />
        <meshPhysicalMaterial
          color="#0D4F7A"
          roughness={0.16}
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </mesh>

      {oilChains.map((c, idx) => (
        <group
          key={`oil-${idx}`}
          position={[
            c.x + Math.sin(frame * 0.015 + c.phase) * 0.04,
            c.y,
            c.z,
          ]}
        >
          {[0, 1, 2, 3, 4].map((seg) => (
            <mesh
              key={seg}
              position={[
                (seg % 2 === 0 ? -1 : 1) * 0.07,
                -0.55 + seg * 0.28,
                0,
              ]}
              rotation={[0, 0, seg % 2 === 0 ? 0.35 : -0.35]}
            >
              <capsuleGeometry args={[0.065, 0.2, 6, 10]} />
              <meshStandardMaterial
                color="#FDE047"
                roughness={0.34}
                metalness={0.05}
              />
            </mesh>
          ))}
        </group>
      ))}

      {waterSeeds.map((w, idx) => {
        const slideX = drift * 0.72 * (idx % 2 === 0 ? 1 : 0.65);
        const bobY = Math.sin(frame * 0.045 + w.phase) * 0.09;
        return (
          <WaterMolecule
            key={`h2o-${idx}`}
            position={[w.x + slideX - 0.28, w.y + bobY, w.z]}
            rotation={[
              Math.sin(frame * w.rotSpeed + w.phase) * 0.35,
              frame * w.rotSpeed * 0.7 + w.phase,
              Math.cos(frame * w.rotSpeed + w.phase) * 0.3,
            ]}
            scale={0.92}
          />
        );
      })}
    </group>
  );
};
