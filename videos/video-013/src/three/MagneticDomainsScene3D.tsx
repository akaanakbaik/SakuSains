import React, { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import {
  PALETTE,
  SCENES,
  clamp,
  easeInOutCubic,
  easeOutCubic,
  evalEase,
  lerp,
  posMod,
} from "../timeline";
import { SceneTextures } from "./proceduralTextures";

interface MagneticDomainsScene3DProps {
  frame: number;
  visible: boolean;
  textures: SceneTextures;
}

interface DomainCell {
  cx: number;
  cy: number;
  cz: number;
  baseScale: number;
  initAngle: number;
  alignedSeed: boolean;
  tint: string;
}

const DOMAIN_CELLS: DomainCell[] = [
  { cx: -1.65, cy: 1.45, cz: 0, baseScale: 1.0, initAngle: 2.35, alignedSeed: false, tint: "#5E6D80" },
  { cx: 0.0, cy: 1.52, cz: 0, baseScale: 1.05, initAngle: 0.25, alignedSeed: true, tint: "#4D7E8F" },
  { cx: 1.62, cy: 1.42, cz: 0, baseScale: 0.98, initAngle: -1.85, alignedSeed: false, tint: "#6A5D52" },
  { cx: -1.68, cy: -0.02, cz: 0, baseScale: 1.06, initAngle: -0.35, alignedSeed: true, tint: "#4D7E8F" },
  { cx: 0.02, cy: 0.02, cz: 0, baseScale: 1.12, initAngle: 2.75, alignedSeed: false, tint: "#6B6056" },
  { cx: 1.65, cy: -0.05, cz: 0, baseScale: 1.02, initAngle: 0.14, alignedSeed: true, tint: "#4D7E8F" },
  { cx: -1.58, cy: -1.48, cz: 0, baseScale: 0.98, initAngle: 1.45, alignedSeed: false, tint: "#5E6D80" },
  { cx: 0.04, cy: -1.50, cz: 0, baseScale: 1.04, initAngle: -2.65, alignedSeed: false, tint: "#6A5D52" },
  { cx: 1.60, cy: -1.45, cz: 0, baseScale: 1.0, initAngle: 0.4, alignedSeed: true, tint: "#4D7E8F" },
];

export const MagneticDomainsScene3D: React.FC<MagneticDomainsScene3DProps> = ({
  frame,
  visible,
  textures,
}) => {
  const arrowShaftsRef = useRef<THREE.InstancedMesh | null>(null);
  const arrowHeadsRef = useRef<THREE.InstancedMesh | null>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const alignProgress =
    frame < SCENES.s5Start
      ? 0
      : evalEase(easeInOutCubic, clamp((frame - (SCENES.s5Start + 28)) / 235));

  const sweepAlpha =
    frame < SCENES.s5Start
      ? 0
      : evalEase(easeOutCubic, clamp((frame - SCENES.s5Start) / 48));

  const dipoleData = useMemo(() => {
    const items: {
      cellIdx: number;
      lx: number;
      ly: number;
      lz: number;
      jitter: number;
    }[] = [];
    DOMAIN_CELLS.forEach((_, cIdx) => {
      for (let gx = -1; gx <= 1; gx++) {
        for (let gy = -1; gy <= 1; gy++) {
          items.push({
            cellIdx: cIdx,
            lx: gx * 0.42,
            ly: gy * 0.42,
            lz: 0.34,
            jitter: ((cIdx * 7 + gx * 3 + gy * 5) % 9) * 0.015,
          });
        }
      }
    });
    return items;
  }, []);

  useEffect(() => {
    if (!visible || !arrowShaftsRef.current || !arrowHeadsRef.current) return;
    const shafts = arrowShaftsRef.current;
    const heads = arrowHeadsRef.current;
    const targetDir = new THREE.Vector3(1, 0, 0);
    const up = new THREE.Vector3(0, 1, 0);
    const q = new THREE.Quaternion();

    dipoleData.forEach((d, idx) => {
      const cell = DOMAIN_CELLS[d.cellIdx];
      const wobble = Math.sin(frame * 0.04 + d.jitter * 30) * 0.03 * (1 - alignProgress);
      const localAlign = cell.alignedSeed
        ? clamp(alignProgress * 1.4)
        : clamp((alignProgress - 0.12) / 0.88);
      const angle = lerp(cell.initAngle, 0, evalEase(easeInOutCubic, localAlign)) + wobble;
      const spread = cell.alignedSeed ? lerp(1.0, 1.1, alignProgress) : lerp(1.0, 0.88, alignProgress);
      const px = cell.cx + d.lx * spread;
      const py = cell.cy + d.ly * spread;
      const pz = cell.cz + d.lz;

      targetDir.set(Math.cos(angle), Math.sin(angle), 0).normalize();
      q.setFromUnitVectors(up, targetDir);

      dummy.position.set(px, py, pz);
      dummy.quaternion.copy(q);
      dummy.scale.set(0.03, 0.24, 0.03);
      dummy.updateMatrix();
      shafts.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(px + targetDir.x * 0.145, py + targetDir.y * 0.145, pz);
      dummy.quaternion.copy(q);
      dummy.scale.set(0.068, 0.115, 0.068);
      dummy.updateMatrix();
      heads.setMatrixAt(idx, dummy.matrix);
    });

    shafts.instanceMatrix.needsUpdate = true;
    heads.instanceMatrix.needsUpdate = true;
  }, [visible, frame, alignProgress, dipoleData, dummy]);

  return (
    <group visible={visible}>
      <mesh position={[0, 0, -0.42]}>
        <boxGeometry args={[6.1, 5.4, 0.45]} />
        <meshStandardMaterial
          map={textures.ironMap}
          bumpMap={textures.grainBump}
          bumpScale={0.04}
          roughness={0.55}
          metalness={0.82}
          color="#2A313C"
        />
      </mesh>

      <mesh position={[0, 2.74, -0.18]}>
        <boxGeometry args={[6.3, 0.12, 0.96]} />
        <meshStandardMaterial color="#707B89" roughness={0.38} metalness={0.88} />
      </mesh>
      <mesh position={[0, -2.74, -0.18]}>
        <boxGeometry args={[6.3, 0.12, 0.96]} />
        <meshStandardMaterial color="#707B89" roughness={0.38} metalness={0.88} />
      </mesh>

      {DOMAIN_CELLS.map((cell, idx) => {
        const sizeFactor = cell.alignedSeed
          ? lerp(cell.baseScale, cell.baseScale * 1.04, alignProgress)
          : lerp(cell.baseScale, cell.baseScale * 0.82, alignProgress);
        const col = cell.alignedSeed || alignProgress > 0.55 ? "#2B5668" : cell.tint;
        return (
          <group key={idx} position={[cell.cx, cell.cy, cell.cz]}>
            <mesh>
              <boxGeometry args={[1.42 * sizeFactor, 1.28 * sizeFactor, 0.46]} />
              <meshStandardMaterial
                color={col}
                roughness={0.42}
                metalness={0.62}
                bumpMap={textures.grainBump}
                bumpScale={0.025}
              />
            </mesh>
            <mesh position={[0, 0, 0.24]}>
              <boxGeometry args={[1.46 * sizeFactor, 1.32 * sizeFactor, 0.015]} />
              <meshStandardMaterial
                color={cell.alignedSeed ? PALETTE.fieldCyan : PALETTE.fieldAmber}
                transparent
                opacity={cell.alignedSeed ? 0.14 + alignProgress * 0.2 : 0.16 * (1 - alignProgress) + 0.06}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      })}

      <instancedMesh ref={arrowShaftsRef} args={[undefined, undefined, dipoleData.length]}>
        <cylinderGeometry args={[1, 1, 1, 8]} />
        <meshStandardMaterial
          color={PALETTE.white}
          roughness={0.35}
          metalness={0.25}
          emissive={alignProgress > 0.35 ? PALETTE.fieldCyan : PALETTE.fieldAmber}
          emissiveIntensity={0.22 + alignProgress * 0.24}
        />
      </instancedMesh>
      <instancedMesh ref={arrowHeadsRef} args={[undefined, undefined, dipoleData.length]}>
        <coneGeometry args={[1, 1, 8]} />
        <meshStandardMaterial
          color={PALETTE.white}
          roughness={0.32}
          metalness={0.25}
          emissive={alignProgress > 0.35 ? PALETTE.fieldCyan : PALETTE.fieldAmber}
          emissiveIntensity={0.28 + alignProgress * 0.28}
        />
      </instancedMesh>

      {sweepAlpha > 0.02 && (
        <group>
          {[-1.8, -0.6, 0.6, 1.8].map((yPos, i) => {
            const xOffset = posMod(frame * 0.045 + i * 1.6, 8.2) - 4.1;
            return (
              <mesh key={i} position={[xOffset, yPos, 0.68]} rotation={[0, 0, -Math.PI / 2]}>
                <coneGeometry args={[0.14, 0.44, 12]} />
                <meshBasicMaterial
                  color={PALETTE.fieldCyan}
                  transparent
                  opacity={sweepAlpha * 0.62}
                  depthWrite={false}
                />
              </mesh>
            );
          })}
          {[-1.8, -0.6, 0.6, 1.8].map((yPos, i) => (
            <mesh key={`line-${i}`} position={[0, yPos, 0.62]}>
              <boxGeometry args={[8.4, 0.022, 0.022]} />
              <meshBasicMaterial
                color={PALETTE.fieldCyan}
                transparent
                opacity={sweepAlpha * 0.26}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};
