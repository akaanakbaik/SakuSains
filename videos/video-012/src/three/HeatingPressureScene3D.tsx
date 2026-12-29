import React, { useMemo } from "react";
import { clamp, easeInOutQuad, evalEase, seededRandom } from "../timeline";
import { buildOrganicKernelGeometry } from "./KernelGeometry";
import { KernelTextureSet } from "./proceduralTextures";

interface HeatingPressureScene3DProps {
  frame: number;
  startFrame: number;
  endFrame: number;
  visible: boolean;
  textures: KernelTextureSet;
}

export const HeatingPressureScene3D: React.FC<HeatingPressureScene3DProps> = ({
  frame,
  startFrame,
  endFrame,
  visible,
  textures,
}) => {
  const kernelGeo = useMemo(() => buildOrganicKernelGeometry(1.0, false, 48, 36), []);
  const miniGeo = useMemo(() => buildOrganicKernelGeometry(0.68, false, 24, 18), []);

  const heatMotes = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      x: (seededRandom(i * 3.1 + 1) - 0.5) * 4.4,
      z: (seededRandom(i * 5.7 + 2) - 0.5) * 3.8,
      phase: seededRandom(i * 8.3 + 4),
      speed: 0.4 + seededRandom(i * 2.9 + 9) * 0.45,
      size: 0.03 + seededRandom(i * 4.7 + 7) * 0.04,
    }));
  }, []);

  const u = clamp((frame - startFrame) / (endFrame - startFrame), 0, 1);
  const heat = evalEase(easeInOutQuad, u);
  const tremor = u > 0.55 ? Math.sin(frame * 0.9) * 0.025 * (u - 0.55) : 0;

  return (
    <group visible={visible}>
      <mesh position={[0, -1.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[7.5, 64]} />
        <meshStandardMaterial
          map={textures.castIronMap}
          bumpMap={textures.castIronBump}
          bumpScale={0.06}
          roughness={0.86}
          metalness={0.28}
          emissive="#E85D2A"
          emissiveIntensity={0.02 + heat * 0.08}
        />
      </mesh>

      <group
        position={[tremor, -0.08 + Math.sin(frame * 0.06) * 0.02, 0]}
        rotation={[0.42, -0.35 + heat * 0.5, 0.14]}
      >
        <mesh geometry={kernelGeo}>
          <meshPhysicalMaterial
            map={textures.pericarpMap}
            bumpMap={textures.pericarpBump}
            bumpScale={0.035}
            roughness={0.5}
            metalness={0.02}
            clearcoat={0.22}
            clearcoatRoughness={0.45}
            emissive="#E85D2A"
            emissiveIntensity={heat * 0.16}
          />
        </mesh>
      </group>

      <group position={[-2.15, -0.58, -1.35]} rotation={[0.45, 1.1, 0.9]}>
        <mesh geometry={miniGeo}>
          <meshStandardMaterial
            map={textures.pericarpMap}
            roughness={0.56}
            metalness={0.02}
          />
        </mesh>
      </group>

      <group position={[2.25, -0.62, -1.5]} rotation={[-0.35, 2.1, -0.7]}>
        <mesh geometry={miniGeo}>
          <meshStandardMaterial
            map={textures.pericarpMap}
            roughness={0.58}
            metalness={0.02}
          />
        </mesh>
      </group>

      {heatMotes.map((m, idx) => {
        const lift = ((u * m.speed * 2.2 + m.phase) % 1);
        const y = -0.95 + lift * 3.1;
        const fade = Math.sin(lift * Math.PI) * (0.28 + heat * 0.25);
        return (
          <mesh key={idx} position={[m.x, y, m.z]}>
            <sphereGeometry args={[m.size, 8, 8]} />
            <meshBasicMaterial
              color="#FFE2B8"
              transparent
              opacity={fade}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};
