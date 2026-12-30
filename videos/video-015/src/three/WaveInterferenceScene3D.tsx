import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { SCENES, VIDEO_FPS, rangeProgress } from "../timeline";

interface WaveInterferenceScene3DProps {
  frame: number;
  visible: boolean;
}

const buildWaveTube = (
  start: THREE.Vector3,
  end: THREE.Vector3,
  cycles: number,
  amp: number,
  phase: number,
  phaseShiftRad: number,
  radius = 0.032,
  samples = 64
): THREE.TubeGeometry => {
  const dir = new THREE.Vector3().subVectors(end, start).normalize();
  const perp = new THREE.Vector3(-dir.y, dir.x, 0).normalize();
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const base = new THREE.Vector3().lerpVectors(start, end, u);
    const val = Math.sin(u * Math.PI * 2 * cycles - phase + phaseShiftRad) * amp;
    base.addScaledVector(perp, val);
    pts.push(base);
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, samples, radius, 6, false);
};

export const WaveInterferenceScene3D: React.FC<WaveInterferenceScene3DProps> = ({
  frame,
  visible,
}) => {
  const slabGeo = useMemo(() => new THREE.BoxGeometry(4.8, 0.96, 1.5), []);
  const slabMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#3F92CE",
        roughness: 0.14,
        metalness: 0.06,
        transparent: true,
        opacity: 0.48,
      }),
    []
  );
  const edgeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#A4D1F2",
        roughness: 0.25,
        transparent: true,
        opacity: 0.65,
      }),
    []
  );

  const incidentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#F4F4F2",
        emissive: "#BFCAD6",
        emissiveIntensity: 0.35,
        roughness: 0.25,
      }),
    []
  );
  const ray1Mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E8A838",
        emissive: "#C98318",
        emissiveIntensity: 0.35,
        roughness: 0.25,
      }),
    []
  );
  const ray2Mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#5FD3B8",
        emissive: "#2DA186",
        emissiveIntensity: 0.35,
        roughness: 0.25,
      }),
    []
  );
  const dotGeo = useMemo(() => new THREE.SphereGeometry(0.095, 16, 16), []);
  const dot1Mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E8A838",
        emissive: "#B97614",
        emissiveIntensity: 0.35,
        roughness: 0.28,
      }),
    []
  );
  const dot2Mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#5FD3B8",
        emissive: "#248B73",
        emissiveIntensity: 0.35,
        roughness: 0.28,
      }),
    []
  );

  useEffect(() => {
    return () => {
      slabGeo.dispose();
      slabMat.dispose();
      edgeMat.dispose();
      incidentMat.dispose();
      ray1Mat.dispose();
      ray2Mat.dispose();
      dotGeo.dispose();
      dot1Mat.dispose();
      dot2Mat.dispose();
    };
  }, [slabGeo, slabMat, edgeMat, incidentMat, ray1Mat, ray2Mat, dotGeo, dot1Mat, dot2Mat]);

  const t = frame / VIDEO_FPS;
  const phase = t * 5.2;
  const pEnter = rangeProgress(frame, SCENES.s5Start, SCENES.s5Start + 90);

  const pInStart = new THREE.Vector3(-2.35, 1.85, 0);
  const pHit1 = new THREE.Vector3(-0.72, 0.48, 0);
  const pHit2 = new THREE.Vector3(0.18, -0.48, 0);
  const pExitFilm = new THREE.Vector3(1.08, 0.48, 0);
  const pRay1End = new THREE.Vector3(1.65, 2.35, 0);
  const pRay2End = new THREE.Vector3(2.45, 1.62, 0);

  const incGeo = useMemo(
    () => buildWaveTube(pInStart, pHit1, 4.0, 0.13, phase, 0, 0.032, 64),
    [phase]
  );
  // Ray 1 reflects from n_air < n_film: explicit pi (lambda/2) phase inversion.
  const r1Geo = useMemo(
    () => buildWaveTube(pHit1, pRay1End, 5.0, 0.13, phase, Math.PI, 0.034, 72),
    [phase]
  );
  // Ray 2 enters film (refracted) and reflects from inner boundary with 0 phase shift.
  const r2InGeo = useMemo(
    () => buildWaveTube(pHit1, pHit2, 3.2, 0.1, phase, 0, 0.028, 48),
    [phase]
  );
  const r2UpGeo = useMemo(
    () => buildWaveTube(pHit2, pExitFilm, 3.2, 0.1, phase, 0, 0.028, 48),
    [phase]
  );
  const r2OutGeo = useMemo(
    () => buildWaveTube(pExitFilm, pRay2End, 3.8, 0.13, phase, 0, 0.034, 60),
    [phase]
  );

  useEffect(() => {
    return () => {
      incGeo.dispose();
      r1Geo.dispose();
      r2InGeo.dispose();
      r2UpGeo.dispose();
      r2OutGeo.dispose();
    };
  }, [incGeo, r1Geo, r2InGeo, r2UpGeo, r2OutGeo]);

  if (!visible) return null;

  return (
    <group position={[0, 0.26, 0]} scale={0.78 + pEnter * 0.08}>
      <mesh geometry={slabGeo} material={slabMat} />
      <mesh position={[0, 0.48, 0]} material={edgeMat}>
        <boxGeometry args={[4.82, 0.032, 1.52]} />
      </mesh>
      <mesh position={[0, -0.48, 0]} material={edgeMat}>
        <boxGeometry args={[4.82, 0.032, 1.52]} />
      </mesh>

      <mesh geometry={incGeo} material={incidentMat} />
      <mesh geometry={r1Geo} material={ray1Mat} />
      <mesh geometry={r2InGeo} material={ray2Mat} />
      <mesh geometry={r2UpGeo} material={ray2Mat} />
      <mesh geometry={r2OutGeo} material={ray2Mat} />

      <mesh geometry={dotGeo} material={dot1Mat} position={pHit1.toArray()} />
      <mesh geometry={dotGeo} material={dot2Mat} position={pHit2.toArray()} />
    </group>
  );
};
