import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { PALETTE, SCENES, lerp, posMod, smootherStep } from "../timeline";
import { SkinLayersBase } from "./SkinLayersBase";

const RBC_COUNT = 42;
const PLATELET_COUNT = 34;

export const Hemostasis3D: React.FC<{ frame: number }> = ({ frame }) => {
  const localF = Math.max(0, frame - SCENES.s2Start);
  const dur = SCENES.s2End - SCENES.s2Start;
  const raw = Math.min(1, localF / dur);

  const constrict = smootherStep(raw / 0.32);
  const plugProgress = smootherStep((raw - 0.18) / 0.42);
  const fibrinProgress = smootherStep((raw - 0.5) / 0.42);

  const vesselScaleY = lerp(1.0, 0.72, constrict);

  const rbcRef = useRef<THREE.InstancedMesh>(null);
  const platRef = useRef<THREE.InstancedMesh>(null);

  const rbcCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-3.3, -0.58, 0.28),
        new THREE.Vector3(-1.4, -0.52, 0.32),
        new THREE.Vector3(0.0, -0.42, 0.36),
        new THREE.Vector3(1.4, -0.52, 0.32),
        new THREE.Vector3(3.3, -0.58, 0.28),
      ]),
    []
  );

  const rbcGeo = useMemo(() => {
    const geo = new THREE.TorusGeometry(0.085, 0.038, 10, 20);
    geo.scale(1, 1, 0.65);
    return geo;
  }, []);

  const plateletGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(0.068, 1);
    geo.scale(1.25, 0.52, 1.0);
    return geo;
  }, []);

  const fibrinCurves = useMemo(() => {
    const list: THREE.TubeGeometry[] = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const x1 = -0.62 + (i % 5) * 0.14;
      const x2 = 0.62 - ((i * 2) % 5) * 0.14;
      const y1 = -0.18 + Math.sin(a) * 0.34;
      const y2 = 0.34 + Math.cos(a * 1.3) * 0.26;
      const z1 = 0.22 + Math.cos(a) * 0.28;
      const z2 = 0.46 + Math.sin(a) * 0.22;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x1, y1, z1),
        new THREE.Vector3((x1 + x2) * 0.3, (y1 + y2) * 0.55 + 0.1, (z1 + z2) * 0.5 + 0.16),
        new THREE.Vector3(x2, y2, z2),
      ]);
      list.push(new THREE.TubeGeometry(curve, 16, 0.015, 6, false));
    }
    return list;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (rbcRef.current) {
      for (let i = 0; i < RBC_COUNT; i++) {
        const seed = i * 1.73;
        const speed = 0.0042 + (i % 5) * 0.0005;
        const u = posMod(i / RBC_COUNT + localF * speed);
        const pt = rbcCurve.getPointAt(u);
        const radialY = Math.sin(seed * 3.1) * 0.14 * vesselScaleY;
        const radialZ = Math.cos(seed * 2.3) * 0.12 * vesselScaleY;
        let escapeY = 0;
        if (i % 6 === 0 && u > 0.38 && u < 0.62 && plugProgress < 0.85) {
          const leak = Math.sin(((u - 0.38) / 0.24) * Math.PI);
          escapeY = leak * 0.72 * (1 - plugProgress * 0.92);
        }
        dummy.position.set(pt.x, pt.y + radialY + escapeY, pt.z + radialZ);
        dummy.rotation.set(localF * 0.04 + seed, localF * 0.03 + seed, seed);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        rbcRef.current.setMatrixAt(i, dummy.matrix);
      }
      rbcRef.current.instanceMatrix.needsUpdate = true;
    }

    if (platRef.current) {
      for (let i = 0; i < PLATELET_COUNT; i++) {
        const angle = (i / PLATELET_COUNT) * Math.PI * 2;
        const ring = 0.12 + (i % 4) * 0.13;
        const targetX = Math.cos(angle * 2.1) * ring * 1.35;
        const targetY = -0.02 + Math.sin(angle * 1.7) * 0.28 + (i % 3) * 0.12;
        const targetZ = 0.38 + Math.cos(angle * 1.3) * 0.18;

        const startX = -2.4 + (i % 8) * 0.32;
        const startY = -0.54 + Math.sin(i) * 0.12;
        const startZ = 0.34;

        const p = smootherStep((plugProgress * 1.25 - (i / PLATELET_COUNT) * 0.35) / 0.85);
        dummy.position.set(
          lerp(startX, targetX, p),
          lerp(startY, targetY, p),
          lerp(startZ, targetZ, p)
        );
        dummy.rotation.set(i * 0.7 + localF * 0.015, i * 1.1, i * 0.4);
        const s = lerp(0.7, 1.15, p);
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        platRef.current.setMatrixAt(i, dummy.matrix);
      }
      platRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [localF, rbcCurve, vesselScaleY, plugProgress, dummy]);

  return (
    <group>
      <SkinLayersBase woundGap={1} granulationFill={0} />

      <group position={[0, -0.52, 0.32]} scale={[1, vesselScaleY, vesselScaleY]}>
        <mesh position={[-1.95, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.26, 0.28, 2.75, 22, 1, true]} />
          <meshStandardMaterial
            color={PALETTE.vesselRed}
            roughness={0.42}
            metalness={0.06}
            transparent
            opacity={0.78}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[1.95, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.28, 0.26, 2.75, 22, 1, true]} />
          <meshStandardMaterial
            color={PALETTE.vesselRed}
            roughness={0.42}
            metalness={0.06}
            transparent
            opacity={0.78}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <instancedMesh ref={rbcRef} args={[rbcGeo, undefined, RBC_COUNT]}>
        <meshStandardMaterial
          color={PALETTE.bloodBright}
          roughness={0.34}
          metalness={0.08}
        />
      </instancedMesh>

      <instancedMesh ref={platRef} args={[plateletGeo, undefined, PLATELET_COUNT]}>
        <meshStandardMaterial
          color={PALETTE.plateletCream}
          roughness={0.5}
          metalness={0.05}
        />
      </instancedMesh>

      {fibrinProgress > 0.01 ? (
        <group scale={[1, lerp(0.1, 1, fibrinProgress), 1]}>
          {fibrinCurves.map((geo, idx) => {
            const strandReveal = smootherStep(
              (fibrinProgress * 1.3 - (idx / fibrinCurves.length) * 0.45) / 0.75
            );
            return (
              <mesh
                key={idx}
                geometry={geo}
                visible={strandReveal > 0.02}
                scale={[strandReveal, strandReveal, strandReveal]}
              >
                <meshStandardMaterial
                  color={PALETTE.fibrinGold}
                  roughness={0.38}
                  metalness={0.12}
                />
              </mesh>
            );
          })}
        </group>
      ) : null}
    </group>
  );
};
