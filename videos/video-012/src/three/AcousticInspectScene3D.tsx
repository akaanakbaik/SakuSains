import React, { useMemo } from "react";
import { SCENES, clamp, posMod } from "../timeline";
import { POPCORN_FOAM_LOBES, buildCraggyFoamGeometry } from "./KernelGeometry";
import { KernelTextureSet } from "./proceduralTextures";

interface AcousticInspectScene3DProps {
  frame: number;
  visible: boolean;
  textures: KernelTextureSet;
}

export const AcousticInspectScene3D: React.FC<AcousticInspectScene3DProps> = ({
  frame,
  visible,
  textures,
}) => {
  const foamGeo = useMemo(() => buildCraggyFoamGeometry(2), []);
  const u = clamp((frame - SCENES.s6aStart) / (SCENES.s6aEnd - SCENES.s6aStart), 0, 1);
  const rotY = -0.3 + u * 1.45;
  const bob = Math.sin(frame * 0.055) * 0.07;

  const waveRings = [0, 0.33, 0.66];

  return (
    <group visible={visible} position={[0, 0.16 + bob, 0]}>
      <group rotation={[0.14, rotY, -0.08]} scale={[1.15, 1.15, 1.15]}>
        {POPCORN_FOAM_LOBES.map((lobe, idx) => (
          <mesh
            key={idx}
            geometry={foamGeo}
            position={lobe.pos}
            rotation={lobe.rot}
            scale={lobe.scale}
          >
            <meshStandardMaterial
              map={textures.foamMap}
              bumpMap={textures.foamBump}
              bumpScale={0.055}
              color="#F7F1E1"
              roughness={0.92}
              metalness={0}
            />
          </mesh>
        ))}

        <mesh position={[0.06, -0.05, 0.56]} scale={[0.38, 0.32, 0.25]}>
          <sphereGeometry args={[1, 20, 16]} />
          <meshStandardMaterial color="#8F4C18" roughness={0.62} metalness={0.04} />
        </mesh>
      </group>

      {waveRings.map((offset, idx) => {
        const phase = posMod(u * 3.1 + offset, 1);
        const radius = 0.48 + phase * 2.15;
        const opacity = Math.sin(phase * Math.PI) * 0.62;
        return (
          <mesh key={idx} position={[0.06, -0.02, 0.92 + phase * 0.85]}>
            <ringGeometry args={[radius, radius + 0.055, 48]} />
            <meshBasicMaterial
              color={idx === 1 ? "#E85D2A" : "#F7F1E1"}
              transparent
              opacity={opacity}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};
