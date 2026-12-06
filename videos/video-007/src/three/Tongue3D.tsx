import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { SCENES, smootherStep } from "../timeline";

interface Tongue3DProps {
  frame: number;
}

const TASTE_COLORS = ["#F59E0B", "#38BDF8", "#A3E635", "#C084FC", "#FB7185"];

const TASTE_SITES: [number, number, number, number][] = [
  [-0.52, 0.36, 0.72, 0],
  [0.48, 0.36, 0.65, 1],
  [-0.74, 0.34, 0.12, 2],
  [0.72, 0.34, -0.05, 3],
  [0.02, 0.38, 0.25, 4],
  [-0.36, 0.36, -0.42, 0],
  [0.38, 0.36, -0.48, 4],
  [0.0, 0.34, 0.95, 1],
];

export const Tongue3D: React.FC<Tongue3DProps> = ({ frame }) => {
  const localFrame = frame - SCENES.s3Start;
  const papillaRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const tongueGeo = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.15, 72, 54);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      z *= 1.42;
      const tipTaper = z > 0 ? 1 - 0.34 * Math.pow(z / 1.65, 1.8) : 1 + 0.08 * (-z / 1.65);
      x *= 0.92 * tipTaper;
      y *= 0.42;
      const groove = -0.065 * Math.exp(-(x * x) * 14) * (y > 0 ? 1 : 0);
      const arch = 0.08 * Math.cos((z / 1.65) * Math.PI * 0.5);
      const micro = 0.012 * Math.sin(x * 16) * Math.cos(z * 16);
      pos.setXYZ(i, x, y + groove + arch + micro, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const papillaPositions = useMemo(() => {
    const arr: [number, number, number, number][] = [];
    for (let i = 0; i < 68; i++) {
      const a = i * 2.39996;
      const r = Math.sqrt((i + 1) / 72);
      const z = (r * Math.cos(a)) * 1.18;
      const tipTaper = z > 0 ? 1 - 0.32 * Math.pow(z / 1.5, 1.8) : 1;
      const x = (r * Math.sin(a)) * 0.78 * tipTaper;
      const y = 0.42 + 0.07 * Math.cos((z / 1.5) * Math.PI * 0.5) - 0.05 * Math.exp(-x * x * 14);
      const scale = z < -0.55 ? 0.068 : 0.042;
      arr.push([x, y, z, scale]);
    }
    return arr;
  }, []);

  useMemo(() => {
    if (!papillaRef.current) return;
    papillaPositions.forEach(([x, y, z, s], idx) => {
      dummy.position.set(x, y, z);
      dummy.scale.set(s, s * 0.72, s);
      dummy.updateMatrix();
      papillaRef.current!.setMatrixAt(idx, dummy.matrix);
    });
    papillaRef.current.instanceMatrix.needsUpdate = true;
  }, [papillaPositions, dummy]);

  const gentleBreath = Math.sin(localFrame * 0.06) * 0.025;

  return (
    <group position={[0, 0.08 + gentleBreath, 0]} rotation={[0.18, Math.sin(localFrame * 0.018) * 0.12, 0]}>
      <mesh geometry={tongueGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#D97875" roughness={0.52} metalness={0.04} />
      </mesh>

      <mesh position={[0, -0.34, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.45, 1.65, 0.25, 48]} />
        <meshStandardMaterial color="#7C343A" roughness={0.78} metalness={0.02} />
      </mesh>

      <instancedMesh
        ref={(mesh) => {
          (papillaRef as React.MutableRefObject<THREE.InstancedMesh | null>).current = mesh;
          if (mesh) {
            papillaPositions.forEach(([x, y, z, s], idx) => {
              dummy.position.set(x, y, z);
              dummy.scale.set(s, s * 0.75, s);
              dummy.updateMatrix();
              mesh.setMatrixAt(idx, dummy.matrix);
            });
            mesh.instanceMatrix.needsUpdate = true;
          }
        }}
        args={[undefined, undefined, papillaPositions.length]}
      >
        <sphereGeometry args={[1, 14, 12]} />
        <meshStandardMaterial color="#E6928E" roughness={0.46} metalness={0.05} />
      </instancedMesh>

      {TASTE_SITES.map(([x, y, z, cIdx], idx) => {
        const enter = smootherStep((localFrame - (16 + cIdx * 10)) / 16);
        const pulse = 1 + 0.18 * Math.sin(localFrame * 0.16 + idx * 0.9);
        const r = 0.078 * enter * pulse;
        if (r <= 0.002) return null;
        return (
          <group key={idx} position={[x, y + 0.12, z]}>
            <mesh>
              <sphereGeometry args={[r, 18, 14]} />
              <meshStandardMaterial
                color={TASTE_COLORS[cIdx]}
                emissive={TASTE_COLORS[cIdx]}
                emissiveIntensity={0.48}
                roughness={0.32}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
              <ringGeometry args={[r * 1.25, r * 1.65, 24]} />
              <meshBasicMaterial
                color={TASTE_COLORS[cIdx]}
                transparent
                opacity={0.45 * enter}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
