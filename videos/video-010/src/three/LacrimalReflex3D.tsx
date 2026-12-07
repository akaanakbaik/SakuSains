import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES, clamp, posMod, smootherStep } from "../timeline";

interface LacrimalReflex3DProps {
  frame: number;
  visible: boolean;
}

export const LacrimalReflex3D: React.FC<LacrimalReflex3DProps> = ({
  frame,
  visible,
}) => {
  const local = clamp(
    (frame - SCENES.s5Start) / (SCENES.s5End - SCENES.s5Start),
    0,
    1
  );

  const signalProg = smootherStep(local / 0.35);
  const tearFlowProg = smootherStep((local - 0.18) / 0.78);

  const facialNerveCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(2.85, 0.45, -1.85),
        new THREE.Vector3(2.25, 0.92, -0.75),
        new THREE.Vector3(1.68, 1.28, 0.18),
        new THREE.Vector3(1.22, 1.32, 0.72),
      ]),
    []
  );

  const tearStreams = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        lane: i % 4,
        phase: (i / 16) * 1.0,
        size: 0.065 + (i % 3) * 0.022,
      })),
    []
  );

  const glandLobes = useMemo<Array<[number, number, number, number]>>(
    () => [
      [0, 0, 0, 0.3],
      [0.24, 0.1, -0.06, 0.24],
      [-0.22, 0.12, 0.08, 0.23],
      [0.14, -0.18, 0.12, 0.22],
      [-0.14, -0.16, 0.14, 0.21],
    ],
    []
  );

  const facialPulses = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i < 4; i++) {
      const u = posMod(signalProg * 1.6 - i * 0.22, 1);
      const p = facialNerveCurve.getPointAt(u);
      pts.push([p.x, p.y, p.z]);
    }
    return pts;
  }, [signalProg, facialNerveCurve]);

  const glandPulse = 1 + Math.sin(frame * 0.14) * 0.06 * tearFlowProg;

  return (
    <group visible={visible} position={[-0.15, -0.05, 0]}>
      <mesh>
        <sphereGeometry args={[1.48, 40, 40]} />
        <meshPhysicalMaterial
          color="#F3EDE6"
          roughness={0.32}
          clearcoat={0.34}
          clearcoatRoughness={0.22}
        />
      </mesh>

      <mesh position={[0, 0, 1.45]}>
        <torusGeometry args={[0.69, 0.055, 14, 48]} />
        <meshStandardMaterial color="#DFB4B4" roughness={0.44} />
      </mesh>

      <mesh position={[0, 0, 1.49]}>
        <circleGeometry args={[0.66, 40]} />
        <meshStandardMaterial color="#5B3620" roughness={0.5} />
      </mesh>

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
          roughness={0.07}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, 0, 1.32]} rotation={[Math.PI / 2, 0, 0]}>
        <sphereGeometry
          args={[0.88, 36, 36, 0, Math.PI * 2, 0, Math.PI * 0.46]}
        />
        <meshPhysicalMaterial
          color="#93C5FD"
          transparent
          opacity={0.16 + tearFlowProg * 0.24}
          roughness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.05}
          depthWrite={false}
        />
      </mesh>

      <mesh>
        <tubeGeometry args={[facialNerveCurve, 36, 0.046, 12, false]} />
        <meshStandardMaterial
          color="#F5D08A"
          emissive="#2DD4BF"
          emissiveIntensity={signalProg * 0.5}
          roughness={0.4}
        />
      </mesh>

      {facialPulses.map((pt, idx) => (
        <mesh key={idx} position={pt}>
          <sphereGeometry args={[0.085, 14, 14]} />
          <meshStandardMaterial
            color="#5EEAD4"
            emissive="#2DD4BF"
            emissiveIntensity={1.15}
            roughness={0.2}
          />
        </mesh>
      ))}

      <group position={[1.08, 1.24, 0.78]} scale={glandPulse}>
        {glandLobes.map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[r, 18, 18]} />
            <meshPhysicalMaterial
              color="#E08E9B"
              roughness={0.38}
              clearcoat={0.28}
              clearcoatRoughness={0.32}
            />
          </mesh>
        ))}
      </group>

      {tearStreams.map((drop, idx) => {
        const u = posMod(tearFlowProg * 1.35 + drop.phase, 1);
        const startX = 0.88 - drop.lane * 0.14;
        const startY = 1.05;
        const x = startX - u * (1.25 + drop.lane * 0.15);
        const y = startY - u * 2.15;
        const radial = Math.sqrt(Math.max(0, 1.56 * 1.56 - x * x * 0.5 - y * y * 0.4));
        const z = radial + 0.14;
        const visScale =
          tearFlowProg > 0.04
            ? drop.size * Math.sin(u * Math.PI) * (0.65 + tearFlowProg * 0.55)
            : 0.001;
        return (
          <mesh key={idx} position={[x, y, z]} scale={[visScale, visScale * 1.45, visScale]}>
            <sphereGeometry args={[1, 14, 14]} />
            <meshPhysicalMaterial
              color="#BAE6FD"
              transparent
              opacity={0.76}
              roughness={0.06}
              clearcoat={1}
              depthWrite={false}
            />
          </mesh>
        );
      })}

      {[0, 1, 2, 3].map((idx) => {
        const wash = smootherStep((tearFlowProg - 0.12 - idx * 0.08) / 0.62);
        const x = -0.15 + idx * 0.18 - wash * 1.1;
        const y = 0.18 - idx * 0.16 - wash * 1.45;
        const z = 1.68 + wash * 0.22;
        return (
          <mesh key={idx} position={[x, y, z]} scale={1 - wash * 0.75}>
            <sphereGeometry args={[0.058, 12, 12]} />
            <meshStandardMaterial color="#EAB308" roughness={0.35} />
          </mesh>
        );
      })}
    </group>
  );
};
