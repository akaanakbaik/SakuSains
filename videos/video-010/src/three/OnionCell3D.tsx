import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES, clamp, smootherStep } from "../timeline";

interface OnionCell3DProps {
  frame: number;
  visible: boolean;
}

interface CellSpec {
  x: number;
  y: number;
  z: number;
  row: number;
  col: number;
  phase: number;
}

export const OnionCell3D: React.FC<OnionCell3DProps> = ({ frame, visible }) => {
  const local = clamp(
    (frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start),
    0,
    1
  );

  const sliceProg = smootherStep((local - 0.14) / 0.42);
  const spillProg = smootherStep((local - 0.36) / 0.54);

  const cells = useMemo<CellSpec[]>(() => {
    const list: CellSpec[] = [];
    const cols = 5;
    const rows = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const offsetX = r % 2 === 0 ? 0 : 0.46;
        const x = (c - 2) * 0.92 + offsetX;
        const y = (1.5 - r) * 0.78;
        const z = -Math.abs(x) * 0.08;
        list.push({ x, y, z, row: r, col: c, phase: (r * 7 + c * 13) % 11 });
      }
    }
    return list;
  }, []);

  const onionArcs = useMemo(() => {
    return [
      { radius: 3.15, color: "#7B4478", thickness: 0.12, z: -0.95 },
      { radius: 2.86, color: "#D6B7D1", thickness: 0.14, z: -0.82 },
      { radius: 2.55, color: "#EADACB", thickness: 0.16, z: -0.68 },
      { radius: 2.22, color: "#F2E6D8", thickness: 0.16, z: -0.54 },
    ];
  }, []);

  const knifeY = 2.45 - sliceProg * 1.95;
  const knifeX = -0.3 + sliceProg * 0.35;

  return (
    <group visible={visible} position={[0, 0.05, 0]}>
      {onionArcs.map((arc, idx) => (
        <mesh
          key={idx}
          position={[0, -0.85, arc.z]}
          rotation={[0, 0, Math.PI * 0.18]}
        >
          <torusGeometry args={[arc.radius, arc.thickness, 18, 56, Math.PI * 0.64]} />
          <meshPhysicalMaterial
            color={arc.color}
            roughness={0.42}
            metalness={0.02}
            clearcoat={0.28}
            clearcoatRoughness={0.32}
          />
        </mesh>
      ))}

      <mesh position={[0, -0.1, -0.42]}>
        <boxGeometry args={[5.4, 3.8, 0.24]} />
        <meshPhysicalMaterial
          color="#E5D3C0"
          roughness={0.44}
          clearcoat={0.22}
          clearcoatRoughness={0.35}
        />
      </mesh>

      {cells.map((cell, i) => {
        const isTopCut = cell.row <= 1;
        const distFromKnife = Math.abs(cell.x - knifeX);
        const rupture = isTopCut
          ? smootherStep((sliceProg - distFromKnife * 0.16 - cell.row * 0.18) / 0.28)
          : 0;

        const splitX = cell.x < 0 ? -rupture * 0.24 : rupture * 0.24;
        const splitY = rupture * 0.14;
        const wobble = Math.sin(frame * 0.045 + cell.phase) * 0.015;

        return (
          <group
            key={i}
            position={[cell.x + splitX, cell.y + splitY + wobble, cell.z + 0.06]}
          >
            <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1 + rupture * 0.08, 1, 1 - rupture * 0.14]}>
              <cylinderGeometry args={[0.43, 0.43, 0.28, 6]} />
              <meshStandardMaterial
                color={rupture > 0.35 ? "#B57EB0" : "#C9A1C5"}
                roughness={0.48}
                metalness={0.04}
              />
            </mesh>

            <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.35, 0.35, 0.26, 6]} />
              <meshStandardMaterial color="#EFE2D3" roughness={0.5} />
            </mesh>

            <mesh
              position={[-0.08, -0.02, 0.14]}
              scale={[
                1 - rupture * 0.55,
                1 - rupture * 0.55,
                1 - rupture * 0.4,
              ]}
            >
              <sphereGeometry args={[0.17, 16, 16]} />
              <meshPhysicalMaterial
                color="#7E57C2"
                transparent
                opacity={0.52 * (1 - rupture * 0.65)}
                roughness={0.22}
                depthWrite={false}
              />
            </mesh>

            {[0, 1, 2].map((g) => {
              const angle = (g * Math.PI * 2) / 3 + cell.phase;
              const release = rupture * spillProg;
              const px =
                Math.cos(angle) * (0.14 + release * 0.52) +
                Math.sin(frame * 0.06 + g + i) * 0.04 * release;
              const py =
                Math.sin(angle) * (0.12 + release * 0.35) + release * 0.48;
              const pz = 0.2 + release * 0.45;
              const isEnzyme = g === 0;
              return (
                <mesh key={g} position={[px, py, pz]}>
                  <sphereGeometry args={[isEnzyme ? 0.055 : 0.046, 12, 12]} />
                  <meshStandardMaterial
                    color={isEnzyme ? "#6366F1" : "#EAB308"}
                    roughness={0.35}
                    metalness={0.08}
                  />
                </mesh>
              );
            })}
          </group>
        );
      })}

      <group
        position={[knifeX, knifeY, 0.42]}
        rotation={[0.45, 0.14, -0.14 + sliceProg * 0.06]}
      >
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[4.4, 0.42, 0.04]} />
          <meshStandardMaterial
            color="#D8E1EB"
            metalness={0.78}
            roughness={0.22}
          />
        </mesh>
        <mesh position={[0, 0.08, 0.01]}>
          <boxGeometry args={[4.4, 0.12, 0.02]} />
          <meshStandardMaterial
            color="#F8FAFC"
            metalness={0.92}
            roughness={0.1}
          />
        </mesh>
      </group>
    </group>
  );
};
