import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SceneMaterials } from "./MaterialsLibrary";
import { PALETTE, seededUnit } from "../timeline";

interface NeuronNetwork3DProps {
  frame: number;
  materials: SceneMaterials;
  opacity: number;
}

interface NeuronSpec {
  center: THREE.Vector3;
  somaGeom: THREE.BufferGeometry;
  dendrites: THREE.BufferGeometry[];
  axonGeom: THREE.BufferGeometry;
  myelinSegments: { pos: THREE.Vector3; quat: THREE.Quaternion }[];
  axonCurve: THREE.CatmullRomCurve3;
  synapseBouton: THREE.Vector3;
}

function buildOrganicSomaGeometry(seedBase: number): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(0.145, 40, 32);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const taper = y > 0 ? 1 + y * 1.4 : 1;
    const wobble =
      1 +
      0.08 * Math.sin(x * 18 + seedBase) * Math.cos(z * 18 + y * 14);
    pos.setXYZ(i, (x / taper) * wobble, y * 1.25 * wobble, (z / taper) * wobble);
  }
  geom.computeVertexNormals();
  return geom;
}

function buildNeuron(
  center: [number, number, number],
  target: [number, number, number],
  seedBase: number
): NeuronSpec {
  const c = new THREE.Vector3(...center);
  const t = new THREE.Vector3(...target);
  const somaGeom = buildOrganicSomaGeometry(seedBase);

  const dendrites: THREE.BufferGeometry[] = [];
  for (let d = 0; d < 7; d++) {
    const angle = (d / 7) * Math.PI * 2 + seededUnit(seedBase + d) * 0.45;
    const reach = 0.48 + seededUnit(seedBase + d * 3) * 0.34;
    const mid = new THREE.Vector3(
      c.x + Math.cos(angle) * reach * 0.52,
      c.y + Math.sin(angle) * reach * 0.52 + (d === 0 ? 0.26 : 0),
      c.z + (seededUnit(seedBase + d * 5) - 0.5) * 0.34
    );
    const tip = new THREE.Vector3(
      c.x + Math.cos(angle) * reach,
      c.y + Math.sin(angle) * reach + (d === 0 ? 0.44 : 0),
      c.z + (seededUnit(seedBase + d * 7) - 0.5) * 0.52
    );
    const curve = new THREE.CatmullRomCurve3([c, mid, tip]);
    dendrites.push(new THREE.TubeGeometry(curve, 22, 0.015, 12, false));

    const branchTip = tip
      .clone()
      .add(
        new THREE.Vector3(
          Math.cos(angle + 0.55) * 0.22,
          Math.sin(angle + 0.55) * 0.22,
          (seededUnit(seedBase + d * 11) - 0.5) * 0.2
        )
      );
    const subCurve = new THREE.CatmullRomCurve3([mid, tip, branchTip]);
    dendrites.push(new THREE.TubeGeometry(subCurve, 14, 0.009, 10, false));
  }

  const ctrl1 = c.clone().lerp(t, 0.33).add(new THREE.Vector3(0, 0.14, 0.12));
  const ctrl2 = c.clone().lerp(t, 0.68).add(new THREE.Vector3(0, -0.1, -0.08));
  const axonCurve = new THREE.CatmullRomCurve3([c, ctrl1, ctrl2, t]);
  const axonGeom = new THREE.TubeGeometry(axonCurve, 36, 0.014, 12, false);

  const myelinSegments: { pos: THREE.Vector3; quat: THREE.Quaternion }[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (let m = 1; m <= 4; m++) {
    const u = m / 5.2;
    const p = axonCurve.getPointAt(u);
    const tan = axonCurve.getTangentAt(u).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(up, tan);
    myelinSegments.push({ pos: p, quat });
  }

  return {
    center: c,
    somaGeom,
    dendrites,
    axonGeom,
    myelinSegments,
    axonCurve,
    synapseBouton: t,
  };
}

export const NeuronNetwork3D: React.FC<NeuronNetwork3DProps> = ({
  frame,
  materials,
  opacity,
}) => {
  const sparksRef = useRef<THREE.InstancedMesh>(null);

  const neurons = useMemo<NeuronSpec[]>(() => {
    return [
      buildNeuron([-0.92, 0.22, 0.28], [0.02, 0.08, 0.02], 11),
      buildNeuron([0.06, 0.06, 0.0], [0.98, 0.22, -0.24], 29),
      buildNeuron([-0.58, -0.48, -0.28], [0.38, -0.22, -0.1], 47),
      buildNeuron([0.44, -0.2, -0.08], [1.28, -0.36, 0.18], 73),
      buildNeuron([-0.42, 0.72, -0.36], [0.58, 0.58, -0.18], 97),
    ];
  }, []);

  useEffect(() => {
    const mesh = sparksRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    neurons.forEach((n, ni) => {
      for (let k = 0; k < 4; k++) {
        const u = (frame * 0.032 + ni * 0.23 + k * 0.25) % 1.0;
        const pt = n.axonCurve.getPointAt(u);
        const pulse = 0.028 + Math.sin(u * Math.PI) * 0.026;
        dummy.position.copy(pt);
        dummy.scale.setScalar(pulse * opacity);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx++, dummy.matrix);
      }
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [frame, neurons, opacity]);

  if (opacity <= 0.01) return null;

  return (
    <group scale={opacity > 0.2 ? 1 : 0.94}>
      {neurons.map((n, ni) => (
        <group key={ni}>
          <mesh position={n.center} geometry={n.somaGeom}>
            <primitive object={materials.neuronSoma} attach="material" />
          </mesh>

          <mesh position={n.center}>
            <sphereGeometry args={[0.062, 24, 24]} />
            <meshBasicMaterial
              color={PALETTE.activeGold}
              transparent
              opacity={0.62 * opacity}
            />
          </mesh>

          {n.dendrites.map((dg, di) => (
            <mesh key={di} geometry={dg}>
              <primitive object={materials.neuronSoma} attach="material" />
            </mesh>
          ))}

          <mesh geometry={n.axonGeom}>
            <primitive object={materials.neuronSoma} attach="material" />
          </mesh>

          {n.myelinSegments.map((ms, mi) => (
            <mesh key={mi} position={ms.pos} quaternion={ms.quat}>
              <capsuleGeometry args={[0.03, 0.088, 12, 18]} />
              <primitive object={materials.myelinSheath} attach="material" />
            </mesh>
          ))}

          <mesh position={n.synapseBouton}>
            <sphereGeometry args={[0.044, 20, 20]} />
            <meshBasicMaterial
              color={PALETTE.activeGlow}
              transparent
              opacity={0.88 * opacity}
            />
          </mesh>
        </group>
      ))}

      <instancedMesh
        ref={sparksRef}
        args={[undefined, undefined, neurons.length * 4]}
      >
        <sphereGeometry args={[1, 16, 16]} />
        <primitive object={materials.synapseSpark} attach="material" />
      </instancedMesh>

      <pointLight
        position={[0, 0.12, 0.25]}
        color={PALETTE.activeGold}
        intensity={opacity * 2.8}
        distance={4.2}
      />
    </group>
  );
};
