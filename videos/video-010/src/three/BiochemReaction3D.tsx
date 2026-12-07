import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES, clamp, posMod, smootherStep } from "../timeline";

interface BiochemReaction3DProps {
  frame: number;
  visible: boolean;
}

interface BondSpec {
  a: [number, number, number];
  b: [number, number, number];
  double?: boolean;
}

const SynPropanethialMolecule: React.FC<{
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
}> = ({ position, rotation, scale }) => {
  const atoms = useMemo<
    Array<{ p: [number, number, number]; r: number; color: string }>
  >(
    () => [
      { p: [-1.15, -0.22, 0], r: 0.24, color: "#374151" },
      { p: [-0.42, 0.28, 0.08], r: 0.24, color: "#374151" },
      { p: [0.38, -0.06, 0], r: 0.24, color: "#374151" },
      { p: [1.14, 0.28, 0], r: 0.31, color: "#EAB308" },
      { p: [1.02, 1.04, 0.06], r: 0.25, color: "#EF4444" },
      { p: [-1.52, -0.04, 0.34], r: 0.14, color: "#F3F4F6" },
      { p: [-1.42, -0.18, -0.38], r: 0.14, color: "#F3F4F6" },
      { p: [-1.08, -0.68, 0.02], r: 0.14, color: "#F3F4F6" },
      { p: [-0.44, 0.64, -0.26], r: 0.14, color: "#F3F4F6" },
      { p: [-0.48, 0.56, 0.42], r: 0.14, color: "#F3F4F6" },
      { p: [0.44, -0.58, 0.04], r: 0.14, color: "#F3F4F6" },
    ],
    []
  );

  const bonds = useMemo<BondSpec[]>(
    () => [
      { a: [-1.15, -0.22, 0], b: [-0.42, 0.28, 0.08] },
      { a: [-0.42, 0.28, 0.08], b: [0.38, -0.06, 0] },
      { a: [0.38, -0.06, 0], b: [1.14, 0.28, 0], double: true },
      { a: [1.14, 0.28, 0], b: [1.02, 1.04, 0.06] },
      { a: [-1.15, -0.22, 0], b: [-1.52, -0.04, 0.34] },
      { a: [-1.15, -0.22, 0], b: [-1.42, -0.18, -0.38] },
      { a: [-1.15, -0.22, 0], b: [-1.08, -0.68, 0.02] },
      { a: [-0.42, 0.28, 0.08], b: [-0.44, 0.64, -0.26] },
      { a: [-0.42, 0.28, 0.08], b: [-0.48, 0.56, 0.42] },
      { a: [0.38, -0.06, 0], b: [0.44, -0.58, 0.04] },
    ],
    []
  );

  const renderCylinder = (
    p1: [number, number, number],
    p2: [number, number, number],
    offsetZ = 0,
    radius = 0.06
  ) => {
    const v1 = new THREE.Vector3(p1[0], p1[1], p1[2] + offsetZ);
    const v2 = new THREE.Vector3(p2[0], p2[1], p2[2] + offsetZ);
    const mid = v1.clone().add(v2).multiplyScalar(0.5);
    const dir = v2.clone().sub(v1);
    const len = dir.length();
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return (
      <mesh position={mid} quaternion={quat}>
        <cylinderGeometry args={[radius, radius, len, 10]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.35} metalness={0.18} />
      </mesh>
    );
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {atoms.map((atom, idx) => (
        <mesh key={idx} position={atom.p}>
          <sphereGeometry args={[atom.r, 18, 18]} />
          <meshPhysicalMaterial
            color={atom.color}
            roughness={0.28}
            metalness={0.08}
            clearcoat={0.25}
          />
        </mesh>
      ))}
      {bonds.map((bond, idx) =>
        bond.double ? (
          <group key={idx}>
            {renderCylinder(bond.a, bond.b, 0.06, 0.045)}
            {renderCylinder(bond.a, bond.b, -0.06, 0.045)}
          </group>
        ) : (
          <group key={idx}>{renderCylinder(bond.a, bond.b, 0, 0.055)}</group>
        )
      )}
    </group>
  );
};

export const BiochemReaction3D: React.FC<BiochemReaction3DProps> = ({
  frame,
  visible,
}) => {
  const local = clamp(
    (frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start),
    0,
    1
  );

  const step1 = smootherStep(local / 0.35);
  const step2 = smootherStep((local - 0.3) / 0.35);
  const volatileRise = smootherStep((local - 0.52) / 0.48);

  const plume = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        x0: ((i % 5) - 2) * 0.55 + Math.sin(i * 2.1) * 0.25,
        z0: ((i % 3) - 1) * 0.5,
        speed: 0.75 + (i % 4) * 0.22,
        phase: i * 0.19,
        scale: 0.24 + (i % 3) * 0.04,
      })),
    []
  );

  const heroScale = 0.01 + step2 * 0.72;
  const heroY = 0.15 + volatileRise * 1.15;
  const enzymeSpin = frame * 0.018;

  return (
    <group visible={visible}>
      <mesh position={[0, -2.75, -0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[3.4, 3.6, 0.35, 36]} />
        <meshPhysicalMaterial
          color="#C9A896"
          roughness={0.38}
          clearcoat={0.32}
          clearcoatRoughness={0.28}
        />
      </mesh>

      <group
        position={[-1.35 + step1 * 0.25, -0.65 - volatileRise * 0.4, -0.35]}
        rotation={[enzymeSpin * 0.5, enzymeSpin, 0]}
        scale={1 - volatileRise * 0.25}
      >
        {[
          [0, 0, 0, 0.44],
          [0.32, 0.22, 0.14, 0.32],
          [-0.3, 0.24, -0.1, 0.3],
          [0.14, -0.3, 0.18, 0.28],
        ].map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[r, 18, 18]} />
            <meshPhysicalMaterial
              color="#6366F1"
              roughness={0.38}
              clearcoat={0.18}
            />
          </mesh>
        ))}
      </group>

      <group
        position={[1.3 - step2 * 0.22, -0.55 - volatileRise * 0.35, -0.28]}
        rotation={[-enzymeSpin * 0.4, -enzymeSpin * 0.8, 0.2]}
        scale={0.7 + step1 * 0.3 - volatileRise * 0.2}
      >
        {[
          [0, 0, 0, 0.42],
          [-0.3, 0.2, 0.15, 0.3],
          [0.28, 0.24, -0.12, 0.28],
          [-0.12, -0.28, -0.14, 0.26],
        ].map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[r, 18, 18]} />
            <meshPhysicalMaterial
              color="#14B8A6"
              roughness={0.36}
              clearcoat={0.2}
            />
          </mesh>
        ))}
      </group>

      <SynPropanethialMolecule
        position={[0, heroY, 0.32]}
        rotation={[
          0.18 + Math.sin(frame * 0.024) * 0.16,
          frame * 0.022,
          Math.cos(frame * 0.02) * 0.1,
        ]}
        scale={heroScale}
      />

      {plume.map((m, idx) => {
        const t = posMod(volatileRise * 1.45 * m.speed + m.phase, 1);
        const active = volatileRise > 0.05;
        const y = -1.4 + t * 5.2;
        const x = m.x0 + Math.sin(t * Math.PI * 2 + idx) * 0.32;
        const z = m.z0 + Math.cos(t * Math.PI * 2 + idx) * 0.22;
        const fadeScale =
          active ? m.scale * Math.sin(t * Math.PI) * volatileRise : 0.001;
        return (
          <SynPropanethialMolecule
            key={idx}
            position={[x, y, z]}
            rotation={[t * 2.4 + idx, t * 3.1, idx * 0.6]}
            scale={Math.max(0.001, fadeScale)}
          />
        );
      })}
    </group>
  );
};
