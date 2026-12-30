import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SCENES, clamp, easeInOutCubic, evalEase } from "../timeline";
import { SceneTextureBundle } from "./proceduralTextures";

interface GeckoFootProps {
  frame: number;
  visible: boolean;
  textures: SceneTextureBundle;
}

const TOE_SPECS = [
  { angle: -1.04, length: 1.55, padW: 0.34, padL: 0.72, lamCount: 8 },
  { angle: -0.5, length: 1.98, padW: 0.4, padL: 0.88, lamCount: 10 },
  { angle: 0.0, length: 2.24, padW: 0.44, padL: 1.0, lamCount: 11 },
  { angle: 0.5, length: 1.98, padW: 0.4, padL: 0.88, lamCount: 10 },
  { angle: 1.04, length: 1.55, padW: 0.34, padL: 0.72, lamCount: 8 },
];

export const GeckoFootLamellaeScene3D: React.FC<GeckoFootProps> = ({
  frame,
  visible,
  textures,
}) => {
  const lamMeshRef = useRef<THREE.InstancedMesh | null>(null);
  const footGroupRef = useRef<THREE.Group | null>(null);

  const lamellaGeo = useMemo(() => {
    const geo = new THREE.CapsuleGeometry(0.055, 0.16, 6, 12);
    geo.rotateZ(Math.PI / 2);
    geo.scale(1.0, 0.52, 1.38);
    return geo;
  }, []);

  const totalLamellae = useMemo(
    () => TOE_SPECS.reduce((acc, t) => acc + t.lamCount * 2, 0),
    []
  );

  const lamMatrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    const list: THREE.Matrix4[] = [];
    for (const toe of TOE_SPECS) {
      const dirX = Math.sin(toe.angle);
      const dirZ = -Math.cos(toe.angle);
      const padCenter = toe.length * 0.68;
      for (let i = 0; i < toe.lamCount; i++) {
        const u = i / Math.max(1, toe.lamCount - 1);
        const taper = Math.sin(u * Math.PI * 0.88 + 0.18);
        const dist = padCenter - toe.padL * 0.42 + u * toe.padL * 0.84;
        const halfSpread = toe.padW * 0.36 * (0.68 + 0.32 * taper);
        for (const side of [-1, 1]) {
          const perpX = Math.cos(toe.angle) * side;
          const perpZ = Math.sin(toe.angle) * side;
          dummy.position.set(
            dirX * dist + perpX * halfSpread,
            0.22 + (1 - u) * 0.008,
            dirZ * dist + perpZ * halfSpread + 0.35
          );
          dummy.rotation.set(0.08, -toe.angle + side * 0.34, 0);
          dummy.scale.set(
            (0.55 + 0.48 * taper) * (toe.padW / 0.4),
            1.0,
            1.05
          );
          dummy.updateMatrix();
          list.push(dummy.matrix.clone());
        }
      }
    }
    return list;
  }, []);

  useEffect(() => {
    const mesh = lamMeshRef.current;
    if (!mesh) return;
    lamMatrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.instanceMatrix.needsUpdate = true;
  }, [lamMatrices]);

  useEffect(() => {
    return () => {
      lamellaGeo.dispose();
    };
  }, [lamellaGeo]);

  useEffect(() => {
    if (!footGroupRef.current) return;
    const p = evalEase(
      easeInOutCubic,
      clamp((frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start), 0, 1)
    );
    footGroupRef.current.rotation.x = 0.2 - p * 0.12;
    footGroupRef.current.position.y = 0.02 + Math.sin(frame * 0.03) * 0.012;
  }, [frame]);

  if (!visible) return null;

  return (
    <group visible={visible}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
        <planeGeometry args={[22, 22]} />
        <meshStandardMaterial
          map={textures.wallColor}
          bumpMap={textures.wallBump}
          bumpScale={0.035}
          roughnessMap={textures.wallRoughness}
          roughness={0.88}
          metalness={0.03}
          color="#2B323A"
        />
      </mesh>

      <group ref={footGroupRef} position={[0, 0.02, 0]}>
        <mesh position={[0, 0.12, 1.08]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 1.0, 0.44]}>
          <capsuleGeometry args={[0.42, 1.25, 12, 20]} />
          <meshStandardMaterial
            map={textures.skinColor}
            bumpMap={textures.skinBump}
            bumpScale={0.028}
            roughnessMap={textures.skinRoughness}
            roughness={0.86}
            metalness={0.03}
            color="#7B755F"
          />
        </mesh>

        <mesh position={[0, 0.13, 0.36]} rotation={[Math.PI / 2, 0, 0]} scale={[1.0, 0.85, 0.3]}>
          <sphereGeometry args={[0.62, 24, 18]} />
          <meshStandardMaterial
            map={textures.skinColor}
            bumpMap={textures.skinBump}
            bumpScale={0.025}
            roughnessMap={textures.skinRoughness}
            roughness={0.85}
            metalness={0.03}
            color="#888168"
          />
        </mesh>

        {TOE_SPECS.map((toe, idx) => {
          const midDist = toe.length * 0.34;
          const padDist = toe.length * 0.68;
          const dirX = Math.sin(toe.angle);
          const dirZ = -Math.cos(toe.angle);
          return (
            <group key={idx}>
              <mesh
                position={[dirX * midDist, 0.13, dirZ * midDist + 0.35]}
                rotation={[Math.PI / 2, 0, toe.angle]}
                scale={[1, 1, 0.56]}
              >
                <capsuleGeometry args={[0.145, toe.length * 0.48, 8, 14]} />
                <meshStandardMaterial
                  map={textures.skinColor}
                  bumpMap={textures.skinBump}
                  bumpScale={0.026}
                  roughness={0.84}
                  metalness={0.03}
                  color="#878067"
                />
              </mesh>
              <mesh
                position={[dirX * padDist, 0.15, dirZ * padDist + 0.35]}
                rotation={[Math.PI / 2, 0, toe.angle]}
                scale={[1.15, 1.0, 0.34]}
              >
                <capsuleGeometry args={[toe.padW * 0.62, toe.padL * 0.48, 10, 16]} />
                <meshStandardMaterial
                  map={textures.skinColor}
                  bumpMap={textures.skinBump}
                  bumpScale={0.022}
                  roughness={0.8}
                  metalness={0.04}
                  color="#968F75"
                />
              </mesh>
              <mesh
                position={[
                  dirX * (padDist + toe.padL * 0.58),
                  0.13,
                  dirZ * (padDist + toe.padL * 0.58) + 0.35,
                ]}
                rotation={[Math.PI / 2 - 0.14, 0, toe.angle]}
                scale={[0.8, 1.0, 0.8]}
              >
                <coneGeometry args={[0.045, 0.19, 10]} />
                <meshStandardMaterial color="#4A4236" roughness={0.58} metalness={0.1} />
              </mesh>
            </group>
          );
        })}

        <instancedMesh
          ref={lamMeshRef}
          args={[lamellaGeo, undefined, totalLamellae]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            roughness={0.62}
            metalness={0.04}
            color="#D6CCB4"
          />
        </instancedMesh>
      </group>
    </group>
  );
};
