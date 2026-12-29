import React, { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import {
  PALETTE,
  SCENES,
  SNAP_CONTACT_FRAME,
  clamp,
  easeInOutCubic,
  easeInQuad,
  easeOutCubic,
  evalEase,
  lerp,
  posMod,
} from "../timeline";
import { SceneTextures } from "./proceduralTextures";

interface MagnetDeskScene3DProps {
  frame: number;
  visible: boolean;
  textures: SceneTextures;
}

const buildDipoleCurve = (rEq: number, azimuth: number, heightSign: number) => {
  const pts: THREE.Vector3[] = [];
  const halfLen = 0.85;
  const steps = 32;
  for (let i = 0; i <= steps; i++) {
    const theta = lerp(0.16, Math.PI - 0.16, i / steps);
    const r = rEq * Math.sin(theta) * Math.sin(theta);
    const zAxial = r * Math.cos(theta) * 0.72;
    const radial = r * Math.sin(theta) * 0.78;
    const y = Math.abs(Math.sin(azimuth)) * radial * heightSign + 0.34;
    const z = Math.cos(azimuth) * radial * 0.72;
    pts.push(new THREE.Vector3(clamp(zAxial, -halfLen - rEq * 0.65, halfLen + rEq * 0.65) + 1.05, Math.max(0.06, y), z));
  }
  return new THREE.CatmullRomCurve3(pts);
};

export const MagnetDeskScene3D: React.FC<MagnetDeskScene3DProps> = ({
  frame,
  visible,
  textures,
}) => {
  const fieldParticlesRef = useRef<THREE.InstancedMesh | null>(null);
  const arrowHeadsRef = useRef<THREE.InstancedMesh | null>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const fieldCurves = useMemo(() => {
    const list: THREE.CatmullRomCurve3[] = [];
    const radii = [1.35, 1.95, 2.65];
    const azimuths = [0, Math.PI * 0.33, Math.PI * 0.67, Math.PI, Math.PI * 1.33, Math.PI * 1.67];
    for (const r of radii) {
      for (const a of azimuths) {
        list.push(buildDipoleCurve(r, a, a > Math.PI ? -0.25 : 1));
      }
    }
    return list;
  }, []);

  const particleSpecs = useMemo(() => {
    const specs: { curveIdx: number; phase: number; speed: number; scale: number }[] = [];
    for (let c = 0; c < fieldCurves.length; c++) {
      const perCurve = 7;
      for (let k = 0; k < perCurve; k++) {
        specs.push({
          curveIdx: c,
          phase: k / perCurve + (c % 3) * 0.07,
          speed: 0.0042 + (c % 4) * 0.0005,
          scale: c < 6 ? 0.026 : c < 12 ? 0.021 : 0.017,
        });
      }
    }
    return specs;
  }, [fieldCurves.length]);

  const tubeGeos = useMemo(
    () =>
      fieldCurves.map(
        (curve, idx) =>
          new THREE.TubeGeometry(curve, 36, idx < 6 ? 0.011 : 0.0075, 6, false)
      ),
    [fieldCurves]
  );

  useEffect(() => {
    return () => {
      tubeGeos.forEach((g) => g.dispose());
    };
  }, [tubeGeos]);

  let magnetX = 2.65;
  let nailX = -1.18;
  let nailYaw = 0.06;
  let fieldOpacity = 0;
  let inducedAlpha = 0;

  if (frame < SCENES.s2Start) {
    const t = frame / SCENES.s1End;
    magnetX = lerp(2.15, 1.05, evalEase(easeInOutCubic, clamp(t * 1.15)));
    const pullT = clamp((frame - 92) / 170);
    const twitch = frame > 75 && frame < 110 ? Math.sin((frame - 75) * 0.65) * 0.014 : 0;
    nailX = lerp(-1.38, -0.82, evalEase(easeInQuad, pullT)) + twitch;
    nailYaw = lerp(0.06, 0.0, evalEase(easeOutCubic, pullT));
    fieldOpacity = 0;
    inducedAlpha = 0;
  } else if (frame < SCENES.s3Start) {
    const t = (frame - SCENES.s2Start) / (SCENES.s2End - SCENES.s2Start);
    magnetX = 1.05;
    nailX = -0.82 + Math.sin(t * Math.PI) * 0.02;
    nailYaw = 0;
    fieldOpacity = evalEase(easeOutCubic, clamp((t - 0.55) / 0.45)) * 0.25;
  } else if (frame < SCENES.s4Start) {
    const t = (frame - SCENES.s3Start) / (SCENES.s3End - SCENES.s3Start);
    magnetX = 1.05;
    nailX = -0.78;
    nailYaw = 0;
    fieldOpacity = lerp(0.28, 0.96, evalEase(easeOutCubic, clamp(t * 2.2)));
    inducedAlpha = clamp((t - 0.45) * 2) * 0.28;
  } else if (frame < SCENES.s7Start) {
    magnetX = 1.05;
    const approach = clamp((frame - 1650) / (SNAP_CONTACT_FRAME - 1650));
    const afterSnap = frame >= SNAP_CONTACT_FRAME ? frame - SNAP_CONTACT_FRAME : -1;
    const settle = afterSnap >= 0 ? Math.sin(afterSnap * 0.55) * Math.exp(-afterSnap * 0.14) * 0.04 : 0;
    const contactX = 0.04 - 0.72;
    nailX = frame >= SNAP_CONTACT_FRAME ? contactX + settle : lerp(-0.78, contactX, evalEase(easeInQuad, approach));
    nailYaw = 0;
    fieldOpacity = lerp(0.88, 0.28, clamp((frame - 1780) / 110));
    inducedAlpha = frame >= SNAP_CONTACT_FRAME
      ? lerp(0.88, 0.45, clamp(afterSnap / 60))
      : evalEase(easeOutCubic, clamp((frame - 1545) / 90)) * 0.88;
  } else {
    const t = (frame - SCENES.s8Start) / (SCENES.s8End - SCENES.s8Start);
    magnetX = 1.05;
    nailX = 0.04 - 0.72;
    nailYaw = 0;
    fieldOpacity = lerp(0.32, 0.08, evalEase(easeOutCubic, clamp(t * 1.4)));
    inducedAlpha = lerp(0.38, 0.08, clamp(t * 1.5));
  }

  useEffect(() => {
    if (!visible || !fieldParticlesRef.current || !arrowHeadsRef.current) return;
    const mesh = fieldParticlesRef.current;
    const arrows = arrowHeadsRef.current;
    const dir = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion();

    particleSpecs.forEach((spec, idx) => {
      const curve = fieldCurves[spec.curveIdx];
      const u = posMod(spec.phase + frame * spec.speed, 1);
      const p = curve.getPointAt(u);
      curve.getTangentAt(u, dir);
      dummy.position.copy(p);
      const s = spec.scale * (0.4 + fieldOpacity * 0.85);
      dummy.scale.set(s, s, s * 1.9);
      quat.setFromUnitVectors(up, dir.clone().normalize());
      dummy.quaternion.copy(quat);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;

    fieldCurves.forEach((curve, idx) => {
      const u = posMod(0.48 + frame * 0.0008, 0.92);
      const p = curve.getPointAt(u);
      curve.getTangentAt(u, dir);
      dummy.position.copy(p);
      const s = 0.068 * Math.max(0.001, fieldOpacity);
      dummy.scale.set(s, s * 1.65, s);
      quat.setFromUnitVectors(up, dir.clone().normalize());
      dummy.quaternion.copy(quat);
      dummy.updateMatrix();
      arrows.setMatrixAt(idx, dummy.matrix);
    });
    arrows.instanceMatrix.needsUpdate = true;
  }, [visible, frame, fieldOpacity, fieldCurves, particleSpecs, dummy]);

  const poleLeftX = magnetX - 1.01;
  const nailTipX = nailX + 0.72;
  const gapWidth = Math.max(0, poleLeftX - nailTipX);

  return (
    <group visible={visible}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[18, 0.16, 14]} />
        <meshStandardMaterial
          map={textures.deskMap}
          roughnessMap={textures.deskRoughness}
          roughness={0.86}
          metalness={0.05}
        />
      </mesh>

      <mesh position={[0, 0.002, 0.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 0.024]} />
        <meshStandardMaterial color="#211813" roughness={0.95} />
      </mesh>

      <group position={[magnetX, 0.34, 0]}>
        <mesh position={[-0.505, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.01, 0.68, 0.92]} />
          <meshStandardMaterial
            color={PALETTE.magnetNorth}
            roughness={0.44}
            metalness={0.18}
          />
        </mesh>
        <mesh position={[0.505, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.01, 0.68, 0.92]} />
          <meshStandardMaterial
            color={PALETTE.magnetSouth}
            roughness={0.44}
            metalness={0.18}
          />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.04, 0.69, 0.93]} />
          <meshStandardMaterial color="#6D7784" roughness={0.35} metalness={0.75} />
        </mesh>
        <mesh position={[-1.015, 0, 0]}>
          <boxGeometry args={[0.03, 0.66, 0.90]} />
          <meshStandardMaterial color="#9BA3AE" roughness={0.3} metalness={0.82} />
        </mesh>
      </group>

      <group position={[nailX, 0.145, 0]} rotation={[0, nailYaw, 0]}>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.068, 0.068, 1.18, 28]} />
          <meshStandardMaterial
            map={textures.ironMap}
            roughnessMap={textures.ironRoughness}
            roughness={0.34}
            metalness={0.9}
          />
        </mesh>
        <mesh position={[-0.63, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.145, 0.135, 0.09, 28]} />
          <meshStandardMaterial
            map={textures.ironMap}
            roughness={0.36}
            metalness={0.88}
          />
        </mesh>
        <mesh position={[0.66, 0, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
          <coneGeometry args={[0.068, 0.17, 28]} />
          <meshStandardMaterial
            map={textures.ironMap}
            roughness={0.32}
            metalness={0.92}
            emissive={PALETTE.fieldCyan}
            emissiveIntensity={inducedAlpha * 0.55}
          />
        </mesh>
        {inducedAlpha > 0.05 && (
          <mesh position={[-0.58, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.088, 0.088, 0.24, 20]} />
            <meshBasicMaterial
              color={PALETTE.fieldAmber}
              transparent
              opacity={inducedAlpha * 0.35}
              depthWrite={false}
            />
          </mesh>
        )}
      </group>

      {frame >= SCENES.s2Start && frame < SCENES.s3Start && gapWidth > 0.08 && (
        <group position={[(poleLeftX + nailTipX) * 0.5, 0.035, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[gapWidth * 0.94, 0.028]} />
            <meshBasicMaterial
              color={PALETTE.fieldCyan}
              transparent
              opacity={0.78}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[-gapWidth * 0.47, 0.08, 0]}>
            <boxGeometry args={[0.018, 0.18, 0.018]} />
            <meshBasicMaterial color={PALETTE.fieldCyan} transparent opacity={0.8} />
          </mesh>
          <mesh position={[gapWidth * 0.47, 0.08, 0]}>
            <boxGeometry args={[0.018, 0.18, 0.018]} />
            <meshBasicMaterial color={PALETTE.fieldCyan} transparent opacity={0.8} />
          </mesh>
        </group>
      )}

      {fieldOpacity > 0.02 && (
        <group>
          {tubeGeos.map((geo, idx) => (
            <mesh key={idx} geometry={geo}>
              <meshBasicMaterial
                color={idx < 6 ? PALETTE.fieldCyan : PALETTE.fieldAmber}
                transparent
                opacity={fieldOpacity * (idx < 6 ? 0.28 : 0.14)}
                depthWrite={false}
              />
            </mesh>
          ))}
          <instancedMesh
            ref={fieldParticlesRef}
            args={[undefined, undefined, particleSpecs.length]}
          >
            <sphereGeometry args={[1, 12, 12]} />
            <meshBasicMaterial
              color={PALETTE.fieldCyan}
              transparent
              opacity={fieldOpacity * 0.92}
              depthWrite={false}
            />
          </instancedMesh>
          <instancedMesh
            ref={arrowHeadsRef}
            args={[undefined, undefined, fieldCurves.length]}
          >
            <coneGeometry args={[1, 2.2, 8]} />
            <meshBasicMaterial
              color={PALETTE.white}
              transparent
              opacity={fieldOpacity * 0.85}
              depthWrite={false}
            />
          </instancedMesh>
        </group>
      )}
    </group>
  );
};
