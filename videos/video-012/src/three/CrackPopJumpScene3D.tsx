import React, { useMemo } from "react";
import { POP_TIMING, SCENES, clamp, easeOutBack, easeOutCubic, evalEase, seededRandom } from "../timeline";
import {
  POPCORN_FOAM_LOBES,
  buildCrackCurveGeometry,
  buildCraggyFoamGeometry,
  buildOrganicKernelGeometry,
} from "./KernelGeometry";
import { KernelTextureSet } from "./proceduralTextures";

interface CrackPopJumpScene3DProps {
  frame: number;
  visible: boolean;
  textures: KernelTextureSet;
}

export const CrackPopJumpScene3D: React.FC<CrackPopJumpScene3DProps> = ({
  frame,
  visible,
  textures,
}) => {
  const hullGeo = useMemo(() => buildOrganicKernelGeometry(1.12, false, 48, 36), []);
  const crackGeo = useMemo(() => buildCrackCurveGeometry(), []);
  const foamGeo = useMemo(() => buildCraggyFoamGeometry(2), []);

  const steamParticles = useMemo(() => {
    return Array.from({ length: 56 }, (_, i) => {
      const theta = seededRandom(i * 4.3 + 1) * Math.PI * 2;
      const phi = seededRandom(i * 7.9 + 2) * Math.PI * 0.85;
      return {
        dx: Math.sin(phi) * Math.cos(theta),
        dy: Math.abs(Math.cos(phi)) * 0.95 + 0.15,
        dz: Math.sin(phi) * Math.sin(theta),
        speed: 1.4 + seededRandom(i * 5.1 + 3) * 2.6,
        size: 0.08 + seededRandom(i * 2.7 + 5) * 0.14,
        delay: seededRandom(i * 9.1 + 7) * 0.18,
      };
    });
  }, []);

  const crackProg = clamp(
    (frame - POP_TIMING.crackStart) / (POP_TIMING.popBurst - POP_TIMING.crackStart),
    0,
    1
  );
  const expandRaw = clamp(
    (frame - POP_TIMING.popBurst) / (POP_TIMING.expandEnd - POP_TIMING.popBurst),
    0,
    1
  );
  const expand = evalEase(easeOutBack, expandRaw);

  const jumpU = clamp(
    (frame - POP_TIMING.jumpStart) / (POP_TIMING.jumpEnd - POP_TIMING.jumpStart),
    0,
    1
  );
  const jumpHeight =
    frame >= POP_TIMING.jumpStart && frame <= POP_TIMING.jumpEnd
      ? Math.sin(jumpU * Math.PI) * 1.95
      : frame > POP_TIMING.jumpEnd
        ? Math.sin((frame - POP_TIMING.jumpEnd) * 0.04) * 0.1
        : 0;
  const spinY =
    frame >= POP_TIMING.jumpStart
      ? Math.min(jumpU, 1) * Math.PI * 2.15 + Math.max(0, frame - POP_TIMING.jumpEnd) * 0.009
      : 0;
  const spinX =
    frame >= POP_TIMING.jumpStart
      ? Math.sin(jumpU * Math.PI) * 0.65
      : 0;

  const legStretch =
    frame >= POP_TIMING.popBurst && frame <= POP_TIMING.jumpStart + 26
      ? Math.sin(
          clamp((frame - POP_TIMING.popBurst) / 48, 0, 1) * Math.PI
        )
      : 0;

  const steamAge = clamp((frame - POP_TIMING.popBurst) / (SCENES.s5aEnd - POP_TIMING.popBurst), 0, 1);
  const postSettle = evalEase(easeOutCubic, clamp((frame - POP_TIMING.popBurst) / 36, 0, 1));
  const hullScale = 1 - postSettle * 0.42;
  const hullDropY = -0.35 - postSettle * 0.18;

  const preShake =
    frame < POP_TIMING.popBurst
      ? Math.sin(frame * 1.15) * 0.04 * (0.35 + crackProg * 0.65)
      : 0;

  return (
    <group visible={visible}>
      <mesh position={[0, -1.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[7.5, 64]} />
        <meshStandardMaterial
          map={textures.castIronMap}
          bumpMap={textures.castIronBump}
          bumpScale={0.05}
          roughness={0.82}
          metalness={0.32}
        />
      </mesh>

      <group position={[preShake, jumpHeight - 0.15, 0]} rotation={[spinX, spinY, 0]}>
        <group scale={[hullScale, hullScale, hullScale]} position={[0, hullDropY + 0.35, 0]}>
          <mesh geometry={hullGeo}>
            <meshPhysicalMaterial
              map={textures.pericarpMap}
              bumpMap={textures.pericarpBump}
              bumpScale={0.04}
              roughness={0.5}
              clearcoat={0.2}
              emissive="#E85D2A"
              emissiveIntensity={frame < POP_TIMING.popBurst ? 0.25 + crackProg * 0.32 : 0.06}
            />
          </mesh>

          {crackProg > 0.02 && frame < POP_TIMING.popBurst + 34 ? (
            <mesh geometry={crackGeo} scale={[1 + crackProg * 0.04, 1 + crackProg * 0.04, 1 + crackProg * 0.04]}>
              <meshBasicMaterial
                color="#FFD29D"
                transparent
                opacity={clamp(crackProg * 1.2 - Math.max(0, (frame - POP_TIMING.popBurst) / 34), 0, 1)}
              />
            </mesh>
          ) : null}
        </group>

        {expandRaw > 0.01 ? (
          <group scale={[expand * 1.02, expand * 1.02, expand * 1.02]}>
            {POPCORN_FOAM_LOBES.map((lobe, idx) => (
              <mesh
                key={idx}
                geometry={foamGeo}
                position={lobe.pos}
                rotation={lobe.rot}
                scale={lobe.scale}
              >
                <meshStandardMaterial
                  map={textures.foamMap}
                  bumpMap={textures.foamBump}
                  bumpScale={0.055}
                  color="#F7F1E1"
                  roughness={0.92}
                  metalness={0}
                />
              </mesh>
            ))}
          </group>
        ) : null}

        {legStretch > 0.04 ? (
          <mesh
            position={[0, -0.78 - legStretch * 0.32, 0.05]}
            scale={[0.26, 0.32 + legStretch * 0.62, 0.26]}
          >
            <cylinderGeometry args={[0.7, 0.95, 1.0, 16]} />
            <meshStandardMaterial
              map={textures.foamMap}
              color="#F5EBD0"
              roughness={0.82}
              metalness={0}
            />
          </mesh>
        ) : null}
      </group>

      {frame >= POP_TIMING.popBurst ? (
        <group position={[0, -0.05, 0]}>
          {steamParticles.map((p, idx) => {
            const local = clamp((steamAge - p.delay) / 0.62, 0, 1);
            if (local <= 0 || local >= 1) return null;
            const spread = evalEase(easeOutCubic, local) * p.speed;
            const opacity = (1 - local) * 0.34;
            return (
              <mesh
                key={idx}
                position={[p.dx * spread, p.dy * spread, p.dz * spread]}
                scale={[1 + local * 1.4, 1 + local * 1.4, 1 + local * 1.4]}
              >
                <sphereGeometry args={[p.size, 8, 8]} />
                <meshBasicMaterial
                  color="#F7F1E1"
                  transparent
                  opacity={opacity}
                  depthWrite={false}
                />
              </mesh>
            );
          })}
        </group>
      ) : null}
    </group>
  );
};
