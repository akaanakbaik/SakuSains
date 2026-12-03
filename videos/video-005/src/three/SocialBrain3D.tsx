import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { gyralFoldField, lerp, smootherStep } from "../timeline";

interface SocialBrain3DProps {
  frame: number;
}

function buildHemisphereGeometry(side: -1 | 1): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(1.0, 72, 56);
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

    let rx = side * nx < 0 ? nx * 0.06 : nx * 0.88;
    let ry = ny * 0.84;
    let rz = nz * 1.18;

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
    ry -= temporalBulge * 0.25;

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
    const disp = (smoothGroove - 0.45) * 0.084 * medialMask;

    rx += nx * disp;
    ry += ny * disp;
    rz += nz * disp;

    pos.setXYZ(i, rx + side * 0.035, ry + 0.2, rz);

    const ridge = Math.pow(fold, 1.35);
    colors[i * 3] = lerp(0.26, 0.84, ridge);
    colors[i * 3 + 1] = lerp(0.18, 0.6, ridge);
    colors[i * 3 + 2] = lerp(0.28, 0.66, ridge);
  }

  geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  return geom;
}

const NODE_POSITIONS: [number, number, number][] = [
  [0.86, 0.38, 0.52], // 1. Pengamatan Tindakan (Action Observation)
  [0.92, 0.12, -0.45], // 2. Perhatian Sosial (Social Attention)
  [-0.55, 0.28, 0.32], // 3. Respons Emosional (Emotional Response)
];

const NODE_COLORS = ["#38BDF8", "#F59E0B", "#FB7185"];

export const SocialBrain3D: React.FC<SocialBrain3DProps> = ({ frame }) => {
  const leftGeo = useMemo(() => buildHemisphereGeometry(-1), []);
  const rightGeo = useMemo(() => buildHemisphereGeometry(1), []);
  const pulseMeshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const curves = useMemo(() => {
    const p0 = new THREE.Vector3(...NODE_POSITIONS[0]);
    const p1 = new THREE.Vector3(...NODE_POSITIONS[1]);
    const p2 = new THREE.Vector3(...NODE_POSITIONS[2]);

    const mid01 = p0.clone().add(p1).multiplyScalar(0.5).add(new THREE.Vector3(0.38, 0.28, 0));
    const mid12 = p1.clone().add(p2).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.48, -0.15));
    const mid20 = p2.clone().add(p0).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.36, 0.35));

    return [
      new THREE.CatmullRomCurve3([p0, mid01, p1]),
      new THREE.CatmullRomCurve3([p1, mid12, p2]),
      new THREE.CatmullRomCurve3([p2, mid20, p0]),
    ];
  }, []);

  const tubeGeos = useMemo(
    () => curves.map((c) => new THREE.TubeGeometry(c, 44, 0.024, 10, false)),
    [curves]
  );

  const pulseCount = 24;

  useEffect(() => {
    const mesh = pulseMeshRef.current;
    if (!mesh) return;
    const activeNetwork = smootherStep(990, 1050, frame);
    for (let i = 0; i < pulseCount; i++) {
      const curve = curves[i % 3];
      const baseOffset = (i / pulseCount) * 3;
      const t = (baseOffset + frame * 0.011) % 1;
      const pt = curve.getPointAt(t);
      dummy.position.copy(pt);
      const s = (0.042 + 0.018 * Math.sin(frame * 0.14 + i)) * activeNetwork;
      dummy.scale.setScalar(Math.max(0.0001, s));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [frame, curves, dummy]);

  const nodeScales = [
    smootherStep(965, 1005, frame) * (1 + 0.14 * Math.sin(frame * 0.1)),
    smootherStep(1038, 1078, frame) * (1 + 0.14 * Math.sin(frame * 0.1 + 1.8)),
    smootherStep(1105, 1145, frame) * (1 + 0.14 * Math.sin(frame * 0.1 + 3.6)),
  ];

  const gentleHover = Math.sin(frame * 0.04) * 0.045;

  return (
    <group position={[0, gentleHover, 0]}>
      <hemisphereLight args={["#CBD5E1", "#0F172A", 0.9]} />
      <directionalLight position={[4, 5, 5]} intensity={1.35} color="#F8FAFC" />
      <directionalLight position={[-4, 2, -3]} intensity={0.85} color="#38BDF8" />
      <pointLight position={[0, 1.4, 2.2]} intensity={0.9} distance={7} color="#FDE68A" />

      {/* Left & Right Cortical Hemispheres */}
      <mesh geometry={leftGeo}>
        <meshStandardMaterial
          vertexColors
          roughness={0.54}
          metalness={0.08}
          transparent
          opacity={0.92}
        />
      </mesh>
      <mesh geometry={rightGeo}>
        <meshStandardMaterial
          vertexColors
          roughness={0.54}
          metalness={0.08}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Cerebellum */}
      <mesh position={[-0.36, -0.44, -0.66]} scale={[0.42, 0.3, 0.34]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#8E6873" roughness={0.65} />
      </mesh>
      <mesh position={[0.36, -0.44, -0.66]} scale={[0.42, 0.3, 0.34]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#8E6873" roughness={0.65} />
      </mesh>

      {/* Brainstem */}
      <mesh position={[0, -0.78, -0.26]} rotation={[0.24, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.15, 0.92, 24]} />
        <meshStandardMaterial color="#B5939A" roughness={0.62} />
      </mesh>

      {/* 3 Conceptual Social-Cognitive Nodes */}
      {NODE_POSITIONS.map((pos, i) => (
        <group key={i} position={pos} scale={Math.max(0.0001, nodeScales[i])}>
          <mesh>
            <sphereGeometry args={[0.13, 24, 24]} />
            <meshStandardMaterial
              color={NODE_COLORS[i]}
              emissive={NODE_COLORS[i]}
              emissiveIntensity={0.85}
              roughness={0.25}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.22, 24, 24]} />
            <meshBasicMaterial
              color={NODE_COLORS[i]}
              transparent
              opacity={0.22}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}

      {/* Interacting Conceptual Pathways */}
      {tubeGeos.map((geo, i) => (
        <mesh key={i} geometry={geo}>
          <meshStandardMaterial
            color={NODE_COLORS[i]}
            emissive={NODE_COLORS[i]}
            emissiveIntensity={0.45}
            transparent
            opacity={0.72 * smootherStep(995, 1055, frame)}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Deterministic Traveling Signal Pulses */}
      <instancedMesh ref={pulseMeshRef} args={[undefined, undefined, pulseCount]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial color="#FEF3C7" />
      </instancedMesh>
    </group>
  );
};
