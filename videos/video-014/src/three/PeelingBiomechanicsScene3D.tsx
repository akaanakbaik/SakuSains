import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SCENES, clamp, easeInOutCubic, evalEase, smoothStep } from "../timeline";
import { SceneTextureBundle } from "./proceduralTextures";

interface PeelingProps {
  frame: number;
  visible: boolean;
  textures: SceneTextureBundle;
}

const SEGMENTS = 6;
const SETA_Z_OFFSETS = [-0.22, -0.11, 0, 0.11, 0.22];

export const PeelingBiomechanicsScene3D: React.FC<PeelingProps> = ({
  frame,
  visible,
  textures,
}) => {
  const segRefs = useRef<Array<THREE.Group | null>>([]);
  const setaGroupRefs = useRef<Array<THREE.Group | null>>([]);

  const bodyGeo = useMemo(() => {
    const geo = new THREE.CapsuleGeometry(0.18, 0.54, 10, 18);
    geo.rotateZ(Math.PI / 2);
    geo.scale(1.0, 0.92, 1.55);
    return geo;
  }, []);

  const lamGeo = useMemo(() => {
    const geo = new THREE.CapsuleGeometry(0.045, 0.42, 6, 12);
    geo.rotateZ(Math.PI / 2);
    geo.scale(1.0, 0.72, 1.45);
    return geo;
  }, []);

  const setaGeo = useMemo(() => {
    const geo = new THREE.CylinderGeometry(0.016, 0.024, 0.34, 8);
    geo.translate(0, -0.17, 0);
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      bodyGeo.dispose();
      lamGeo.dispose();
      setaGeo.dispose();
    };
  }, [bodyGeo, lamGeo, setaGeo]);

  useEffect(() => {
    if (!visible) return;
    const local = frame - SCENES.s7Start;
    const peelProgress = evalEase(
      easeInOutCubic,
      clamp((local - 100) / 215, 0, 1)
    );

    let prevX = -1.75;
    let prevY = 0.52;
    let cumAngle = 0;

    for (let i = 0; i < SEGMENTS; i++) {
      const segOrder = SEGMENTS - 1 - i;
      const segT = smoothStep((peelProgress - segOrder * 0.12) / 0.36);
      const localBend = i === 0 ? segT * 0.04 : segT * 0.22;
      cumAngle += localBend;

      const grp = segRefs.current[i];
      if (grp) {
        grp.position.set(prevX, prevY, 0);
        grp.rotation.set(0, 0, cumAngle);
      }

      const setaGrp = setaGroupRefs.current[i];
      if (setaGrp) {
        const detached = cumAngle > 0.52;
        const releaseT = clamp((cumAngle - 0.36) / 0.42, 0, 1);
        setaGrp.rotation.z = -0.82 + releaseT * 0.82;
        const nextHex = detached ? "#89B0CB" : "#E2A84B";
        setaGrp.children.forEach((child) => {
          if (child instanceof THREE.Mesh) {
            const mat = child.material as THREE.MeshStandardMaterial;
            mat.color.set(nextHex);
          }
        });
      }

      prevX += Math.cos(cumAngle) * 0.58;
      prevY += Math.sin(cumAngle) * 0.58;
    }
  }, [frame, visible]);

  if (!visible) return null;

  return (
    <group visible={visible}>
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[12, 0.28, 5.2]} />
        <meshStandardMaterial
          map={textures.wallColor}
          bumpMap={textures.wallBump}
          bumpScale={0.04}
          roughnessMap={textures.wallRoughness}
          roughness={0.88}
          metalness={0.03}
          color="#67635D"
        />
      </mesh>

      <mesh position={[0, 0.125, 0.38]}>
        <boxGeometry args={[10.5, 0.012, 0.05]} />
        <meshStandardMaterial color="#8F8877" roughness={0.7} />
      </mesh>

      {Array.from({ length: SEGMENTS }).map((_, i) => (
        <group
          key={i}
          ref={(el) => {
            segRefs.current[i] = el;
          }}
          position={[-1.75 + i * 0.58, 0.52, 0]}
        >
          <mesh geometry={bodyGeo} position={[0.29, 0.08, 0]} castShadow>
            <meshStandardMaterial
              map={textures.skinColor}
              bumpMap={textures.skinBump}
              bumpScale={0.028}
              roughness={0.82}
              metalness={0.03}
              color={i >= 4 ? "#B2A586" : "#8E886F"}
            />
          </mesh>

          <mesh geometry={lamGeo} position={[0.29, -0.075, 0]}>
            <meshStandardMaterial roughness={0.6} color="#E0D5BE" />
          </mesh>

          <group
            ref={(el) => {
              setaGroupRefs.current[i] = el;
            }}
            position={[0.29, -0.1, 0]}
            rotation={[0, 0, -0.82]}
          >
            {SETA_Z_OFFSETS.map((zOff, k) => (
              <mesh
                key={k}
                geometry={setaGeo}
                position={[0, 0, zOff]}
                scale={k === 2 ? [1, 1, 1] : [0.88, 0.94, 0.88]}
              >
                <meshStandardMaterial color="#E2A84B" roughness={0.48} metalness={0.06} />
              </mesh>
            ))}
          </group>
        </group>
      ))}
    </group>
  );
};
