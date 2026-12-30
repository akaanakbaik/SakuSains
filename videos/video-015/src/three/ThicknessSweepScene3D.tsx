import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { VIDEO_FPS, getSweepAngleDeg, getThicknessSweepNm } from "../timeline";
import { createThinFilmBubbleMaterial } from "./ThinFilmBubbleShader";

interface ThicknessSweepScene3DProps {
  frame: number;
  visible: boolean;
}

export const ThicknessSweepScene3D: React.FC<ThicknessSweepScene3DProps> = ({
  frame,
  visible,
}) => {
  const mat = useMemo(
    () =>
      createThinFilmBubbleMaterial({
        baseThickness: 280,
        thicknessRange: 190,
        drainage: 0,
        swirlAmount: 0,
        blackFilm: 0,
        opacity: 0.94,
        slabMode: 1.0,
        wobble: 0.0,
      }),
    []
  );
  const frameMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#2A3442",
        roughness: 0.45,
        metalness: 0.35,
      }),
    []
  );
  const planeGeo = useMemo(() => new THREE.PlaneGeometry(3.2, 1.95, 24, 12), []);

  useEffect(() => {
    return () => {
      mat.dispose();
      frameMat.dispose();
      planeGeo.dispose();
    };
  }, [mat, frameMat, planeGeo]);

  if (!visible) return null;

  const thicknessNm = getThicknessSweepNm(frame);
  const angleDeg = getSweepAngleDeg(frame);
  const rad = (angleDeg * Math.PI) / 180;

  mat.uniforms.uTime.value = frame / VIDEO_FPS;
  mat.uniforms.uBaseThickness.value = thicknessNm;
  mat.uniforms.uThicknessRange.value = 180;
  mat.uniforms.uManualCosTheta.value = Math.cos(rad);

  return (
    <group position={[0.08, 0.85, 0]} scale={0.78} rotation={[0.16 + rad * 0.22, -0.18 + rad * 0.28, -0.04]}>
      <mesh geometry={planeGeo} material={mat} />
      <mesh position={[0, 1.01, -0.01]} material={frameMat}>
        <boxGeometry args={[3.32, 0.06, 0.08]} />
      </mesh>
      <mesh position={[0, -1.01, -0.01]} material={frameMat}>
        <boxGeometry args={[3.32, 0.06, 0.08]} />
      </mesh>
      <mesh position={[-1.63, 0, -0.01]} material={frameMat}>
        <boxGeometry args={[0.06, 2.08, 0.08]} />
      </mesh>
      <mesh position={[1.63, 0, -0.01]} material={frameMat}>
        <boxGeometry args={[0.06, 2.08, 0.08]} />
      </mesh>
    </group>
  );
};
