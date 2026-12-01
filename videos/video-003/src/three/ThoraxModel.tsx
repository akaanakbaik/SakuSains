import React, { useMemo } from "react";
import * as THREE from "three";
import { AnatomicalMaterialSet } from "./AnatomicalMaterials";
import {
  PALETTE,
  clamp01,
  computeDiaphragmContraction,
  computeGlottisClosure,
} from "../timeline";

interface ThoraxModelProps {
  frame: number;
  materials: AnatomicalMaterialSet;
  showIntercostalHighlight: boolean;
  showAirflow: boolean;
  fadeOpacity: number;
}

function buildRibCurve(side: 1 | -1, index: number): THREE.CatmullRomCurve3 {
  const yBase = 1.18 - index * 0.28;
  const widthProfile = Math.sin(((index + 1.2) / 9.2) * Math.PI);
  const rx = 0.72 + widthProfile * 0.72;
  const rz = 0.58 + widthProfile * 0.44;

  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.14, yBase + 0.08, -rz * 0.85),
    new THREE.Vector3(side * rx * 0.72, yBase + 0.02, -rz * 0.52),
    new THREE.Vector3(side * rx, yBase - 0.12, 0.02),
    new THREE.Vector3(side * rx * 0.74, yBase - 0.2, rz * 0.62),
    new THREE.Vector3(
      side * (index < 6 ? 0.16 : 0.36 + (index - 5) * 0.16),
      yBase - 0.14,
      rz * 0.84
    ),
  ]);
}

function buildStaticDiaphragmGeometry(): THREE.BufferGeometry {
  const segX = 24;
  const segZ = 18;
  const geometry = new THREE.PlaneGeometry(2.68, 1.72, segX, segZ);
  geometry.rotateX(-Math.PI / 2);

  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);

    const nx = x / 1.34;
    const nz = z / 0.86;
    const rSq = nx * nx + nz * nz;

    if (rSq > 1.0) {
      const scale = 1 / Math.sqrt(rSq);
      pos.setX(i, x * scale);
      pos.setZ(i, z * scale);
    }

    const clampedR = Math.min(1, Math.sqrt(rSq));
    const baseDome = Math.pow(Math.max(0, 1 - clampedR * clampedR), 0.75);

    const rightPeak = Math.exp(
      -((nx + 0.42) * (nx + 0.42) * 3.8 + nz * nz * 2.4)
    );
    const leftPeak = Math.exp(
      -((nx - 0.44) * (nx - 0.44) * 3.8 + nz * nz * 2.4)
    );
    const centralDip = Math.exp(-(nx * nx * 8.5 + nz * nz * 4.0)) * 0.11;

    const domeHeight =
      baseDome * 0.36 + rightPeak * 0.42 + leftPeak * 0.32 - centralDip;
    const posteriorSlope = z < 0 ? z * 0.14 : 0;

    pos.setY(i, domeHeight + posteriorSlope);
  }

  geometry.computeVertexNormals();
  return geometry;
}

export const ThoraxModel: React.FC<ThoraxModelProps> = ({
  frame,
  materials,
  showIntercostalHighlight,
  showAirflow,
  fadeOpacity,
}) => {
  const contraction = computeDiaphragmContraction(frame);
  const glottisClosure = computeGlottisClosure(frame);
  const isSpasmPhase = frame >= 665 && frame < 828;
  const ribExpansion = contraction * (isSpasmPhase ? 1.15 : 0.7);

  const diaphragmGeo = useMemo(() => buildStaticDiaphragmGeometry(), []);
  const tendonGeo = useMemo(() => {
    const geo = buildStaticDiaphragmGeometry();
    geo.scale(0.48, 1.0, 0.44);
    geo.translate(0, 0.025, 0.04);
    return geo;
  }, []);

  const ribGeometries = useMemo(() => {
    const list: {
      key: string;
      geo: THREE.TubeGeometry;
      bandGeo: THREE.TubeGeometry | null;
    }[] = [];
    for (let i = 0; i < 8; i++) {
      for (const side of [-1, 1] as const) {
        const curve = buildRibCurve(side, i);
        const geo = new THREE.TubeGeometry(curve, 20, 0.042, 7, false);
        let bandGeo: THREE.TubeGeometry | null = null;
        if (i < 7) {
          const midCurve = buildRibCurve(side, i + 0.5);
          bandGeo = new THREE.TubeGeometry(midCurve, 16, 0.028, 6, false);
        }
        list.push({ key: `rib-${i}-${side}`, geo, bandGeo });
      }
    }
    return list;
  }, []);

  const diaphragmColor = useMemo(() => {
    const base = new THREE.Color(PALETTE.diaphragmMuscle);
    const active = new THREE.Color(PALETTE.diaphragmActive);
    return base.lerp(active, clamp01(contraction * 1.15));
  }, [contraction]);

  const intercostalColor = useMemo(() => {
    const base = new THREE.Color(PALETTE.intercostalMuscle);
    const active = new THREE.Color(PALETTE.intercostalActive);
    const amount = showIntercostalHighlight
      ? clamp01(0.35 + contraction * 0.9)
      : 0.1;
    return base.lerp(active, amount);
  }, [contraction, showIntercostalHighlight]);

  const domeScaleY = 1 - contraction * 0.62;
  const diaphragmDescentY = -0.82 - contraction * 0.34;
  const lungScaleY = 1 + contraction * 0.14;
  const lungScaleX = 1 + contraction * 0.065;
  const lungOffsetY = 0.22 - contraction * 0.08;

  const airflowSpeed = isSpasmPhase ? 0.095 : 0.042;
  const airflowBlocked = glottisClosure > 0.65;

  const airflowParticles = useMemo(() => {
    const items: {
      id: number;
      x: number;
      y: number;
      z: number;
      scale: number;
    }[] = [];
    for (let i = 0; i < 14; i++) {
      const rawPhase = ((frame * airflowSpeed + i / 14) % 1 + 1) % 1;
      const phase = airflowBlocked ? Math.min(rawPhase, 0.16) : rawPhase;
      const y = 1.92 - phase * 2.15;
      let x = Math.sin(i * 2.1 + frame * 0.1) * 0.055;
      if (y < 0.72) {
        const branchSign = i % 2 === 0 ? 1 : -1;
        const branchProgress = clamp01((0.72 - y) / 1.0);
        x = branchSign * (0.08 + branchProgress * 0.52);
      }
      const z = Math.cos(i * 1.7) * 0.05;
      const scale = isSpasmPhase ? 0.055 : 0.038;
      items.push({ id: i, x, y, z, scale });
    }
    return items;
  }, [frame, airflowSpeed, airflowBlocked, isSpasmPhase]);

  if (fadeOpacity <= 0.01) return null;

  return (
    <group position={[0, 0, 0]}>
      <group position={[0, 0.05, -0.92]}>
        {Array.from({ length: 10 }).map((_, idx) => (
          <mesh
            key={`vertebra-${idx}`}
            position={[0, 1.32 - idx * 0.27, 0]}
            material={materials.ribBone}
          >
            <cylinderGeometry args={[0.14, 0.15, 0.2, 10]} />
          </mesh>
        ))}
      </group>

      <group
        position={[0, ribExpansion * 0.05, 0]}
        scale={[
          1 + ribExpansion * 0.085,
          1 + ribExpansion * 0.035,
          1 + ribExpansion * 0.065,
        ]}
      >
        <mesh position={[0, 0.42, 0.88]} material={materials.ribBoneFront}>
          <boxGeometry args={[0.24, 1.35, 0.09]} />
        </mesh>

        {ribGeometries.map((rib) => (
          <group key={rib.key}>
            <mesh geometry={rib.geo} material={materials.ribBoneFront} />
            {rib.bandGeo && (
              <mesh geometry={rib.bandGeo}>
                <meshStandardMaterial
                  color={intercostalColor}
                  roughness={0.68}
                  metalness={0.03}
                  transparent
                  opacity={
                    showIntercostalHighlight
                      ? 0.42 + contraction * 0.35
                      : 0.16
                  }
                />
              </mesh>
            )}
          </group>
        ))}
      </group>

      <group position={[0, 1.38, -0.04]}>
        <mesh material={materials.tracheaCartilage}>
          <cylinderGeometry args={[0.14, 0.15, 1.15, 14]} />
        </mesh>
        {Array.from({ length: 8 }).map((_, idx) => (
          <mesh
            key={`trachea-ring-${idx}`}
            position={[0, 0.48 - idx * 0.13, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            material={materials.ribBone}
          >
            <torusGeometry args={[0.155, 0.022, 8, 16]} />
          </mesh>
        ))}
        <mesh
          position={[-0.24, -0.68, 0]}
          rotation={[0, 0, -0.58]}
          material={materials.tracheaCartilage}
        >
          <cylinderGeometry args={[0.095, 0.085, 0.52, 10]} />
        </mesh>
        <mesh
          position={[0.24, -0.68, 0]}
          rotation={[0, 0, 0.58]}
          material={materials.tracheaCartilage}
        >
          <cylinderGeometry args={[0.095, 0.085, 0.52, 10]} />
        </mesh>
      </group>

      <group position={[0, lungOffsetY, -0.05]} scale={[lungScaleX, lungScaleY, 1]}>
        <group position={[-0.64, 0.04, 0]}>
          <mesh scale={[0.58, 0.98, 0.52]} material={materials.lungRight}>
            <sphereGeometry args={[0.88, 20, 18]} />
          </mesh>
          <mesh
            position={[0.04, 0.54, 0]}
            scale={[0.42, 0.54, 0.42]}
            material={materials.lungRight}
          >
            <sphereGeometry args={[0.72, 16, 14]} />
          </mesh>
        </group>

        <group position={[0.62, 0.0, 0]}>
          <mesh scale={[0.53, 0.94, 0.5]} material={materials.lungLeft}>
            <sphereGeometry args={[0.88, 20, 18]} />
          </mesh>
          <mesh
            position={[-0.04, 0.52, 0]}
            scale={[0.38, 0.52, 0.4]}
            material={materials.lungLeft}
          >
            <sphereGeometry args={[0.7, 16, 14]} />
          </mesh>
        </group>
      </group>

      <group position={[0, diaphragmDescentY, -0.04]} scale={[1, domeScaleY, 1]}>
        <mesh geometry={diaphragmGeo}>
          <meshStandardMaterial
            color={diaphragmColor}
            roughness={0.62}
            metalness={0.04}
            side={THREE.DoubleSide}
            emissive={diaphragmColor}
            emissiveIntensity={isSpasmPhase ? contraction * 0.28 : 0.06}
          />
        </mesh>
        <mesh geometry={tendonGeo} material={materials.centralTendon} />
      </group>

      {showAirflow &&
        airflowParticles.map((p) => (
          <mesh
            key={`air-${p.id}`}
            position={[p.x, p.y, p.z + 0.16]}
            material={materials.airflowParticle}
          >
            <sphereGeometry args={[p.scale, 8, 8]} />
          </mesh>
        ))}
    </group>
  );
};
