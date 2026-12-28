import React, { useMemo } from "react";
import { SCENES, clamp, smootherStep } from "../timeline";

interface SurfactantScene3DProps {
  frame: number;
  visible: boolean;
}

export const SurfactantMoleculeMesh: React.FC<{
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
  showCounterion?: boolean;
  frame?: number;
}> = ({
  position,
  rotation,
  scale = 1,
  showCounterion = false,
  frame = 0,
}) => {
  const carbons = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        x: (i % 2 === 0 ? -1 : 1) * 0.14,
        y: -0.35 - i * 0.25,
        z: 0,
      })),
    []
  );

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0.22, 0]}>
        <sphereGeometry args={[0.38, 24, 24]} />
        <meshPhysicalMaterial
          color="#38BDF8"
          roughness={0.2}
          metalness={0.12}
          clearcoat={0.75}
          clearcoatRoughness={0.14}
        />
      </mesh>
      <mesh position={[-0.28, 0.44, 0.18]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshPhysicalMaterial
          color="#EF4444"
          roughness={0.25}
          clearcoat={0.4}
        />
      </mesh>
      <mesh position={[0.28, 0.44, 0.18]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshPhysicalMaterial
          color="#EF4444"
          roughness={0.25}
          clearcoat={0.4}
        />
      </mesh>

      {showCounterion && (
        <mesh
          position={[
            0.78 + Math.sin(frame * 0.04) * 0.08,
            0.62 + Math.cos(frame * 0.032) * 0.08,
            0.25,
          ]}
        >
          <sphereGeometry args={[0.19, 18, 18]} />
          <meshPhysicalMaterial
            color="#A78BFA"
            roughness={0.25}
            metalness={0.15}
            clearcoat={0.5}
          />
        </mesh>
      )}

      {carbons.map((c, idx) => (
        <group key={idx} position={[c.x, c.y, c.z]}>
          <mesh>
            <sphereGeometry args={[0.135, 16, 16]} />
            <meshPhysicalMaterial
              color={idx === carbons.length - 1 ? "#F59E0B" : "#475569"}
              roughness={0.32}
              metalness={0.14}
              clearcoat={0.28}
            />
          </mesh>
          {idx < carbons.length - 1 && (
            <mesh
              position={[
                (carbons[idx + 1].x - c.x) * 0.5,
                (carbons[idx + 1].y - c.y) * 0.5,
                0,
              ]}
              rotation={[
                0,
                0,
                Math.atan2(
                  carbons[idx + 1].y - c.y,
                  carbons[idx + 1].x - c.x
                ) -
                  Math.PI / 2,
              ]}
            >
              <cylinderGeometry args={[0.055, 0.055, 0.36, 10]} />
              <meshStandardMaterial
                color="#94A3B8"
                roughness={0.38}
                metalness={0.25}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
};

export const SurfactantScene3D: React.FC<SurfactantScene3DProps> = ({
  frame,
  visible,
}) => {
  const local = clamp(
    (frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start),
    0,
    1
  );
  const intro = smootherStep(clamp(local / 0.28, 0, 1));
  const spin = frame * 0.015;

  const swarm = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        x: (i % 2 === 0 ? -1 : 1) * (1.85 + (i % 3) * 0.55),
        y: -1.4 + (i % 5) * 0.78,
        z: -1.6 - (i % 3) * 0.65,
        rz: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 4) * 0.14),
        phase: i * 0.8,
      })),
    []
  );

  return (
    <group visible={visible}>
      <SurfactantMoleculeMesh
        position={[0.35, 1.35 + Math.sin(frame * 0.03) * 0.1, 0.35]}
        rotation={[
          0.12 + Math.sin(frame * 0.02) * 0.08,
          spin,
          -0.26 + Math.cos(frame * 0.018) * 0.06,
        ]}
        scale={0.76 + intro * 0.24}
        showCounterion
        frame={frame}
      />

      {swarm.map((s, idx) => (
        <SurfactantMoleculeMesh
          key={idx}
          position={[
            s.x,
            s.y + Math.sin(frame * 0.025 + s.phase) * 0.16,
            s.z,
          ]}
          rotation={[0.1, frame * 0.01 + s.phase, s.rz]}
          scale={0.34}
        />
      ))}
    </group>
  );
};
