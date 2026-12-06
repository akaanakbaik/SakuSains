import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES } from "../timeline";

interface Retronasal3DProps {
  frame: number;
}

const PARTICLE_COUNT = 72;

export const Retronasal3D: React.FC<Retronasal3DProps> = ({ frame }) => {
  const localFrame = frame - SCENES.s4Start;

  const retronasalCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.72, -0.82, 0.06),
      new THREE.Vector3(0.18, -0.84, 0.06),
      new THREE.Vector3(0.76, -0.46, 0.06),
      new THREE.Vector3(0.72, 0.28, 0.06),
      new THREE.Vector3(0.15, 0.82, 0.06),
      new THREE.Vector3(-0.48, 0.96, 0.06),
    ]);
  }, []);

  const channelGeo = useMemo(() => {
    return new THREE.TubeGeometry(retronasalCurve, 64, 0.29, 24, false);
  }, [retronasalCurve]);

  const outerWallGeo = useMemo(() => {
    return new THREE.TubeGeometry(retronasalCurve, 64, 0.39, 24, false);
  }, [retronasalCurve]);

  const palateCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.88, -0.26, 0.0),
      new THREE.Vector3(-0.15, -0.18, 0.0),
      new THREE.Vector3(0.24, -0.42, 0.0),
    ]);
  }, []);

  const palateGeo = useMemo(() => {
    return new THREE.TubeGeometry(palateCurve, 28, 0.13, 16, false);
  }, [palateCurve]);

  const tongueCutawayGeo = useMemo(() => {
    const geo = new THREE.SphereGeometry(0.65, 40, 28);
    geo.scale(1.12, 0.44, 0.56);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pt = useMemo(() => new THREE.Vector3(), []);

  const epitelPulse = 0.55 + 0.35 * Math.sin(localFrame * 0.14);

  return (
    <group position={[0, 0.12, 0]}>
      <mesh geometry={outerWallGeo} position={[0, 0, -0.12]}>
        <meshStandardMaterial
          color="#4A2731"
          roughness={0.78}
          metalness={0.04}
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </mesh>

      <mesh geometry={channelGeo}>
        <meshStandardMaterial
          color="#C86D6C"
          roughness={0.62}
          metalness={0.04}
          transparent
          opacity={0.32}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <mesh geometry={tongueCutawayGeo} position={[-0.36, -1.04, 0.02]}>
        <meshStandardMaterial color="#D97875" roughness={0.52} metalness={0.04} />
      </mesh>

      <mesh geometry={palateGeo} position={[0, 0, 0.02]}>
        <meshStandardMaterial color="#B85656" roughness={0.58} metalness={0.04} />
      </mesh>

      <group position={[-0.22, 1.18, 0.06]}>
        <mesh rotation={[0, 0, Math.PI / 2 - 0.18]}>
          <capsuleGeometry args={[0.13, 0.54, 14, 24]} />
          <meshStandardMaterial
            color="#FDE047"
            emissive="#F59E0B"
            emissiveIntensity={epitelPulse}
            roughness={0.34}
          />
        </mesh>
        {[-0.22, -0.11, 0, 0.11, 0.22].map((ox, i) => (
          <mesh key={i} position={[ox, -0.14, 0]}>
            <cylinderGeometry args={[0.018, 0.012, 0.18, 8]} />
            <meshStandardMaterial
              color="#FEF08A"
              emissive="#F59E0B"
              emissiveIntensity={0.6}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>

      <instancedMesh
        ref={(mesh) => {
          if (!mesh) return;
          for (let i = 0; i < PARTICLE_COUNT; i++) {
            const phase = ((((localFrame * 0.0085) + i / PARTICLE_COUNT) % 1) + 1) % 1;
            retronasalCurve.getPointAt(phase, pt);
            const swirlA = i * 1.9 + localFrame * 0.09;
            const spread = 0.09 + 0.05 * Math.sin(phase * Math.PI);
            dummy.position.set(
              pt.x + Math.cos(swirlA) * spread,
              pt.y + Math.sin(swirlA * 1.1) * spread * 0.75,
              pt.z + Math.sin(swirlA) * spread
            );
            const size = 0.032 + 0.018 * Math.sin(phase * Math.PI);
            dummy.scale.setScalar(size);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
          }
          mesh.instanceMatrix.needsUpdate = true;
        }}
        args={[undefined, undefined, PARTICLE_COUNT]}
      >
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial
          color="#FDE047"
          emissive="#F59E0B"
          emissiveIntensity={0.78}
          roughness={0.25}
        />
      </instancedMesh>
    </group>
  );
};
