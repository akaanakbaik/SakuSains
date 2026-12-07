import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES, lerp, smootherStep } from "../timeline";

interface NasalMucosa3DProps {
  frame: number;
}

const CILIA_COUNT = 80;
const DUST_COUNT = 24;

export const NasalMucosa3D: React.FC<NasalMucosa3DProps> = ({ frame }) => {
  const localFrame = Math.max(0, frame - SCENES.s3Start);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const mucosaGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(5.2, 4.2, 64, 48);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y =
        0.24 * Math.sin(x * 1.35) * Math.cos(z * 0.95) +
        0.12 * Math.cos(x * 2.6 + z * 1.8) -
        0.55;
      pos.setY(i, y);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const mucusGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(5.2, 4.2, 48, 36);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y =
        0.24 * Math.sin(x * 1.35) * Math.cos(z * 0.95) +
        0.12 * Math.cos(x * 2.6 + z * 1.8) -
        0.44;
      pos.setY(i, y);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const ciliaPositions = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 0; i < CILIA_COUNT; i++) {
      const col = i % 10;
      const row = Math.floor(i / 10);
      const x = (col - 4.5) * 0.44 + ((row % 2) * 0.18 - 0.09);
      const z = (row - 3.5) * 0.42;
      const y =
        0.24 * Math.sin(x * 1.35) * Math.cos(z * 0.95) +
        0.12 * Math.cos(x * 2.6 + z * 1.8) -
        0.42;
      arr.push([x, y, z]);
    }
    return arr;
  }, []);

  const pollenGeo = useMemo(() => {
    const geo = new THREE.SphereGeometry(0.18, 28, 22);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const spike = 1 + 0.22 * Math.sin(x * 28) * Math.cos(y * 28) * Math.sin(z * 28);
      pos.setXYZ(i, x * spike, y * spike, z * spike);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const landT = smootherStep((localFrame - 20) / 85);
  const pollenX = lerp(-1.45, 0.15, landT);
  const pollenY = lerp(1.25, -0.18, landT) + Math.sin(localFrame * 0.12) * 0.05 * (1 - landT);
  const pollenZ = lerp(-0.55, 0.12, landT);

  const contactPulse = smootherStep((localFrame - 95) / 20);
  const ringScale = 0.25 + 1.45 * ((localFrame * 0.025) % 1);

  return (
    <group position={[0, 0.15, 0]}>
      <mesh geometry={mucosaGeo}>
        <meshStandardMaterial color="#D47472" roughness={0.36} metalness={0.04} />
      </mesh>

      <mesh geometry={mucusGeo}>
        <meshStandardMaterial
          color="#A8CBBF"
          roughness={0.2}
          metalness={0.05}
          transparent
          opacity={0.24}
          depthWrite={false}
        />
      </mesh>

      <instancedMesh
        ref={(mesh) => {
          if (!mesh) return;
          ciliaPositions.forEach(([x, y, z], i) => {
            const sway = Math.sin(localFrame * 0.14 + x * 1.4 + z) * 0.26;
            dummy.position.set(x, y + 0.14, z);
            dummy.rotation.set(sway * 0.5, 0, sway);
            dummy.scale.set(0.024, 0.28, 0.024);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
          });
          mesh.instanceMatrix.needsUpdate = true;
        }}
        args={[undefined, undefined, CILIA_COUNT]}
      >
        <cylinderGeometry args={[0.7, 1, 1, 8]} />
        <meshStandardMaterial color="#E8A6A4" roughness={0.44} />
      </instancedMesh>

      <mesh
        geometry={pollenGeo}
        position={[pollenX, pollenY, pollenZ]}
        rotation={[localFrame * 0.03, localFrame * 0.04, 0]}
      >
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#D97706"
          emissiveIntensity={0.35 + contactPulse * 0.4}
          roughness={0.55}
        />
      </mesh>

      {contactPulse > 0.01 ? (
        <group position={[0.15, -0.32, 0.12]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} scale={ringScale}>
            <ringGeometry args={[0.22, 0.3, 32]} />
            <meshBasicMaterial
              color="#FDE047"
              transparent
              opacity={contactPulse * (1 - ((localFrame * 0.025) % 1))}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0, -0.02, 0]}>
            <sphereGeometry args={[0.14 * contactPulse, 20, 16]} />
            <meshStandardMaterial
              color="#FDE047"
              emissive="#F59E0B"
              emissiveIntensity={0.95}
            />
          </mesh>
        </group>
      ) : null}

      <instancedMesh
        ref={(mesh) => {
          if (!mesh) return;
          for (let i = 0; i < DUST_COUNT; i++) {
            const p = ((((localFrame * 0.008) + i / DUST_COUNT) % 1) + 1) % 1;
            const x = lerp(-2.2, 2.2, p);
            const y = 0.25 + ((i * 0.37) % 1.35) + Math.sin(localFrame * 0.06 + i) * 0.14;
            const z = ((i * 0.73) % 2.4) - 1.2;
            dummy.position.set(x, y, z);
            dummy.scale.setScalar(0.035 + (i % 3) * 0.014);
            dummy.updateMatrix();
            mesh.setMatrixAt(i, dummy.matrix);
          }
          mesh.instanceMatrix.needsUpdate = true;
        }}
        args={[undefined, undefined, DUST_COUNT]}
      >
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.75} />
      </instancedMesh>
    </group>
  );
};
