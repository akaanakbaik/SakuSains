import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { VIDEO_FPS, rangeProgress } from "../timeline";
import { SCENES } from "../timeline";

interface FilmCrossSectionScene3DProps {
  frame: number;
  visible: boolean;
}

const COLS = 18;
const ROWS = 10;
const COUNT_PER_SIDE = COLS * ROWS;

export const FilmCrossSectionScene3D: React.FC<FilmCrossSectionScene3DProps> = ({
  frame,
  visible,
}) => {
  const headGeo = useMemo(() => new THREE.SphereGeometry(0.072, 12, 10), []);
  const tailGeo = useMemo(() => new THREE.CylinderGeometry(0.017, 0.014, 0.28, 7), []);
  const waterGeo = useMemo(() => new THREE.BoxGeometry(3.55, 0.66, 1.85), []);

  const headMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#E8A838",
        roughness: 0.34,
        metalness: 0.08,
      }),
    []
  );
  const tailMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#DDE6F0",
        roughness: 0.42,
        metalness: 0.02,
      }),
    []
  );
  const waterMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#3A89C9",
        roughness: 0.16,
        metalness: 0.04,
        transparent: true,
        opacity: 0.62,
      }),
    []
  );
  const rimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#76BEEF",
        roughness: 0.25,
        transparent: true,
        opacity: 0.36,
      }),
    []
  );

  const topHeadsRef = useRef<THREE.InstancedMesh>(null);
  const topTailsRef = useRef<THREE.InstancedMesh>(null);
  const botHeadsRef = useRef<THREE.InstancedMesh>(null);
  const botTailsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    return () => {
      headGeo.dispose();
      tailGeo.dispose();
      waterGeo.dispose();
      headMat.dispose();
      tailMat.dispose();
      waterMat.dispose();
      rimMat.dispose();
    };
  }, [headGeo, tailGeo, waterGeo, headMat, tailMat, waterMat, rimMat]);

  const t = frame / VIDEO_FPS;
  const spreadP = rangeProgress(frame, SCENES.s4Start + 20, SCENES.s4Start + 125);
  const layerOffset = 0.34 + (1 - spreadP) * 0.22;

  useEffect(() => {
    if (!visible) return;
    const tH = topHeadsRef.current;
    const tT = topTailsRef.current;
    const bH = botHeadsRef.current;
    const bT = botTailsRef.current;
    if (!tH || !tT || !bH || !bT) return;

    let idx = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = (c / (COLS - 1) - 0.5) * 3.32;
        const z = (r / (ROWS - 1) - 0.5) * 1.66;
        const wave = Math.sin(x * 1.9 + t * 1.55) * 0.042 + Math.cos(z * 2.1 - t * 1.1) * 0.025;
        const tilt = Math.sin(x * 1.5 + t * 1.3 + r * 0.4) * 0.09;

        dummy.position.set(x, layerOffset + wave, z);
        dummy.rotation.set(0, 0, tilt);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        tH.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(x + Math.sin(tilt) * 0.14, layerOffset + wave + 0.16, z);
        dummy.rotation.set(0, 0, tilt);
        dummy.updateMatrix();
        tT.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(x, -layerOffset + wave * 0.7, z);
        dummy.rotation.set(0, 0, -tilt);
        dummy.updateMatrix();
        bH.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(x - Math.sin(tilt) * 0.14, -layerOffset + wave * 0.7 - 0.16, z);
        dummy.rotation.set(0, 0, -tilt);
        dummy.updateMatrix();
        bT.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
    tH.instanceMatrix.needsUpdate = true;
    tT.instanceMatrix.needsUpdate = true;
    bH.instanceMatrix.needsUpdate = true;
    bT.instanceMatrix.needsUpdate = true;
  }, [visible, t, layerOffset, dummy]);

  if (!visible) return null;

  return (
    <group position={[0.25, 0.25, 0]} rotation={[0.14, 0, -0.06]}>
      <mesh geometry={waterGeo} material={waterMat} />
      <mesh position={[0, 0.33, 0]} material={rimMat}>
        <boxGeometry args={[3.56, 0.025, 1.86]} />
      </mesh>
      <mesh position={[0, -0.33, 0]} material={rimMat}>
        <boxGeometry args={[3.56, 0.025, 1.86]} />
      </mesh>
      <instancedMesh ref={topHeadsRef} args={[headGeo, headMat, COUNT_PER_SIDE]} />
      <instancedMesh ref={topTailsRef} args={[tailGeo, tailMat, COUNT_PER_SIDE]} />
      <instancedMesh ref={botHeadsRef} args={[headGeo, headMat, COUNT_PER_SIDE]} />
      <instancedMesh ref={botTailsRef} args={[tailGeo, tailMat, COUNT_PER_SIDE]} />
    </group>
  );
};
