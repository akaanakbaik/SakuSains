import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { PALETTE, clamp, lerp, smootherStep } from "../timeline";

interface SkinAnatomy3DProps {
  visible: boolean;
}

export const SkinAnatomy3D: React.FC<SkinAnatomy3DProps> = ({ visible }) => {
  const frame = useCurrentFrame();

  const signalProgress = smootherStep(965, 1055, frame);
  const anticipation = -0.04 * Math.sin(smootherStep(1015, 1042, frame) * Math.PI);
  const rawContract = smootherStep(1038, 1138, frame);
  const settle = Math.sin(smootherStep(1130, 1175, frame) * Math.PI) * 0.035;
  const contraction = clamp(rawContract + anticipation + settle, 0, 1.03);

  const hairAngleDeg = lerp(42, 78, clamp(contraction, 0, 1));
  const hairAngleRad = ((90 - hairAngleDeg) * Math.PI) / 180;

  const epidermisGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(5.2, 3.2, 72, 48);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const poreMicro =
        Math.sin(x * 7.5) * Math.cos(z * 7.5) * 0.014 +
        Math.sin((x + z) * 14.0) * 0.007;
      const dist = Math.hypot(x - 0.12, z);
      const bump = Math.exp(-(dist * dist) / 0.24) * 0.28 * contraction;
      const dimple = Math.exp(-(dist * dist) / 0.018) * 0.06;
      pos.setY(i, 0.72 + poreMicro + bump - dimple);
    }
    geo.computeVertexNormals();
    return geo;
  }, [contraction]);

  const dermisFrontGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.58, -1.35);
    shape.lineTo(2.58, -1.35);
    shape.lineTo(2.58, 0.64);
    const steps = 40;
    for (let i = steps; i >= 0; i--) {
      const x = -2.58 + (5.16 * i) / steps;
      const dist = Math.abs(x - 0.12);
      const bump = Math.exp(-(dist * dist) / 0.24) * 0.25 * contraction;
      const wave = Math.sin(x * 6.0) * 0.014;
      shape.lineTo(x, 0.64 + bump + wave);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 3.12,
      bevelEnabled: false,
      curveSegments: 16,
    });
    geo.translate(0, 0, -1.56);
    return geo;
  }, [contraction]);

  const capillaryGeo = useMemo(() => {
    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.1, -0.85, 0.65),
      new THREE.Vector3(-1.35, -0.35, 0.52),
      new THREE.Vector3(-0.75, 0.28, 0.45),
      new THREE.Vector3(-0.32, 0.12, 0.58),
      new THREE.Vector3(0.45, -0.52, 0.55),
      new THREE.Vector3(1.55, -0.12, 0.48),
      new THREE.Vector3(2.2, -0.78, 0.6),
    ]);
    return new THREE.TubeGeometry(curveA, 56, 0.032, 10, false);
  }, []);

  const nerveCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.35, -0.65, 0.28),
        new THREE.Vector3(-1.6, -0.32, 0.24),
        new THREE.Vector3(-1.05, 0.04, 0.2),
        new THREE.Vector3(-0.62, 0.14, 0.16),
      ]),
    []
  );

  const nerveGeo = useMemo(
    () => new THREE.TubeGeometry(nerveCurve, 44, 0.022, 8, false),
    [nerveCurve]
  );

  const pivotX = 0.22;
  const pivotY = -0.92;
  const bulgeDist = 1.02;
  const bulgeX = pivotX - Math.sin(hairAngleRad) * bulgeDist;
  const bulgeY = pivotY + Math.cos(hairAngleRad) * bulgeDist;

  const anchorX = -0.98;
  const anchorY = 0.58 + contraction * 0.04;

  const muscleGeo = useMemo(() => {
    const midX = (anchorX + bulgeX) * 0.5;
    const midY = (anchorY + bulgeY) * 0.5 - 0.05 * (1 - contraction);
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(anchorX, anchorY, 0.06),
      new THREE.Vector3(midX, midY, 0.08),
      new THREE.Vector3(bulgeX, bulgeY, 0.04)
    );
    const radius = lerp(0.068, 0.102, clamp(contraction, 0, 1));
    return new THREE.TubeGeometry(curve, 24, radius, 14, false);
  }, [anchorX, anchorY, bulgeX, bulgeY, contraction]);

  const hypodermisPositions = useMemo(() => {
    const pts: [number, number, number, number][] = [];
    for (let ix = -5; ix <= 5; ix++) {
      for (let iz = -2; iz <= 2; iz++) {
        const jx = Math.sin(ix * 3.1 + iz * 1.7) * 0.12;
        const jy = Math.cos(ix * 2.3 - iz * 2.9) * 0.08;
        const r = 0.22 + ((Math.abs(ix * 7 + iz * 13) % 5) * 0.022);
        pts.push([ix * 0.48 + jx, -1.48 + jy, iz * 0.55, r]);
      }
    }
    return pts;
  }, []);

  const pulseDots = useMemo(() => {
    if (signalProgress <= 0.01 || frame < 955 || frame > 1180) {
      return [];
    }
    const items: THREE.Vector3[] = [];
    for (let i = 0; i < 4; i++) {
      const u = clamp(signalProgress * 1.25 - i * 0.16, 0, 1);
      if (u > 0.01 && u < 0.99) {
        items.push(nerveCurve.getPoint(u));
      }
    }
    return items;
  }, [signalProgress, frame, nerveCurve]);

  const hairShaftGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.0, 0),
      new THREE.Vector3(0, 1.05, 0),
      new THREE.Vector3(0.04, 2.05, 0),
      new THREE.Vector3(0.14, 2.85, 0.02),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.048, 12, false);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <group position={[0, -0.15, 0]}>
      <mesh geometry={epidermisGeo} receiveShadow castShadow>
        <meshStandardMaterial
          color="#DFAF8A"
          roughness={0.84}
          metalness={0.0}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh geometry={dermisFrontGeo} receiveShadow>
        <meshStandardMaterial
          color="#C98370"
          roughness={0.88}
          metalness={0.0}
          transparent
          opacity={0.78}
        />
      </mesh>

      <mesh position={[0, -1.52, 0]}>
        <boxGeometry args={[5.2, 0.42, 3.16]} />
        <meshStandardMaterial color="#D9B468" roughness={0.86} metalness={0.0} />
      </mesh>

      {hypodermisPositions.map(([x, y, z, r], idx) => (
        <mesh key={idx} position={[x, y, z]}>
          <sphereGeometry args={[r, 16, 12]} />
          <meshStandardMaterial color="#E6C77E" roughness={0.8} metalness={0.0} />
        </mesh>
      ))}

      <mesh geometry={capillaryGeo}>
        <meshStandardMaterial color="#AE3B44" roughness={0.62} metalness={0.0} />
      </mesh>

      <mesh geometry={nerveGeo}>
        <meshStandardMaterial
          color="#E7C96F"
          emissive="#D97706"
          emissiveIntensity={0.22 + signalProgress * 0.45}
          roughness={0.55}
        />
      </mesh>

      {pulseDots.map((pt, idx) => (
        <mesh key={idx} position={[pt.x, pt.y, pt.z]}>
          <sphereGeometry args={[0.056, 16, 12]} />
          <meshStandardMaterial
            color="#FDE68A"
            emissive="#F59E0B"
            emissiveIntensity={1.25}
            roughness={0.3}
          />
        </mesh>
      ))}

      <mesh geometry={muscleGeo} castShadow>
        <meshStandardMaterial
          color={contraction > 0.35 ? PALETTE.muscleActive : PALETTE.muscleRose}
          roughness={0.68}
          metalness={0.0}
        />
      </mesh>

      <group position={[pivotX, pivotY, 0.02]} rotation={[0, 0, hairAngleRad]}>
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.21, 24, 18]} />
          <meshStandardMaterial color="#A86552" roughness={0.78} metalness={0.0} />
        </mesh>

        <mesh position={[0, 0.88, 0]}>
          <cylinderGeometry args={[0.115, 0.175, 1.56, 20]} />
          <meshStandardMaterial color="#B9735D" roughness={0.76} metalness={0.0} />
        </mesh>

        <mesh position={[-0.19, 1.24, 0.04]}>
          <sphereGeometry args={[0.16, 18, 14]} />
          <meshStandardMaterial color="#EBD094" roughness={0.74} metalness={0.0} />
        </mesh>

        <mesh geometry={hairShaftGeo} castShadow>
          <meshStandardMaterial color="#2D231E" roughness={0.58} metalness={0.04} />
        </mesh>
      </group>
    </group>
  );
};
