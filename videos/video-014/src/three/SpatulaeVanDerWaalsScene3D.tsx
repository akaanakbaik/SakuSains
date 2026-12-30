import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SCENES, clamp, easeInOutCubic, evalEase, smoothStep } from "../timeline";
import { SceneTextureBundle } from "./proceduralTextures";

interface SpatulaeProps {
  frame: number;
  visible: boolean;
  textures: SceneTextureBundle;
}

const surfaceHeight = (x: number, z: number): number =>
  Math.sin(x * 1.45) * 0.04 +
  Math.cos(z * 1.65 + 0.5) * 0.035 +
  Math.sin((x + z) * 2.9) * 0.014;

const buildTaperedTube = (
  points: THREE.Vector3[],
  rStart: number,
  rEnd: number,
  radialSegs = 12,
  tubularSegs = 18
) => {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegs, 1.0, radialSegs, false);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const ringIdx = Math.floor(i / (radialSegs + 1));
    const t = clamp(ringIdx / tubularSegs, 0, 1);
    const center = curve.getPointAt(t);
    const r = rStart + (rEnd - rStart) * t;
    pos.setXYZ(
      i,
      center.x + (pos.getX(i) - center.x) * r,
      center.y + (pos.getY(i) - center.y) * r,
      center.z + (pos.getZ(i) - center.z) * r
    );
  }
  geo.computeVertexNormals();
  return geo;
};

const PRIMARY_BRANCHES = [
  { px: -0.56, pz: -0.14, children: [{ bx: -0.9, bz: -0.34, yaw: -0.26, hero: false }, { bx: -0.44, bz: 0.24, yaw: -0.12, hero: true }] },
  { px: 0.0, pz: -0.02, children: [{ bx: -0.1, bz: -0.42, yaw: -0.08, hero: false }, { bx: 0.02, bz: 0.02, yaw: 0.02, hero: true }, { bx: 0.22, bz: 0.42, yaw: 0.14, hero: false }] },
  { px: 0.56, pz: -0.1, children: [{ bx: 0.48, bz: 0.26, yaw: 0.16, hero: true }, { bx: 0.88, bz: -0.28, yaw: 0.28, hero: false }] },
];

export const SpatulaeVanDerWaalsScene3D: React.FC<SpatulaeProps> = ({
  frame,
  visible,
  textures,
}) => {
  const clusterRef = useRef<THREE.Group | null>(null);
  const dipoleRefs = useRef<Array<THREE.Mesh | null>>([]);

  const wallGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(7.5, 7.5, 42, 42);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, surfaceHeight(x, z));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const trunkGeo = useMemo(
    () =>
      buildTaperedTube(
        [
          new THREE.Vector3(-0.26, 3.15, -0.3),
          new THREE.Vector3(-0.13, 2.38, -0.15),
          new THREE.Vector3(-0.03, 1.72, -0.05),
          new THREE.Vector3(0.0, 1.32, 0.0),
        ],
        0.16,
        0.095,
        14,
        22
      ),
    []
  );

  const primaryGeos = useMemo(
    () =>
      PRIMARY_BRANCHES.map((pb) =>
        buildTaperedTube(
          [
            new THREE.Vector3(0, 1.35, 0),
            new THREE.Vector3(pb.px * 0.48, 1.12, pb.pz * 0.48),
            new THREE.Vector3(pb.px, 0.84, pb.pz),
          ],
          0.072,
          0.044,
          10,
          16
        )
      ),
    []
  );

  const subBranches = useMemo(() => {
    const list: Array<{ geo: THREE.BufferGeometry; bx: number; bz: number; yaw: number; hero: boolean }> = [];
    for (const pb of PRIMARY_BRANCHES) {
      for (const ch of pb.children) {
        const gy = surfaceHeight(ch.bx, ch.bz) + 0.036;
        const dx = ch.bx - pb.px;
        const dz = ch.bz - pb.pz;
        list.push({
          geo: buildTaperedTube(
            [
              new THREE.Vector3(pb.px, 0.85, pb.pz),
              new THREE.Vector3(pb.px + dx * 0.34, 0.62, pb.pz + dz * 0.34),
              new THREE.Vector3(pb.px + dx * 0.78, gy + 0.24, pb.pz + dz * 0.78 - 0.03),
              new THREE.Vector3(ch.bx, gy + 0.015, ch.bz - 0.06),
            ],
            0.04,
            0.019,
            10,
            16
          ),
          bx: ch.bx,
          bz: ch.bz,
          yaw: ch.yaw,
          hero: ch.hero,
        });
      }
    }
    return list;
  }, []);

  const spatulaGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.025, -0.1);
    shape.bezierCurveTo(-0.12, -0.02, -0.22, 0.1, -0.14, 0.18);
    shape.bezierCurveTo(-0.06, 0.23, 0.06, 0.23, 0.14, 0.18);
    shape.bezierCurveTo(0.22, 0.1, 0.12, -0.02, 0.025, -0.1);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.008,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.004,
      bevelThickness: 0.003,
    });
    geo.rotateX(Math.PI / 2);
    geo.center();
    return geo;
  }, []);

  const surfaceMolecules = useMemo(() => {
    const pts: Array<{ x: number; y: number; z: number }> = [];
    for (let gx = -3; gx <= 3; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        const x = gx * 0.34;
        const z = gz * 0.34;
        pts.push({ x, y: surfaceHeight(x, z) - 0.032, z });
      }
    }
    return pts;
  }, []);

  useEffect(() => {
    return () => {
      wallGeo.dispose();
      trunkGeo.dispose();
      spatulaGeo.dispose();
      primaryGeos.forEach((g) => g.dispose());
      subBranches.forEach((b) => b.geo.dispose());
    };
  }, [wallGeo, trunkGeo, spatulaGeo, primaryGeos, subBranches]);

  useEffect(() => {
    if (!visible || !clusterRef.current) return;
    const approach = evalEase(
      easeInOutCubic,
      clamp((frame - SCENES.s5Start) / 210, 0, 1)
    );
    clusterRef.current.position.y = (1 - approach) * 0.36;
    clusterRef.current.rotation.z = Math.sin(frame * 0.026) * 0.012;

    const vdwActive = smoothStep((frame - SCENES.s6Start) / 55);
    dipoleRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const pulse = 0.5 + 0.5 * Math.sin(frame * 0.09 + idx * 1.6);
      mesh.scale.set(0.88 + 0.2 * pulse, 1, 0.88 + 0.2 * pulse);
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.opacity = vdwActive * (0.34 + 0.22 * pulse);
    });
  }, [frame, visible]);

  if (!visible) return null;

  const isVdwShot = frame >= SCENES.s6Start;

  return (
    <group visible={visible}>
      <mesh geometry={wallGeo} receiveShadow>
        <meshStandardMaterial
          map={textures.wallColor}
          bumpMap={textures.wallBump}
          bumpScale={0.048}
          roughnessMap={textures.wallRoughness}
          roughness={0.88}
          metalness={0.04}
          color="#9A9081"
        />
      </mesh>

      {isVdwShot
        ? surfaceMolecules.map((m, i) => (
            <mesh key={i} position={[m.x, m.y, m.z]}>
              <sphereGeometry args={[0.062, 12, 10]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#6D8FA8" : "#8FA3B2"}
                roughness={0.5}
                metalness={0.12}
                transparent
                opacity={0.76}
              />
            </mesh>
          ))
        : null}

      <group ref={clusterRef}>
        <mesh geometry={trunkGeo} castShadow>
          <meshStandardMaterial
            map={textures.keratinColor}
            bumpMap={textures.keratinBump}
            bumpScale={0.025}
            roughness={0.54}
            metalness={0.06}
            color="#C99242"
          />
        </mesh>

        <mesh position={[0, 1.32, 0]} scale={[1.08, 1.15, 1.08]}>
          <sphereGeometry args={[0.098, 14, 12]} />
          <meshStandardMaterial
            map={textures.keratinColor}
            roughness={0.52}
            metalness={0.06}
            color="#CC9646"
          />
        </mesh>

        {primaryGeos.map((geo, i) => {
          const pb = PRIMARY_BRANCHES[i];
          return (
            <group key={`p-${i}`}>
              <mesh geometry={geo} castShadow>
                <meshStandardMaterial
                  map={textures.keratinColor}
                  bumpMap={textures.keratinBump}
                  bumpScale={0.022}
                  roughness={0.5}
                  metalness={0.06}
                  color="#D29B49"
                />
              </mesh>
              <mesh position={[pb.px, 0.84, pb.pz]} scale={[1.06, 1.12, 1.06]}>
                <sphereGeometry args={[0.048, 12, 10]} />
                <meshStandardMaterial
                  map={textures.keratinColor}
                  roughness={0.48}
                  metalness={0.06}
                  color="#D69F4E"
                />
              </mesh>
            </group>
          );
        })}

        {subBranches.map((sb, idx) => {
          const gy = surfaceHeight(sb.bx, sb.bz) + 0.036;
          return (
            <group key={`s-${idx}`}>
              <mesh geometry={sb.geo} castShadow>
                <meshStandardMaterial
                  map={textures.keratinColor}
                  roughness={0.48}
                  metalness={0.06}
                  color="#DDA755"
                />
              </mesh>
              <mesh
                geometry={spatulaGeo}
                position={[sb.bx, gy, sb.bz + 0.04]}
                rotation={[0.04, sb.yaw, 0]}
                scale={sb.hero ? [1.24, 1, 1.28] : [0.96, 1, 1.0]}
                castShadow
              >
                <meshStandardMaterial
                  roughness={0.36}
                  metalness={0.08}
                  color={sb.hero ? "#E8C37A" : "#D8AC62"}
                />
              </mesh>
              {sb.hero ? (
                <mesh
                  ref={(el) => {
                    dipoleRefs.current[idx] = el;
                  }}
                  position={[sb.bx, gy - 0.022, sb.bz + 0.06]}
                >
                  <cylinderGeometry args={[0.18, 0.21, 0.012, 24]} />
                  <meshStandardMaterial
                    color="#7AA6C2"
                    emissive="#7AA6C2"
                    emissiveIntensity={0.42}
                    roughness={0.4}
                    transparent
                    opacity={0}
                    depthWrite={false}
                  />
                </mesh>
              ) : null}
            </group>
          );
        })}
      </group>
    </group>
  );
};
