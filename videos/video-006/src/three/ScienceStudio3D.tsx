import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";

interface ScienceStudio3DProps {
  visible: boolean;
}

export const ScienceStudio3D: React.FC<ScienceStudio3DProps> = ({ visible }) => {
  const frame = useCurrentFrame();

  const motes = useMemo(() => {
    const arr: [number, number, number, number][] = [];
    for (let i = 0; i < 24; i++) {
      arr.push([
        -2.4 + ((i * 37) % 48) * 0.1,
        0.5 + ((i * 23) % 24) * 0.1,
        -1.8 + ((i * 19) % 28) * 0.1,
        0.018 + (i % 3) * 0.006,
      ]);
    }
    return arr;
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <group>
      <mesh position={[0, 1.4, -3.2]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#EFE7DB" roughness={0.92} metalness={0.0} />
      </mesh>

      <mesh position={[0, -0.45, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#D8C7B2" roughness={0.86} metalness={0.0} />
      </mesh>

      <mesh position={[0, 0.1, -0.9]} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.14, 1.4]} />
        <meshStandardMaterial color="#B68B64" roughness={0.74} metalness={0.0} />
      </mesh>

      <mesh position={[-1.95, 2.0, -3.12]}>
        <planeGeometry args={[1.65, 2.2]} />
        <meshStandardMaterial
          color="#FFF7E6"
          emissive="#FDE8C4"
          emissiveIntensity={0.45}
          roughness={0.9}
        />
      </mesh>

      <mesh position={[1.85, 1.55, -2.95]}>
        <boxGeometry args={[1.4, 0.08, 0.35]} />
        <meshStandardMaterial color="#9E7654" roughness={0.78} />
      </mesh>
      <mesh position={[1.55, 1.82, -2.92]}>
        <boxGeometry args={[0.16, 0.45, 0.24]} />
        <meshStandardMaterial color="#263B59" roughness={0.82} />
      </mesh>
      <mesh position={[1.76, 1.79, -2.92]}>
        <boxGeometry args={[0.14, 0.39, 0.24]} />
        <meshStandardMaterial color="#C85A53" roughness={0.82} />
      </mesh>
      <mesh position={[1.98, 1.84, -2.92]}>
        <boxGeometry args={[0.18, 0.48, 0.24]} />
        <meshStandardMaterial color="#D97706" roughness={0.82} />
      </mesh>

      {motes.map(([x, y, z, r], idx) => (
        <mesh
          key={idx}
          position={[
            x + Math.sin(frame * 0.025 + idx) * 0.08,
            y + Math.cos(frame * 0.02 + idx * 1.3) * 0.06,
            z,
          ]}
        >
          <sphereGeometry args={[r, 8, 8]} />
          <meshBasicMaterial color="#FFFBEB" transparent opacity={0.35} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};
