import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES } from "../timeline";

interface FlavorBrain3DProps {
  frame: number;
}

const IMPULSE_COUNT = 24;

export const FlavorBrain3D: React.FC<FlavorBrain3DProps> = ({ frame }) => {
  const localFrame = frame - SCENES.s5Start;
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
      const fissure = -0.045 * Math.exp(-(x * x) * 32) * (y > -0.1 ? 1 : 0);
      const gyri =
        0.042 * Math.sin(x * 11 + z * 5) * Math.cos(y * 10 + z * 6) +
        0.022 * Math.sin(z * 14 - y * 8);
      pos.setXYZ(i, x + gyri * 0.4, y + fissure + gyri * 0.5, z + gyri * 0.4);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const tastePath = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.35, -1.25, -0.35),
        new THREE.Vector3(-0.22, -0.58, -0.18),
        new THREE.Vector3(-0.14, 0.04, 0.16),
        new THREE.Vector3(0.08, 0.12, 0.68),
      ]),
    []
  );

  const smellPath = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.32, -0.82, 0.85),
        new THREE.Vector3(0.24, -0.28, 0.78),
        new THREE.Vector3(0.16, 0.02, 0.74),
        new THREE.Vector3(0.08, 0.12, 0.68),
      ]),
    []
  );

  const tasteTubeGeo = useMemo(
    () => new THREE.TubeGeometry(tastePath, 44, 0.045, 14, false),
    [tastePath]
  );
  const smellTubeGeo = useMemo(
    () => new THREE.TubeGeometry(smellPath, 44, 0.045, 14, false),
    [smellPath]
  );

  const ofcPulse = 0.85 + 0.25 * Math.sin(localFrame * 0.15);

  return (
    <group position={[0, 0.18, 0]}>
      <mesh geometry={brainGeo}>
        <meshStandardMaterial
          color="#C98A92"
          roughness={0.58}
          metalness={0.05}
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>

      <mesh geometry={tasteTubeGeo}>
        <meshStandardMaterial
          color="#FB7185"
          emissive="#E11D48"
          emissiveIntensity={0.5}
          roughness={0.35}
        />
      </mesh>

      <mesh geometry={smellTubeGeo}>
        <meshStandardMaterial
          color="#FDE047"
          emissive="#F59E0B"
          emissiveIntensity={0.62}
          roughness={0.3}
        />
      </mesh>

      <group position={[0.08, 0.12, 0.68]}>
        <mesh scale={ofcPulse}>
          <sphereGeometry args={[0.24, 32, 24]} />
          <meshStandardMaterial
            color="#FDE047"
            emissive="#F59E0B"
            emissiveIntensity={0.85}
            roughness={0.28}
          />
        </mesh>
        <mesh scale={ofcPulse * 1.45}>
          <sphereGeometry args={[0.24, 24, 18]} />
          <meshBasicMaterial
            color="#FDE047"
            transparent
            opacity={0.2}
            depthWrite={false}
          />
        </mesh>
      </group>

      <instancedMesh
        ref={(mesh) => {
          if (!mesh) return;
          for (let i = 0; i < IMPULSE_COUNT; i++) {
            const isSmell = i >= IMPULSE_COUNT / 2;
            const curve = isSmell ? smellPath : tastePath;
            const idx = isSmell ? i - IMPULSE_COUNT / 2 : i;
            const t = ((((localFrame * 0.015) + idx / (IMPULSE_COUNT / 2)) % 1) + 1) % 1;
            curve.getPointAt(t, pt);
            dummy.position.copy(pt);
            dummy.scale.setScalar(0.065);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
          }
          mesh.instanceMatrix.needsUpdate = true;
        }}
        args={[undefined, undefined, IMPULSE_COUNT]}
      >
        <sphereGeometry args={[1, 12, 10]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FDE047"
          emissiveIntensity={0.95}
          roughness={0.2}
        />
      </instancedMesh>
    </group>
  );
};
