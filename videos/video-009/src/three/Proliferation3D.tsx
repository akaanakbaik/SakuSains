import React, { useMemo } from "react";
import * as THREE from "three";
import { PALETTE, SCENES, lerp, smootherStep } from "../timeline";
import { SkinLayersBase } from "./SkinLayersBase";

export const Proliferation3D: React.FC<{ frame: number }> = ({ frame }) => {
  const localF = Math.max(0, frame - SCENES.s4Start);
  const dur = SCENES.s4End - SCENES.s4Start;
  const raw = Math.min(1, localF / dur);

  const collagenGrow = smootherStep(raw / 0.55);
  const vesselGrow = smootherStep((raw - 0.12) / 0.52);
  const keratoClose = smootherStep((raw - 0.24) / 0.58);
  const remodelAlign = smootherStep((raw - 0.62) / 0.34);
  const scabLift = smootherStep((raw - 0.72) / 0.25);

  const collagenGeos = useMemo(() => {
    const geos: THREE.TubeGeometry[] = [];
    for (let i = 0; i < 20; i++) {
      const y = -0.52 + (i / 19) * 1.04;
      const z = 0.25 + (i % 4) * 0.14;
      const waviness = (i % 2 === 0 ? 1 : -1) * 0.15;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.88, y, z),
        new THREE.Vector3(-0.28, y + waviness, z + 0.08),
        new THREE.Vector3(0.32, y - waviness * 0.7, z + 0.04),
        new THREE.Vector3(0.88, y, z),
      ]);
      geos.push(new THREE.TubeGeometry(curve, 18, 0.026, 6, false));
    }
    return geos;
  }, []);

  const sproutGeos = useMemo(() => {
    const branches = [
      [
        new THREE.Vector3(-0.68, -0.62, 0.56),
        new THREE.Vector3(-0.52, -0.18, 0.64),
        new THREE.Vector3(-0.32, 0.28, 0.68),
      ],
      [
        new THREE.Vector3(-0.16, -0.62, 0.54),
        new THREE.Vector3(-0.06, -0.1, 0.66),
        new THREE.Vector3(0.06, 0.34, 0.7),
      ],
      [
        new THREE.Vector3(0.38, -0.62, 0.56),
        new THREE.Vector3(0.28, -0.15, 0.64),
        new THREE.Vector3(0.16, 0.28, 0.68),
      ],
      [
        new THREE.Vector3(0.76, -0.62, 0.54),
        new THREE.Vector3(0.6, -0.22, 0.62),
        new THREE.Vector3(0.42, 0.22, 0.66),
      ],
    ];
    return branches.map(
      (pts) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.048, 8, false)
    );
  }, []);

  const fibroblasts = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        x: -0.58 + (i % 5) * 0.29,
        y: -0.32 + Math.floor(i / 5) * 0.44,
        z: 0.76 + (i % 3) * 0.08,
        rotZ: ((i % 3) - 1) * 0.35,
      })),
    []
  );

  return (
    <group>
      <SkinLayersBase
        woundGap={lerp(0.88, 0.04, keratoClose)}
        granulationFill={lerp(0.35, 0.96, collagenGrow)}
      />

      <mesh position={[0, -0.62, 0.32]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.24, 0.24, 6.2, 20, 1, true]} />
        <meshStandardMaterial
          color={PALETTE.vesselRed}
          roughness={0.44}
          metalness={0.05}
          transparent
          opacity={0.76}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {sproutGeos.map((geo, idx) => (
        <mesh
          key={idx}
          geometry={geo}
          position={[0, lerp(-0.35, 0, vesselGrow), 0]}
          scale={[1, Math.max(0.01, vesselGrow), 1]}
          visible={vesselGrow > 0.02}
        >
          <meshStandardMaterial
            color={PALETTE.bloodBright}
            roughness={0.4}
            metalness={0.06}
          />
        </mesh>
      ))}

      {collagenGeos.map((geo, idx) => {
        const s = smootherStep((collagenGrow * 1.25 - (idx / collagenGeos.length) * 0.4) / 0.8);
        return (
          <mesh
            key={idx}
            geometry={geo}
            visible={s > 0.02}
            scale={[
              s,
              lerp(1.0, 0.62, remodelAlign) * s,
              lerp(1.0, 1.35, remodelAlign) * s,
            ]}
          >
            <meshStandardMaterial
              color={remodelAlign > 0.4 ? "#F5D08A" : PALETTE.collagenWarm}
              roughness={0.46}
              metalness={0.08}
            />
          </mesh>
        );
      })}

      {fibroblasts.map((f, idx) => (
        <mesh
          key={idx}
          position={[
            f.x + Math.sin(localF * 0.05 + idx) * 0.035,
            f.y + Math.cos(localF * 0.04 + idx) * 0.025,
            f.z,
          ]}
          rotation={[0, 0, lerp(f.rotZ, 0, remodelAlign)]}
          scale={[1.85, 0.48, 0.65]}
        >
          <sphereGeometry args={[0.11, 14, 14]} />
          <meshStandardMaterial
            color={PALETTE.fibroblastCoral}
            roughness={0.48}
            metalness={0.05}
          />
        </mesh>
      ))}

      {Array.from({ length: 8 }, (_, i) => {
        const t = i / 7;
        const leftX = lerp(-0.92, -0.06, t * keratoClose);
        const rightX = lerp(0.92, 0.06, t * keratoClose);
        return (
          <React.Fragment key={i}>
            <mesh position={[leftX, 0.88, 0.44 + (i % 2) * 0.16]} scale={[1.15, 0.72, 0.9]}>
              <sphereGeometry args={[0.14, 14, 14]} />
              <meshStandardMaterial color={PALETTE.epidermis} roughness={0.58} />
            </mesh>
            <mesh position={[rightX, 0.88, 0.44 + ((i + 1) % 2) * 0.16]} scale={[1.15, 0.72, 0.9]}>
              <sphereGeometry args={[0.14, 14, 14]} />
              <meshStandardMaterial color={PALETTE.epidermis} roughness={0.58} />
            </mesh>
          </React.Fragment>
        );
      })}

      <group
        position={[0, lerp(1.22, 1.85, scabLift), 0.18]}
        scale={[
          lerp(1.0, 0.82, scabLift),
          lerp(1.0, 0.45, scabLift),
          lerp(1.0, 0.82, scabLift),
        ]}
        visible={scabLift < 0.96}
      >
        <mesh scale={[1.36, 0.32, 1.15]}>
          <dodecahedronGeometry args={[0.64, 1]} />
          <meshStandardMaterial
            color={PALETTE.scabDark}
            roughness={0.92}
            transparent
            opacity={1 - scabLift}
          />
        </mesh>
      </group>
    </group>
  );
};
