import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { PALETTE, SCENES, lerp, smootherStep } from "../timeline";
import { SkinLayersBase } from "./SkinLayersBase";

const BACTERIA_COUNT = 16;
const SIGNAL_COUNT = 22;

export const Inflammation3D: React.FC<{ frame: number }> = ({ frame }) => {
  const localF = Math.max(0, frame - SCENES.s3Start);
  const dur = SCENES.s3End - SCENES.s3Start;
  const raw = Math.min(1, localF / dur);

  const immuneMove = smootherStep(raw / 0.65);
  const clearProgress = smootherStep((raw - 0.25) / 0.65);
  const scabProgress = smootherStep((raw - 0.35) / 0.52);

  const bacRef = useRef<THREE.InstancedMesh>(null);
  const sigRef = useRef<THREE.InstancedMesh>(null);

  const bacGeo = useMemo(() => new THREE.CapsuleGeometry(0.036, 0.09, 6, 12), []);
  const sigGeo = useMemo(() => new THREE.SphereGeometry(0.03, 10, 10), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const neutrophils = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        start: [-1.1 + i * 0.32, -0.58, 0.42 + (i % 2) * 0.14] as [number, number, number],
        end: [
          -0.48 + (i % 4) * 0.32,
          0.18 + Math.floor(i / 4) * 0.32,
          0.35 + (i % 3) * 0.14,
        ] as [number, number, number],
        phase: i * 0.9,
      })),
    []
  );

  const macrophages = useMemo(
    () =>
      Array.from({ length: 4 }, (_, i) => ({
        start: [-0.95 + i * 0.65, -0.82, 0.5] as [number, number, number],
        end: [-0.42 + i * 0.28, -0.08 + (i % 2) * 0.26, 0.56] as [number, number, number],
        phase: i * 1.4,
      })),
    []
  );

  useEffect(() => {
    if (bacRef.current) {
      for (let i = 0; i < BACTERIA_COUNT; i++) {
        const bx = -0.44 + (i % 4) * 0.28 + Math.sin(localF * 0.06 + i) * 0.04;
        const by = 0.24 + Math.floor(i / 4) * 0.18 + Math.cos(localF * 0.05 + i) * 0.03;
        const bz = 0.36 + (i % 3) * 0.16;
        const life = Math.max(0.001, 1 - smootherStep((clearProgress * 1.35 - (i / BACTERIA_COUNT) * 0.5) / 0.7));
        dummy.position.set(bx, by, bz);
        dummy.rotation.set(i * 0.8 + localF * 0.04, i * 0.5, i * 1.2);
        dummy.scale.setScalar(life);
        dummy.updateMatrix();
        bacRef.current.setMatrixAt(i, dummy.matrix);
      }
      bacRef.current.instanceMatrix.needsUpdate = true;
    }

    if (sigRef.current) {
      for (let i = 0; i < SIGNAL_COUNT; i++) {
        const t = ((localF * 0.015 + i / SIGNAL_COUNT) % 1 + 1) % 1;
        const sx = Math.sin(i * 2.4) * 0.65;
        const sy = lerp(0.18, -0.78, t);
        const sz = 0.45 + Math.cos(i * 1.9) * 0.22;
        const s = Math.sin(t * Math.PI) * immuneMove;
        dummy.position.set(sx, sy, sz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(Math.max(0.001, s));
        dummy.updateMatrix();
        sigRef.current.setMatrixAt(i, dummy.matrix);
      }
      sigRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [localF, clearProgress, immuneMove, dummy]);

  return (
    <group>
      <SkinLayersBase woundGap={0.92} granulationFill={0.22} />

      <mesh position={[0, -0.56, 0.28]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 6.2, 20, 1, true]} />
        <meshStandardMaterial
          color={PALETTE.vesselRed}
          roughness={0.44}
          metalness={0.05}
          transparent
          opacity={0.72}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {neutrophils.map((n, idx) => {
        const wobbleX = Math.sin(localF * 0.07 + n.phase) * 0.04;
        const wobbleY = Math.cos(localF * 0.06 + n.phase) * 0.04;
        return (
          <group
            key={idx}
            position={[
              lerp(n.start[0], n.end[0], immuneMove) + wobbleX,
              lerp(n.start[1], n.end[1], immuneMove) + wobbleY,
              lerp(n.start[2], n.end[2], immuneMove),
            ]}
          >
            <mesh>
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshStandardMaterial
                color={PALETTE.immuneBlue}
                roughness={0.35}
                metalness={0.05}
                transparent
                opacity={0.72}
                depthWrite={false}
              />
            </mesh>
            <mesh position={[-0.035, 0.02, 0.01]}>
              <sphereGeometry args={[0.045, 10, 10]} />
              <meshStandardMaterial color={PALETTE.immuneCore} roughness={0.5} />
            </mesh>
            <mesh position={[0.035, -0.015, 0.01]}>
              <sphereGeometry args={[0.042, 10, 10]} />
              <meshStandardMaterial color={PALETTE.immuneCore} roughness={0.5} />
            </mesh>
            <mesh position={[0.0, 0.035, -0.01]}>
              <sphereGeometry args={[0.038, 10, 10]} />
              <meshStandardMaterial color={PALETTE.immuneCore} roughness={0.5} />
            </mesh>
          </group>
        );
      })}

      {macrophages.map((m, idx) => {
        const p = smootherStep((raw - 0.12) / 0.62);
        const pulse = 1 + Math.sin(localF * 0.08 + m.phase) * 0.06;
        return (
          <group
            key={idx}
            position={[
              lerp(m.start[0], m.end[0], p),
              lerp(m.start[1], m.end[1], p),
              lerp(m.start[2], m.end[2], p),
            ]}
            scale={[pulse * 1.18, pulse * 0.92, pulse]}
          >
            <mesh>
              <icosahedronGeometry args={[0.17, 2]} />
              <meshStandardMaterial
                color={PALETTE.macrophageTeal}
                roughness={0.52}
                metalness={0.04}
              />
            </mesh>
          </group>
        );
      })}

      <instancedMesh ref={bacRef} args={[bacGeo, undefined, BACTERIA_COUNT]}>
        <meshStandardMaterial color="#84CC16" roughness={0.55} metalness={0.05} />
      </instancedMesh>

      <instancedMesh ref={sigRef} args={[sigGeo, undefined, SIGNAL_COUNT]}>
        <meshStandardMaterial color={PALETTE.accentGold} roughness={0.35} />
      </instancedMesh>

      <group
        position={[0, 1.18, 0.14]}
        scale={[
          lerp(0.25, 1.0, scabProgress),
          lerp(0.12, 1.0, scabProgress),
          lerp(0.4, 1.0, scabProgress),
        ]}
        visible={scabProgress > 0.02}
      >
        <mesh scale={[1.38, 0.34, 1.18]}>
          <dodecahedronGeometry args={[0.64, 1]} />
          <meshStandardMaterial
            color={PALETTE.scabDark}
            roughness={0.92}
            metalness={0.02}
          />
        </mesh>
      </group>
    </group>
  );
};
