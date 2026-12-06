import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES, smootherStep } from "../timeline";

interface CongestionCompare3DProps {
  frame: number;
}

const STREAM_COUNT = 26;

export const CongestionCompare3D: React.FC<CongestionCompare3DProps> = ({
  frame,
}) => {
  const localFrame = frame - SCENES.s6Start;
  const swell = smootherStep((localFrame - 12) / 36);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pt = useMemo(() => new THREE.Vector3(), []);

  const path = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.32, -0.92, 0.05),
        new THREE.Vector3(0.28, -0.58, 0.05),
        new THREE.Vector3(0.32, 0.08, 0.05),
        new THREE.Vector3(-0.08, 0.72, 0.05),
        new THREE.Vector3(-0.28, 0.96, 0.05),
      ]),
    []
  );

  const tubeGeo = useMemo(
    () => new THREE.TubeGeometry(path, 48, 0.24, 20, false),
    [path]
  );

  const tastePulse = 0.55 + 0.35 * Math.sin(localFrame * 0.16);

  return (
    <group position={[0, 0.28, 0]} scale={0.86}>
      <group position={[-0.92, 0, 0]}>
        <mesh geometry={tubeGeo}>
          <meshStandardMaterial
            color="#D97875"
            roughness={0.58}
            transparent
            opacity={0.34}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        <mesh position={[-0.28, 1.04, 0.05]}>
          <sphereGeometry args={[0.16, 20, 16]} />
          <meshStandardMaterial
            color="#FDE047"
            emissive="#F59E0B"
            emissiveIntensity={0.85}
            roughness={0.3}
          />
        </mesh>

        <mesh position={[-0.32, -1.04, 0.05]}>
          <sphereGeometry args={[0.17, 20, 16]} />
          <meshStandardMaterial
            color="#FB7185"
            emissive="#E11D48"
            emissiveIntensity={tastePulse}
            roughness={0.36}
          />
        </mesh>

        <instancedMesh
          ref={(mesh) => {
            if (!mesh) return;
            for (let i = 0; i < STREAM_COUNT; i++) {
              const t = ((((localFrame * 0.011) + i / STREAM_COUNT) % 1) + 1) % 1;
              path.getPointAt(t, pt);
              const ang = i * 2.1 + localFrame * 0.08;
              dummy.position.set(
                pt.x + Math.cos(ang) * 0.06,
                pt.y,
                pt.z + Math.sin(ang) * 0.06
              );
              dummy.scale.setScalar(0.042);
              dummy.updateMatrix();
              mesh.setMatrixAt(i, dummy.matrix);
            }
            mesh.instanceMatrix.needsUpdate = true;
          }}
          args={[undefined, undefined, STREAM_COUNT]}
        >
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial
            color="#FDE047"
            emissive="#F59E0B"
            emissiveIntensity={0.8}
          />
        </instancedMesh>
      </group>

      <mesh position={[0, 0, -0.1]}>
        <boxGeometry args={[0.025, 2.55, 0.025]} />
        <meshBasicMaterial color="#475569" transparent opacity={0.55} />
      </mesh>

      <group position={[0.92, 0, 0]}>
        <mesh geometry={tubeGeo}>
          <meshStandardMaterial
            color="#B85656"
            roughness={0.62}
            transparent
            opacity={0.38}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        <mesh position={[-0.28, 1.04, 0.05]}>
          <sphereGeometry args={[0.16, 20, 16]} />
          <meshStandardMaterial
            color="#64748B"
            roughness={0.65}
            metalness={0.05}
          />
        </mesh>

        <mesh position={[-0.32, -1.04, 0.05]}>
          <sphereGeometry args={[0.17, 20, 16]} />
          <meshStandardMaterial
            color="#FB7185"
            emissive="#E11D48"
            emissiveIntensity={tastePulse}
            roughness={0.36}
          />
        </mesh>

        <group position={[0.22, 0.24, 0.05]} scale={[1, 0.65 + swell * 0.55, 1]}>
          <mesh position={[-0.12, 0.04, 0]}>
            <sphereGeometry args={[0.24 * (0.5 + 0.5 * swell), 24, 18]} />
            <meshStandardMaterial
              color="#7AA899"
              roughness={0.32}
              metalness={0.04}
              transparent
              opacity={0.9}
            />
          </mesh>
          <mesh position={[0.08, -0.05, 0.04]}>
            <sphereGeometry args={[0.21 * (0.5 + 0.5 * swell), 24, 18]} />
            <meshStandardMaterial
              color="#5E8C7D"
              roughness={0.34}
              metalness={0.04}
              transparent
              opacity={0.88}
            />
          </mesh>
        </group>

        <instancedMesh
          ref={(mesh) => {
            if (!mesh) return;
            for (let i = 0; i < STREAM_COUNT; i++) {
              const raw = ((((localFrame * 0.011) + i / STREAM_COUNT) % 1) + 1) % 1;
              const maxT = 0.54 - swell * 0.08;
              const bounced = raw < maxT ? raw : maxT - (raw - maxT) * 0.45;
              const clamped = Math.max(0.02, Math.min(maxT, bounced));
              path.getPointAt(clamped, pt);
              const ang = i * 2.3 + localFrame * 0.08;
              dummy.position.set(
                pt.x + Math.cos(ang) * 0.07,
                pt.y,
                pt.z + Math.sin(ang) * 0.07
              );
              dummy.scale.setScalar(0.04);
              dummy.updateMatrix();
              mesh.setMatrixAt(i, dummy.matrix);
            }
            mesh.instanceMatrix.needsUpdate = true;
          }}
          args={[undefined, undefined, STREAM_COUNT]}
        >
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial
            color="#F59E0B"
            emissive="#B45309"
            emissiveIntensity={0.5}
          />
        </instancedMesh>
      </group>
    </group>
  );
};
