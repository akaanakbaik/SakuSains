import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SceneMaterials } from "./MaterialsLibrary";
import {
  PALETTE,
  SHOTS,
  gyralFoldField,
  lerp,
  smootherStep,
} from "../timeline";

interface BrainAnatomy3DProps {
  frame: number;
  materials: SceneMaterials;
  showcaseMode?: boolean;
}

function buildHemisphereGeometry(side: -1 | 1): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(1.0, 68, 52);
  const pos = geom.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    const nx = x / len;
    const ny = y / len;
    const nz = z / len;

    let rx = side * nx < 0 ? nx * 0.06 : nx * 0.86;
    let ry = ny * 0.82;
    let rz = nz * 1.16;

    if (ny < -0.08) {
      ry *= 0.72;
    }

    const frontalTaper = nz > 0.25 ? 1 - (nz - 0.25) * 0.14 : 1;
    rx *= frontalTaper;

    const temporalBulge =
      side * nx > 0.15 && ny < 0.1 && ny > -0.65 && nz > -0.35 && nz < 0.48
        ? Math.exp(-Math.pow((ny + 0.25) / 0.27, 2)) *
          Math.exp(-Math.pow((nz - 0.06) / 0.35, 2)) *
          0.19
        : 0;
    rx += side * temporalBulge;
    ry -= temporalBulge * 0.26;

    const sylvianGroove =
      side * nx > 0.32 &&
      Math.abs(ny - 0.01 + nz * 0.18) < 0.15 &&
      nz > -0.22 &&
      nz < 0.52
        ? Math.exp(-Math.pow((ny - 0.01 + nz * 0.18) / 0.07, 2)) * 0.09
        : 0;
    rx -= side * sylvianGroove;

    const fold = gyralFoldField(nx * 1.45 + side * 0.65, ny * 1.45, nz * 1.45);
    const smoothGroove = Math.pow(fold, 1.5);
    const medialMask = side * nx < -0.02 ? 0.18 : 1.0;
    const disp = (smoothGroove - 0.45) * 0.082 * medialMask;

    rx += nx * disp;
    ry += ny * disp;
    rz += nz * disp;

    pos.setXYZ(i, rx + side * 0.035, ry + 0.16, rz);

    colors[i * 3] = 0.84;
    colors[i * 3 + 1] = 0.54;
    colors[i * 3 + 2] = 0.51;
  }

  geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  return geom;
}

function updateHemisphereColors(
  geom: THREE.BufferGeometry,
  frame: number,
  showcaseMode: boolean
): void {
  const pos = geom.attributes.position;
  const colAttr = geom.attributes.color as THREE.BufferAttribute;

  const remTransition = showcaseMode ? 0.78 : smootherStep(255, 315, frame);
  const posteriorGlow = showcaseMode
    ? 0.45
    : smootherStep(305, 365, frame) * (1 - smootherStep(500, 560, frame) * 0.35);
  const logicContrast = showcaseMode ? 0.45 : smootherStep(895, 955, frame);

  const baseR = 0.86;
  const baseG = 0.56;
  const baseB = 0.53;

  const sulcusR = 0.42;
  const sulcusG = 0.2;
  const sulcusB = 0.24;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const fold = gyralFoldField(x * 1.65, y * 1.65, z * 1.4);
    const ridgeFactor = Math.pow(fold, 1.45);

    let r = lerp(sulcusR, baseR, ridgeFactor);
    let g = lerp(sulcusG, baseG, ridgeFactor);
    let b = lerp(sulcusB, baseB, ridgeFactor);

    const slowWave = 0.5 + 0.5 * Math.sin(z * 2.4 - frame * 0.08 + y * 1.4);
    const fastWave =
      0.5 +
      0.5 *
        Math.sin(x * 5.8 + z * 5.2 - frame * 0.26) *
        Math.cos(y * 4.9 + frame * 0.19);

    const nremTint = (1 - remTransition) * slowWave * 0.2;
    r = lerp(r, 0.46, nremTint);
    g = lerp(g, 0.6, nremTint);
    b = lerp(b, 0.86, nremTint);

    const remEnergy = remTransition * fastWave * 0.25 * ridgeFactor;
    r += remEnergy * 0.3;
    g += remEnergy * 0.22;
    b += remEnergy * 0.05;

    const posteriorMask =
      smootherStep(-0.02, -0.68, z) * smootherStep(-0.45, 0.32, y);
    const hotStrength =
      posteriorMask *
      posteriorGlow *
      (0.68 + 0.32 * Math.sin(frame * 0.22 - z * 4.0));
    r = lerp(r, 0.99, hotStrength * 0.82);
    g = lerp(g, 0.79, hotStrength * 0.82);
    b = lerp(b, 0.3, hotStrength * 0.82);

    if (logicContrast > 0.01) {
      const prefrontalMask =
        smootherStep(0.28, 0.9, z) * smootherStep(-0.2, 0.58, y);
      const activeVisualMask =
        smootherStep(-0.12, -0.82, z) *
        (0.72 + 0.28 * Math.sin(frame * 0.24 + x * 3));

      r = lerp(r, 0.19, prefrontalMask * logicContrast * 0.86);
      g = lerp(g, 0.39, prefrontalMask * logicContrast * 0.86);
      b = lerp(b, 0.54, prefrontalMask * logicContrast * 0.86);

      r = lerp(r, 0.99, activeVisualMask * logicContrast * 0.72);
      g = lerp(g, 0.74, activeVisualMask * logicContrast * 0.72);
      b = lerp(b, 0.28, activeVisualMask * logicContrast * 0.72);
    }

    colAttr.setXYZ(i, r, g, b);
  }

  colAttr.needsUpdate = true;
}

export const BrainAnatomy3D: React.FC<BrainAnatomy3DProps> = ({
  frame,
  materials,
  showcaseMode = false,
}) => {
  const atoniaPulsesRef = useRef<THREE.InstancedMesh>(null);

  const leftGeom = useMemo(() => buildHemisphereGeometry(-1), []);
  const rightGeom = useMemo(() => buildHemisphereGeometry(1), []);

  const cerebellumGeom = useMemo(() => {
    const g = new THREE.SphereGeometry(0.42, 48, 36);
    g.scale(1.18, 0.7, 0.84);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      const folia = Math.sin(y * 46.0) * 0.014;
      p.setX(i, p.getX(i) + folia);
      p.setZ(i, p.getZ(i) + folia);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  const hippoCurves = useMemo(() => {
    return [-1, 1].map((side) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.2, 0.16, -0.34),
        new THREE.Vector3(side * 0.32, 0.02, -0.18),
        new THREE.Vector3(side * 0.3, -0.14, 0.06),
        new THREE.Vector3(side * 0.21, -0.2, 0.26),
      ]);
      return new THREE.TubeGeometry(curve, 36, 0.062, 18, false);
    });
  }, []);

  useEffect(() => {
    updateHemisphereColors(leftGeom, frame, showcaseMode);
    updateHemisphereColors(rightGeom, frame, showcaseMode);
  }, [frame, leftGeom, rightGeom, showcaseMode]);

  const cutawayReveal = showcaseMode ? 0.22 : smootherStep(905, 950, frame);
  const cortexOpacity = lerp(1.0, 0.38, cutawayReveal);
  const cortexTransparent = cortexOpacity < 0.99;

  const atoniaActive = showcaseMode
    ? 0
    : smootherStep(535, 580, frame) * (1 - smootherStep(790, 815, frame));

  useEffect(() => {
    const mesh = atoniaPulsesRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 8; i++) {
      const prog = (frame * 0.024 + i * 0.125) % 1.0;
      const y = lerp(-0.56, -1.86, prog);
      const z = lerp(-0.14, -0.26, prog);
      const s = atoniaActive * (0.095 + Math.sin(prog * Math.PI) * 0.035);
      dummy.position.set(0, y, z);
      dummy.rotation.set(Math.PI / 2, 0, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [atoniaActive, frame]);

  const gentleFloatY = Math.sin(frame * 0.04) * 0.035;
  const showcaseRotY = showcaseMode ? frame * 0.012 - 0.75 : 0;

  return (
    <group
      position={
        showcaseMode
          ? [-0.04, 0.72 + gentleFloatY, -0.1]
          : [0, 0.12 + gentleFloatY, 0]
      }
      rotation={[0, showcaseRotY, 0]}
      scale={showcaseMode ? 0.48 : 1.02}
    >
      <mesh position={[0, 0.12, 0.02]} scale={[0.42, 0.28, 0.72]}>
        <sphereGeometry args={[0.62, 24, 18]} />
        <meshLambertMaterial
          color="#E5BFB5"
          transparent={cortexTransparent}
          opacity={cortexOpacity}
          depthWrite={!cortexTransparent}
        />
      </mesh>

      <mesh geometry={leftGeom}>
        <meshPhongMaterial
          vertexColors
          shininess={32}
          specular="#5E3A3A"
          transparent={cortexTransparent}
          opacity={cortexOpacity}
          depthWrite={!cortexTransparent}
        />
      </mesh>

      <mesh geometry={rightGeom}>
        <meshPhongMaterial
          vertexColors
          shininess={32}
          specular="#5E3A3A"
          transparent={cortexTransparent}
          opacity={cortexOpacity}
          depthWrite={!cortexTransparent}
        />
      </mesh>

      <mesh position={[-0.24, -0.44, -0.62]} geometry={cerebellumGeom}>
        <primitive object={materials.cerebellum} attach="material" />
      </mesh>
      <mesh position={[0.24, -0.44, -0.62]} geometry={cerebellumGeom}>
        <primitive object={materials.cerebellum} attach="material" />
      </mesh>

      <group position={[0, -0.48, -0.15]} rotation={[0.12, 0, 0]}>
        <mesh position={[0, 0.08, 0.03]} scale={[0.95, 1.08, 1.14]}>
          <sphereGeometry args={[0.175, 24, 20]} />
          <meshPhongMaterial
            color={PALETTE.brainstemBase}
            emissive={PALETTE.calmTeal}
            emissiveIntensity={atoniaActive * 0.42}
            shininess={24}
          />
        </mesh>
        <mesh position={[0, -0.18, -0.01]}>
          <cylinderGeometry args={[0.135, 0.1, 0.38, 22]} />
          <primitive object={materials.brainstem} attach="material" />
        </mesh>
        {!showcaseMode && (
          <mesh position={[0, -0.84, -0.04]}>
            <cylinderGeometry args={[0.088, 0.068, 1.1, 20]} />
            <primitive object={materials.spinalCord} attach="material" />
          </mesh>
        )}
      </group>

      {cutawayReveal > 0.02 && (
        <group>
          {hippoCurves.map((g, idx) => (
            <mesh key={idx} geometry={g}>
              <meshPhongMaterial
                color="#F59E0B"
                emissive="#F59E0B"
                emissiveIntensity={0.7 + 0.25 * Math.sin(frame * 0.2 + idx)}
                shininess={36}
              />
            </mesh>
          ))}

          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.21, -0.19, 0.33]}
              scale={[1.1, 0.9, 1.22]}
            >
              <sphereGeometry args={[0.088, 22, 18]} />
              <meshPhongMaterial
                color={PALETTE.activeCoral}
                emissive={PALETTE.activeCoral}
                emissiveIntensity={0.82 + 0.2 * Math.cos(frame * 0.24)}
                shininess={36}
              />
            </mesh>
          ))}
        </group>
      )}

      <instancedMesh ref={atoniaPulsesRef} args={[undefined, undefined, 8]}>
        <torusGeometry args={[1, 0.16, 14, 32]} />
        <meshBasicMaterial
          color={PALETTE.calmTeal}
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </instancedMesh>

      {frame >= SHOTS.sleepCycleBrain.start &&
        frame < SHOTS.remAtonia.end &&
        !showcaseMode && (
          <mesh
            rotation={[Math.PI / 2, 0, frame * 0.015]}
            position={[0, 0.08, 0]}
          >
            <torusGeometry args={[1.48, 0.01, 12, 80]} />
            <meshBasicMaterial
              color={frame < 285 ? "#60A5FA" : PALETTE.activeGold}
              transparent
              opacity={0.32}
            />
          </mesh>
        )}
    </group>
  );
};
