import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES } from "../timeline";

interface TrigeminalReflex3DProps {
  frame: number;
}

const IMPULSE_COUNT = 28;

export const TrigeminalReflex3D: React.FC<TrigeminalReflex3DProps> = ({
  frame,
}) => {
  const localFrame = frame - SCENES.s4Start;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pt = useMemo(() => new THREE.Vector3(), []);

  const brainGeo = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.18, 64, 48);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      x *= 0.88;
      y *= 0.92;
      z *= 1.12;
      const gyri = 0.038 * Math.sin(x * 11 + z * 5) * Math.cos(y * 10 + z * 6);
      pos.setXYZ(i, x + gyri * 0.35, y + gyri * 0.45, z + gyri * 0.35);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const trigeminalCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.45, -0.35, 1.35),
        new THREE.Vector3(0.32, -0.25, 0.82),
        new THREE.Vector3(0.18, -0.22, 0.35),
        new THREE.Vector3(0.05, -0.42, -0.05),
        new THREE.Vector3(0.0, -0.82, -0.18),
      ]),
    []
  );

  const nerveTubeGeo = useMemo(
    () => new THREE.TubeGeometry(trigeminalCurve, 48, 0.05, 14, false),
    [trigeminalCurve]
  );

  const medullaPulse = 0.85 + 0.28 * Math.sin(localFrame * 0.18);

  return (
    <group position={[0, 0.25, 0]}>
      <mesh geometry={brainGeo}>
        <meshStandardMaterial
          color="#C98A92"
          roughness={0.58}
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, -0.78, -0.18]} rotation={[0.14, 0, 0]}>
        <capsuleGeometry args={[0.24, 0.78, 16, 24]} />
        <meshStandardMaterial color="#D47472" roughness={0.48} />
      </mesh>

      <mesh geometry={nerveTubeGeo}>
        <meshStandardMaterial
          color="#FDE047"
          emissive="#F59E0B"
          emissiveIntensity={0.55}
          roughness={0.3}
        />
      </mesh>

      <mesh position={[0.45, -0.35, 1.35]}>
        <sphereGeometry args={[0.14, 20, 16]} />
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#F59E0B"
          emissiveIntensity={0.75}
        />
      </mesh>

      <group position={[0.0, -0.82, -0.18]}>
        <mesh scale={medullaPulse}>
          <sphereGeometry args={[0.24, 24, 18]} />
          <meshStandardMaterial
            color="#FDE047"
            emissive="#F59E0B"
            emissiveIntensity={0.9}
          />
        </mesh>
        <mesh scale={medullaPulse * 1.45}>
          <sphereGeometry args={[0.24, 20, 14]} />
          <meshBasicMaterial
            color="#FDE047"
            transparent
            opacity={0.22}
            depthWrite={false}
          />
        </mesh>
      </group>

      <instancedMesh
        ref={(mesh) => {
          if (!mesh) return;
          for (let i = 0; i < IMPULSE_COUNT; i++) {
            const t = ((((localFrame * 0.022) + i / IMPULSE_COUNT) % 1) + 1) % 1;
            trigeminalCurve.getPointAt(t, pt);
            dummy.position.copy(pt);
            dummy.scale.setScalar(0.068);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
          }
          mesh.instanceMatrix.needsUpdate = true;
        }}
        args={[undefined, undefined, IMPULSE_COUNT]}
      >
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FDE047"
          emissiveIntensity={0.95}
        />
      </instancedMesh>
    </group>
  );
};
