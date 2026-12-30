import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SCENES, clamp, smoothStep } from "../timeline";
import { SceneTextureBundle } from "./proceduralTextures";

interface SetaeForestProps {
  frame: number;
  visible: boolean;
  textures: SceneTextureBundle;
}

const mulberry32 = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

interface SetaRecord {
  x: number;
  y: number;
  z: number;
  scaleY: number;
  scaleXZ: number;
  tiltZ: number;
  yaw: number;
  phase: number;
}

const BRANCH_SPREADS = [
  { angZ: -0.45, angX: -0.22 },
  { angZ: -0.15, angX: 0.25 },
  { angZ: 0.22, angX: -0.18 },
  { angZ: 0.42, angX: 0.16 },
];

export const SetaeForestScene3D: React.FC<SetaeForestProps> = ({
  frame,
  visible,
  textures,
}) => {
  const shaftRef = useRef<THREE.InstancedMesh | null>(null);
  const tuftRef = useRef<THREE.InstancedMesh | null>(null);

  const shaftGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.1, 0.44, 0.02),
      new THREE.Vector3(0.32, 0.92, 0.04),
      new THREE.Vector3(0.58, 1.32, 0.05),
    ]);
    const geo = new THREE.TubeGeometry(curve, 14, 0.032, 8, false);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const t = clamp(y / 1.32, 0, 1);
      const center = curve.getPoint(t);
      const taper = 1.0 - t * 0.48;
      pos.setX(i, center.x + (pos.getX(i) - center.x) * taper);
      pos.setZ(i, center.z + (pos.getZ(i) - center.z) * taper);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const tuftGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.05, 0.14, 0.01),
      new THREE.Vector3(0.14, 0.28, 0.02),
    ]);
    const geo = new THREE.TubeGeometry(curve, 8, 0.015, 6, false);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const t = clamp(y / 0.28, 0, 1);
      const center = curve.getPoint(t);
      const flare = 0.72 + t * 0.55;
      pos.setX(i, center.x + (pos.getX(i) - center.x) * flare);
      pos.setZ(i, center.z + (pos.getZ(i) - center.z) * flare * 0.55);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const records = useMemo<SetaRecord[]>(() => {
    const rng = mulberry32(4140);
    const list: SetaRecord[] = [];
    const rows = 9;
    const cols = 15;
    for (let r = 0; r < rows; r++) {
      const rz = -2.6 + r * 0.64;
      const ridgeH = Math.sin((r / (rows - 1)) * Math.PI) * 0.16;
      for (let c = 0; c < cols; c++) {
        const cx = -2.9 + c * 0.42 + (r % 2) * 0.18 + (rng() - 0.5) * 0.1;
        const cz = rz + (rng() - 0.5) * 0.14;
        list.push({
          x: cx,
          y: 0.02 + ridgeH,
          z: cz,
          scaleY: 0.88 + rng() * 0.34,
          scaleXZ: 0.84 + rng() * 0.32,
          tiltZ: -0.16 + (rng() - 0.5) * 0.08,
          yaw: (rng() - 0.5) * 0.22,
          phase: rng() * Math.PI * 2,
        });
      }
    }
    return list;
  }, []);

  useEffect(() => {
    return () => {
      shaftGeo.dispose();
      tuftGeo.dispose();
    };
  }, [shaftGeo, tuftGeo]);

  useEffect(() => {
    if (!visible || !shaftRef.current || !tuftRef.current) return;
    const dummy = new THREE.Object3D();
    const enter = smoothStep((frame - SCENES.s4Start) / 48);
    const swayGlobal = Math.sin((frame - SCENES.s4Start) * 0.032) * 0.038;

    let tuftIdx = 0;
    for (let i = 0; i < records.length; i++) {
      const rec = records[i];
      const sway = swayGlobal + Math.sin(frame * 0.04 + rec.phase) * 0.018;
      const hScale = rec.scaleY * (0.42 + 0.58 * enter);
      const rotZ = rec.tiltZ + sway;

      dummy.position.set(rec.x, rec.y, rec.z);
      dummy.rotation.set(0, rec.yaw, rotZ);
      dummy.scale.set(rec.scaleXZ, hScale, rec.scaleXZ);
      dummy.updateMatrix();
      shaftRef.current.setMatrixAt(i, dummy.matrix);

      const tipLocalX = 0.56 * rec.scaleXZ;
      const tipLocalY = 1.29 * hScale;
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);
      const wx = rec.x + (tipLocalX * cosZ - tipLocalY * sinZ);
      const wy = rec.y + (tipLocalX * sinZ + tipLocalY * cosZ);

      for (let b = 0; b < BRANCH_SPREADS.length; b++) {
        const sp = BRANCH_SPREADS[b];
        dummy.position.set(wx, wy, rec.z + 0.04);
        dummy.rotation.set(sp.angX, rec.yaw, rotZ + sp.angZ);
        dummy.scale.set(rec.scaleXZ * 0.9, hScale * 0.85, rec.scaleXZ * 0.9);
        dummy.updateMatrix();
        tuftRef.current.setMatrixAt(tuftIdx++, dummy.matrix);
      }
    }
    shaftRef.current.instanceMatrix.needsUpdate = true;
    tuftRef.current.instanceMatrix.needsUpdate = true;
  }, [frame, visible, records]);

  if (!visible) return null;

  return (
    <group visible={visible}>
      {[0, 1, 2, 3, 4].map((idx) => (
        <mesh
          key={idx}
          position={[0, -0.18 + Math.sin((idx / 4) * Math.PI) * 0.08, -2.4 + idx * 1.2]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.48, 0.54, 8.8, 20]} />
          <meshStandardMaterial
            map={textures.skinColor}
            bumpMap={textures.skinBump}
            bumpScale={0.03}
            roughness={0.88}
            metalness={0.03}
            color="#4C483B"
          />
        </mesh>
      ))}

      <instancedMesh
        ref={shaftRef}
        args={[shaftGeo, undefined, records.length]}
        castShadow
      >
        <meshStandardMaterial
          map={textures.keratinColor}
          bumpMap={textures.keratinBump}
          bumpScale={0.025}
          roughness={0.56}
          metalness={0.06}
          color="#C79248"
        />
      </instancedMesh>

      <instancedMesh
        ref={tuftRef}
        args={[tuftGeo, undefined, records.length * BRANCH_SPREADS.length]}
      >
        <meshStandardMaterial
          roughness={0.46}
          metalness={0.08}
          color="#E6C27D"
        />
      </instancedMesh>
    </group>
  );
};
