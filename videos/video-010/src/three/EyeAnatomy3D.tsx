import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES, clamp, posMod, smootherStep } from "../timeline";

interface EyeAnatomy3DProps {
  frame: number;
  visible: boolean;
}

export const EyeAnatomy3D: React.FC<EyeAnatomy3DProps> = ({
  frame,
  visible,
}) => {
  const local = clamp(
    (frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start),
    0,
    1
  );

  const approachProg = smootherStep(local / 0.36);
  const trpa1Prog = smootherStep((local - 0.28) / 0.3);
  const nerveProg = smootherStep((local - 0.44) / 0.52);

  const trigeminalCurves = useMemo(() => {
    const mainBranch = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.32, 0.28, 1.56),
      new THREE.Vector3(1.18, 0.36, 1.05),
      new THREE.Vector3(1.85, 0.22, 0.05),
      new THREE.Vector3(2.35, -0.05, -1.1),
      new THREE.Vector3(2.95, -0.35, -2.35),
    ]);
    const lowerBranch = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.26, -0.26, 1.58),
      new THREE.Vector3(1.12, -0.32, 1.02),
      new THREE.Vector3(1.85, 0.22, 0.05),
    ]);
    const upperTwig = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.34, 1.58),
      new THREE.Vector3(0.55, 0.56, 1.32),
      new THREE.Vector3(1.18, 0.36, 1.05),
    ]);
    return { mainBranch, lowerBranch, upperTwig };
  }, []);

  const irisFibers = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        return {
          x: Math.cos(a) * 0.44,
          y: Math.sin(a) * 0.44,
          rotZ: a,
          shade: i % 2 === 0 ? "#7C4D30" : "#5B3620",
        };
      }),
    []
  );

  const incomingMolecules = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        x0: -0.9 + i * 0.3,
        y0: -1.85 - (i % 3) * 0.25,
        z0: 3.1 + (i % 2) * 0.35,
        tx: -0.28 + (i % 3) * 0.28,
        ty: -0.2 + Math.floor(i / 3) * 0.26,
        tz: 1.66,
      })),
    []
  );

  const trpa1Nodes = useMemo<Array<[number, number, number]>>(
    () => [
      [0.32, 0.28, 1.58],
      [0.26, -0.26, 1.59],
      [-0.22, 0.34, 1.59],
      [0.05, 0.08, 1.64],
      [-0.14, -0.18, 1.61],
    ],
    []
  );

  const pulsePoints = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i < 6; i++) {
      const u = posMod(nerveProg * 1.45 - i * 0.16, 1);
      const p = trigeminalCurves.mainBranch.getPointAt(u);
      pts.push([p.x, p.y, p.z]);
    }
    return pts;
  }, [nerveProg, trigeminalCurves]);

  const microBreath = Math.sin(frame * 0.03) * 0.02;

  return (
    <group visible={visible} position={[-0.25, 0.05 + microBreath, 0]}>
      <mesh>
        <sphereGeometry args={[1.48, 40, 40]} />
        <meshPhysicalMaterial
          color="#F3EDE6"
          roughness={0.34}
          clearcoat={0.28}
          clearcoatRoughness={0.25}
        />
      </mesh>

      <mesh position={[0, 0, 1.45]}>
        <torusGeometry args={[0.69, 0.055, 14, 48]} />
        <meshStandardMaterial color="#DFB4B4" roughness={0.44} />
      </mesh>

      <mesh position={[0, 0, 1.49]}>
        <circleGeometry args={[0.66, 40]} />
        <meshStandardMaterial color="#4D2E1B" roughness={0.55} />
      </mesh>

      {irisFibers.map((f, idx) => (
        <mesh
          key={idx}
          position={[f.x, f.y, 1.505]}
          rotation={[0, 0, f.rotZ]}
        >
          <boxGeometry args={[0.38, 0.042, 0.01]} />
          <meshStandardMaterial color={f.shade} roughness={0.5} />
        </mesh>
      ))}

      <mesh position={[0, 0, 1.52]}>
        <circleGeometry args={[0.25, 32]} />
        <meshStandardMaterial color="#121418" roughness={0.2} />
      </mesh>

      <mesh position={[0, 0, 1.24]} rotation={[Math.PI / 2, 0, 0]}>
        <sphereGeometry
          args={[0.84, 36, 36, 0, Math.PI * 2, 0, Math.PI * 0.44]}
        />
        <meshPhysicalMaterial
          color="#DCEEFF"
          transparent
          opacity={0.26}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.06}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, 0, 1.31]} rotation={[Math.PI / 2, 0, 0]}>
        <sphereGeometry
          args={[0.86, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.42]}
        />
        <meshPhysicalMaterial
          color="#93C5FD"
          transparent
          opacity={0.14 + trpa1Prog * 0.12}
          roughness={0.05}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>

      <mesh>
        <tubeGeometry args={[trigeminalCurves.mainBranch, 44, 0.055, 12, false]} />
        <meshStandardMaterial
          color="#E9C46A"
          emissive="#38BDF8"
          emissiveIntensity={nerveProg * 0.45}
          roughness={0.42}
        />
      </mesh>
      <mesh>
        <tubeGeometry args={[trigeminalCurves.lowerBranch, 28, 0.036, 10, false]} />
        <meshStandardMaterial
          color="#E9C46A"
          emissive="#38BDF8"
          emissiveIntensity={nerveProg * 0.4}
          roughness={0.42}
        />
      </mesh>
      <mesh>
        <tubeGeometry args={[trigeminalCurves.upperTwig, 24, 0.028, 10, false]} />
        <meshStandardMaterial
          color="#E9C46A"
          emissive="#38BDF8"
          emissiveIntensity={trpa1Prog * 0.45}
          roughness={0.42}
        />
      </mesh>

      {trpa1Nodes.map((pos, idx) => {
        const pulse =
          1 + Math.sin(frame * 0.16 + idx * 1.1) * 0.26 * trpa1Prog;
        return (
          <mesh key={idx} position={pos} scale={pulse}>
            <sphereGeometry args={[0.068, 14, 14]} />
            <meshStandardMaterial
              color={trpa1Prog > 0.2 ? "#38BDF8" : "#F5D08A"}
              emissive="#38BDF8"
              emissiveIntensity={trpa1Prog * 0.95}
              roughness={0.25}
            />
          </mesh>
        );
      })}

      {nerveProg > 0.02 &&
        pulsePoints.map((pt, idx) => (
          <mesh key={idx} position={pt}>
            <sphereGeometry args={[0.095, 14, 14]} />
            <meshStandardMaterial
              color="#7DD3FC"
              emissive="#38BDF8"
              emissiveIntensity={1.2}
              roughness={0.18}
            />
          </mesh>
        ))}

      {incomingMolecules.map((m, idx) => {
        const t = smootherStep((approachProg * 1.18 - idx * 0.06) / 0.72);
        const x = m.x0 + (m.tx - m.x0) * t;
        const y = m.y0 + (m.ty - m.y0) * t + Math.sin(frame * 0.05 + idx) * 0.05;
        const z = m.z0 + (m.tz - m.z0) * t;
        return (
          <group key={idx} position={[x, y, z]} rotation={[frame * 0.03, idx, 0]}>
            <mesh>
              <sphereGeometry args={[0.068, 12, 12]} />
              <meshStandardMaterial color="#EAB308" roughness={0.3} />
            </mesh>
            <mesh position={[0.075, 0.05, 0]}>
              <sphereGeometry args={[0.052, 12, 12]} />
              <meshStandardMaterial color="#EF4444" roughness={0.3} />
            </mesh>
            <mesh position={[-0.085, -0.02, 0]}>
              <sphereGeometry args={[0.054, 12, 12]} />
              <meshStandardMaterial color="#374151" roughness={0.35} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
