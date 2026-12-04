import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { lerp, smootherStep } from "../timeline";

interface MammalFur3DProps {
  visible: boolean;
}

export const MammalFur3D: React.FC<MammalFur3DProps> = ({ visible }) => {
  const frame = useCurrentFrame();
  const puff = smootherStep(1300, 1362, frame);
  const breeze = Math.sin(frame * 0.11) * 0.045;

  const mammalFibers = useMemo(() => {
    const items: { x: number; z: number; len: number; tiltBase: number; phase: number }[] = [];
    for (let i = 0; i < 108; i++) {
      const row = Math.floor(i / 12);
      const col = i % 12;
      const x = -1.86 + col * 0.138 + Math.sin(i * 2.17) * 0.032;
      const z = -0.75 + row * 0.18 + Math.cos(i * 1.91) * 0.032;
      const len = 0.86 + ((i * 17) % 10) * 0.034;
      const tiltBase = 0.6 + ((i * 7) % 5) * 0.05;
      items.push({ x, z, len, tiltBase, phase: i * 0.37 });
    }
    return items;
  }, []);

  const humanFibers = useMemo(() => {
    const items: { x: number; z: number; len: number }[] = [];
    const coords = [
      [0.45, -0.4],
      [0.95, -0.5],
      [1.45, -0.25],
      [0.62, 0.12],
      [1.18, 0.18],
      [1.62, 0.38],
      [0.75, 0.56],
      [1.35, 0.58],
    ];
    for (let i = 0; i < coords.length; i++) {
      items.push({ x: coords[i][0], z: coords[i][1], len: 0.42 + (i % 3) * 0.04 });
    }
    return items;
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <group position={[0, -0.1, 0]}>
      <mesh position={[-1.08, 0, 0]} receiveShadow>
        <boxGeometry args={[1.82, 0.46, 1.88]} />
        <meshStandardMaterial color="#8E6C54" roughness={0.88} metalness={0.0} />
      </mesh>

      {mammalFibers.map((f, idx) => {
        const tilt = lerp(f.tiltBase, 0.14, puff) + Math.sin(frame * 0.09 + f.phase) * 0.025 + breeze;
        return (
          <group key={idx} position={[f.x, 0.22, f.z]} rotation={[0, 0, -tilt]}>
            <mesh position={[0, f.len * 0.5, 0]}>
              <cylinderGeometry args={[0.004, 0.02, f.len, 6]} />
              <meshStandardMaterial color={idx % 3 === 0 ? "#DEC7AC" : "#BC8F69"} roughness={0.82} />
            </mesh>
          </group>
        );
      })}

      <mesh position={[-1.08, 0.6 + puff * 0.18, 0]}>
        <boxGeometry args={[1.72, 0.42 + puff * 0.44, 1.68]} />
        <meshStandardMaterial
          color="#F59E0B"
          transparent
          opacity={0.14 + puff * 0.18}
          depthWrite={false}
          roughness={0.9}
        />
      </mesh>

      <mesh position={[1.08, 0, 0]} receiveShadow>
        <boxGeometry args={[1.82, 0.46, 1.88]} />
        <meshStandardMaterial color="#DFAF8A" roughness={0.84} metalness={0.0} />
      </mesh>

      {humanFibers.map((f, idx) => {
        const tilt = lerp(0.68, 0.2, puff) + breeze * 0.5;
        return (
          <group key={idx} position={[f.x, 0.23, f.z]}>
            <mesh position={[0, 0.02 * puff, 0]} scale={[1, 0.45 + puff * 0.65, 1]}>
              <sphereGeometry args={[0.068, 12, 10]} />
              <meshStandardMaterial color="#E5B994" roughness={0.84} />
            </mesh>
            <group rotation={[0, 0, -tilt]}>
              <mesh position={[0, f.len * 0.5, 0]}>
                <cylinderGeometry args={[0.005, 0.013, f.len, 6]} />
                <meshStandardMaterial color="#2D231E" roughness={0.62} />
              </mesh>
            </group>
          </group>
        );
      })}

      <mesh position={[1.08, 0.62, 0]}>
        <boxGeometry args={[1.7, 0.32, 1.64]} />
        <meshStandardMaterial
          color="#7DD3FC"
          transparent
          opacity={0.12}
          depthWrite={false}
          roughness={0.9}
        />
      </mesh>
    </group>
  );
};
