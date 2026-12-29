import React, { useMemo } from "react";
import * as THREE from "three";
import { SCENES, clamp, easeInOutQuad, evalEase, seededRandom } from "../timeline";
import { buildCutawayCapGeometry, buildOrganicKernelGeometry } from "./KernelGeometry";
import { KernelTextureSet } from "./proceduralTextures";

interface CutawayAnatomyScene3DProps {
  frame: number;
  visible: boolean;
  textures: KernelTextureSet;
}

export const CutawayAnatomyScene3D: React.FC<CutawayAnatomyScene3DProps> = ({
  frame,
  visible,
  textures,
}) => {
  const outerRimGeo = useMemo(() => buildCutawayCapGeometry(1.16), []);
  const outerShellGeo = useMemo(() => buildOrganicKernelGeometry(1.16, true, 48, 36), []);
  const starchCoreGeo = useMemo(() => buildOrganicKernelGeometry(1.0, true, 40, 28), []);
  const frontShellGeo = useMemo(() => buildOrganicKernelGeometry(1.16, false, 48, 36), []);
  const capGeo = useMemo(() => buildCutawayCapGeometry(1.0), []);

  const droplets = useMemo(() => {
    const items: Array<{ x: number; y: number; z: number; r: number; phase: number }> = [];
    for (let i = 0; i < 36; i++) {
      const ang = seededRandom(i * 4.1 + 1) * Math.PI * 2;
      const rad = Math.sqrt(seededRandom(i * 7.3 + 2)) * 0.68;
      const x = Math.cos(ang) * rad;
      const y = Math.sin(ang) * rad * 0.92 + 0.14;
      if (y < -0.45) continue;
      items.push({
        x,
        y,
        z: 0.14 + seededRandom(i * 9.7 + 3) * 0.16,
        r: 0.036 + seededRandom(i * 3.9 + 5) * 0.026,
        phase: seededRandom(i * 6.3 + 8) * Math.PI * 2,
      });
    }
    return items;
  }, []);

  const inS4 = frame >= SCENES.s4Start;
  const s3U = clamp((frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start), 0, 1);
  const s4U = inS4 ? clamp((frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start), 0, 1) : 0;

  const frontReveal = inS4 ? 0 : 1 - evalEase(easeInOutQuad, clamp(s3U / 0.28, 0, 1));
  const pressure = inS4 ? evalEase(easeInOutQuad, s4U) : 0;
  const bulge = 1 + pressure * 0.08;
  const tremor =
    pressure > 0.65 ? Math.sin(frame * 0.95) * 0.022 * ((pressure - 0.65) / 0.35) : 0;

  const starchColor = pressure > 0.25 ? "#F1DFA8" : "#F7F1E1";

  return (
    <group visible={visible} position={[tremor, 0.22, 0]} scale={[bulge, bulge, bulge]}>
      <group rotation={[0.04, 0, 0]}>
        <mesh geometry={outerShellGeo}>
          <meshPhysicalMaterial
            map={textures.pericarpMap}
            bumpMap={textures.pericarpBump}
            bumpScale={0.04}
            roughness={0.5}
            metalness={0.02}
            clearcoat={0.2}
            side={THREE.DoubleSide}
            emissive="#E85D2A"
            emissiveIntensity={pressure * 0.42}
          />
        </mesh>

        <mesh geometry={outerRimGeo} position={[0, 0, 0.01]}>
          <meshPhysicalMaterial
            map={textures.pericarpMap}
            bumpMap={textures.pericarpBump}
            bumpScale={0.03}
            color="#D98A2B"
            roughness={0.48}
            metalness={0.02}
            clearcoat={0.18}
            emissive="#E85D2A"
            emissiveIntensity={pressure * 0.46}
          />
        </mesh>

        <mesh geometry={starchCoreGeo} position={[0, 0, 0.04]}>
          <meshStandardMaterial
            map={textures.starchMap}
            bumpMap={textures.starchBump}
            bumpScale={0.03}
            color={starchColor}
            roughness={0.88 - pressure * 0.32}
            metalness={0}
            side={THREE.DoubleSide}
            emissive="#E85D2A"
            emissiveIntensity={pressure * 0.14}
          />
        </mesh>

        <mesh geometry={capGeo} position={[0, 0, 0.08]}>
          <meshStandardMaterial
            map={textures.starchMap}
            bumpMap={textures.starchBump}
            bumpScale={0.03}
            color={starchColor}
            roughness={0.86 - pressure * 0.34}
            metalness={0}
          />
        </mesh>

        <mesh position={[-0.02, -0.7, 0.16]} scale={[0.34, 0.28, 0.14]}>
          <sphereGeometry args={[1, 24, 18]} />
          <meshStandardMaterial color="#C48F3A" roughness={0.78} metalness={0} />
        </mesh>

        {droplets.map((d, i) => {
          const vib = 0.014 + pressure * 0.095;
          const dx = Math.sin(frame * (0.08 + pressure * 0.38) + d.phase) * vib;
          const dy = Math.cos(frame * (0.09 + pressure * 0.42) + d.phase * 1.4) * vib;
          const rScale = 1 + pressure * 0.45;
          const isVapor = pressure > 0.38;
          return (
            <mesh key={i} position={[d.x + dx, d.y + dy, d.z]} scale={[rScale, rScale, rScale]}>
              <sphereGeometry args={[d.r, 12, 10]} />
              <meshStandardMaterial
                color={isVapor ? "#FFE8C8" : "#67B9E0"}
                transparent
                opacity={isVapor ? 0.56 + pressure * 0.24 : 0.88}
                roughness={0.28}
                emissive={isVapor ? "#E85D2A" : "#38BDF8"}
                emissiveIntensity={isVapor ? pressure * 0.3 : 0.2}
                depthWrite={false}
              />
            </mesh>
          );
        })}

        {frontReveal > 0.02 ? (
          <mesh geometry={frontShellGeo} position={[0, 0, frontReveal * 0.04]} scale={[1.006, 1.006, 1.006]}>
            <meshPhysicalMaterial
              map={textures.pericarpMap}
              roughness={0.5}
              clearcoat={0.2}
              transparent
              opacity={frontReveal}
              depthWrite={false}
            />
          </mesh>
        ) : null}
      </group>
    </group>
  );
};
