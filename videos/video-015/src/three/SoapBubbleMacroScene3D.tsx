import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { SCENES, VIDEO_FPS, easeOutCubic, evalEase, lerp, rangeProgress } from "../timeline";
import { createThinFilmBubbleMaterial } from "./ThinFilmBubbleShader";

interface SoapBubbleMacroScene3DProps {
  frame: number;
  visible: boolean;
}

const DROPLET_COUNT = 72;

const seededRand = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

export const SoapBubbleMacroScene3D: React.FC<SoapBubbleMacroScene3DProps> = ({
  frame,
  visible,
}) => {
  const material = useMemo(
    () =>
      createThinFilmBubbleMaterial({
        baseThickness: 280,
        thicknessRange: 520,
        drainage: 0.55,
        swirlAmount: 1.0,
        blackFilm: 0,
        opacity: 0.9,
      }),
    []
  );

  const sphereGeo = useMemo(() => new THREE.SphereGeometry(1.18, 72, 56), []);
  const dropGeo = useMemo(() => new THREE.SphereGeometry(0.028, 8, 8), []);
  const dropMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#DCEAF7",
        roughness: 0.14,
        metalness: 0.05,
        transparent: true,
        opacity: 0.85,
      }),
    []
  );

  const droplets = useMemo(() => {
    const arr = [];
    for (let i = 0; i < DROPLET_COUNT; i++) {
      const phi = seededRand(i * 3 + 1) * Math.PI * 2;
      const cosT = seededRand(i * 3 + 2) * 1.4 - 0.5;
      const sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT));
      const speed = 1.6 + seededRand(i * 3 + 3) * 2.1;
      const scale = 0.65 + seededRand(i * 7 + 5) * 1.15;
      arr.push({
        dir: [Math.cos(phi) * sinT, cosT, Math.sin(phi) * sinT] as const,
        speed,
        scale,
        delay: seededRand(i * 5 + 9) * 0.12,
      });
    }
    return arr;
  }, []);

  const meshRef = React.useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    return () => {
      material.dispose();
      sphereGeo.dispose();
      dropGeo.dispose();
      dropMat.dispose();
    };
  }, [material, sphereGeo, dropGeo, dropMat]);

  const t = frame / VIDEO_FPS;
  const isS2 = frame < SCENES.s3Start;
  const isS3 = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const isS8 = frame >= SCENES.s8Start && frame < SCENES.s9Start;
  const isS9 = frame >= SCENES.s9Start;

  const blowP = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s2Start + 75, SCENES.s2Start + 210));
  const popAgeSec = isS8 ? Math.max(0, (frame - SCENES.s8PopFrame) / VIDEO_FPS) : 0;
  const tearProgress = isS8 ? Math.min(1.0, popAgeSec * 2.8) : 0;

  let bubbleScale = 1.0;
  let bx = 0;
  let by = 0;
  if (isS2) {
    bubbleScale = lerp(0.18, 0.72, blowP);
    bx = lerp(0.32, 0.58, blowP);
    by = lerp(0.18, 0.78, blowP) + Math.sin(t * 1.7) * 0.035;
  } else if (isS3) {
    bubbleScale = lerp(0.88, 1.18, rangeProgress(frame, SCENES.s3Start, SCENES.s3End));
    by = 0.05;
  } else if (isS8) {
    bubbleScale = 1.08;
    by = 0.04;
  } else if (isS9) {
    bubbleScale = 0.78;
    bx = 0.62;
    by = 0.34 + Math.sin(t * 1.3) * 0.04;
  }

  material.uniforms.uTime.value = t;
  material.uniforms.uBlackFilm.value = isS8
    ? Math.min(1.0, rangeProgress(frame, SCENES.s8Start + 30, SCENES.s8PopFrame - 180))
    : 0.0;
  material.uniforms.uDrainage.value = isS8 ? 0.88 : isS9 ? 0.45 : 0.62;
  material.uniforms.uBaseThickness.value = isS8 ? 210 : isS2 ? 320 : 270;
  material.uniforms.uSwirlAmount.value = isS8 ? 0.55 : 1.05;
  material.uniforms.uTearProgress.value = tearProgress;
  material.uniforms.uLightBg.value = isS2 || isS9 ? 1.0 : 0.0;
  material.uniforms.uWobble.value = isS2 ? 1.35 : isS8 && tearProgress > 0 ? 0.35 : 0.85;
  material.uniforms.uOpacity.value = isS8 && tearProgress >= 0.95 ? 0 : 0.92;

  useEffect(() => {
    const inst = meshRef.current;
    if (!inst) return;
    for (let i = 0; i < DROPLET_COUNT; i++) {
      const d = droplets[i];
      const age = Math.max(0, popAgeSec - d.delay);
      if (!isS8 || popAgeSec <= 0.001 || age <= 0) {
        dummy.scale.setScalar(0.0001);
        dummy.position.set(0, 0, 0);
      } else {
        const radius = 1.18 * bubbleScale + d.speed * age * 0.9;
        const gravDrop = 1.45 * age * age;
        dummy.position.set(
          bx + d.dir[0] * radius,
          by + d.dir[1] * radius - gravDrop,
          d.dir[2] * radius
        );
        const fade = Math.max(0.0001, 1 - age * 0.62);
        dummy.scale.setScalar(d.scale * fade);
      }
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
  }, [droplets, dummy, popAgeSec, isS8, bx, by, bubbleScale]);

  if (!visible) return null;

  return (
    <group>
      <mesh
        geometry={sphereGeo}
        material={material}
        position={[bx, by, 0]}
        scale={bubbleScale}
        rotation={[0.08 * Math.sin(t * 0.5), t * 0.14, 0]}
      />
      <instancedMesh ref={meshRef} args={[dropGeo, dropMat, DROPLET_COUNT]} visible={isS8 && popAgeSec > 0} />
    </group>
  );
};
