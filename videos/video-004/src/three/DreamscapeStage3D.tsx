import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SceneMaterials } from "./MaterialsLibrary";
import { PALETTE, clamp01, seededUnit } from "../timeline";

interface DreamscapeStage3DProps {
  frame: number;
  materials: SceneMaterials;
}

export const DreamscapeStage3D: React.FC<DreamscapeStage3DProps> = ({
  frame,
  materials,
}) => {
  const starsRef = useRef<THREE.InstancedMesh>(null);

  const localF = Math.max(0, frame - 1050);
  const flightT = clamp01(localF / 210);

  const flightCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.92, 0.48, 1.35),
      new THREE.Vector3(-0.28, 0.78, 0.55),
      new THREE.Vector3(0.28, 0.98, -0.25),
      new THREE.Vector3(0.85, 1.22, -1.05),
    ]);
  }, []);

  const trailGeom = useMemo(() => {
    return new THREE.TubeGeometry(flightCurve, 72, 0.014, 10, false);
  }, [flightCurve]);

  const planeGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      0, 0, 0.38,
      -0.28, 0.06, -0.24,
      0, 0.025, -0.17,

      0, 0, 0.38,
      0, 0.025, -0.17,
      0.28, 0.06, -0.24,

      0, 0, 0.38,
      0, -0.1, -0.2,
      0, 0.025, -0.17,
    ]);
    g.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    g.computeVertexNormals();
    return g;
  }, []);

  const cloudClusters = useMemo(() => {
    return [
      { pos: [-0.95, -0.45, 0.25], scale: 1.05 },
      { pos: [0.42, -0.58, -0.55], scale: 1.25 },
      { pos: [1.35, -0.35, -1.55], scale: 1.15 },
      { pos: [-0.75, 0.05, -2.35], scale: 1.3 },
      { pos: [0.05, -1.18, 1.45], scale: 1.45 },
    ];
  }, []);

  const starSeeds = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      x: -4.8 + seededUnit(i * 5 + 1) * 9.6,
      y: -1.2 + seededUnit(i * 5 + 2) * 5.2,
      z: -5.2 + seededUnit(i * 5 + 3) * 5.8,
      s: 0.012 + seededUnit(i * 7 + 4) * 0.018,
    }));
  }, []);

  useEffect(() => {
    const mesh = starsRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    starSeeds.forEach((st, idx) => {
      const twinkle = 0.7 + 0.3 * Math.sin(frame * 0.12 + idx * 1.7);
      dummy.position.set(st.x, st.y, st.z);
      dummy.scale.setScalar(st.s * twinkle);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [frame, starSeeds]);

  const planePos = flightCurve.getPointAt(flightT);
  const planeTan = flightCurve.getTangentAt(flightT).normalize();
  const planeLookTarget = planePos.clone().add(planeTan);

  const planeQuat = useMemo(() => new THREE.Quaternion(), []);
  const planeMat = useMemo(() => new THREE.Matrix4(), []);
  planeMat.lookAt(planeLookTarget, planePos, new THREE.Vector3(0, 1, 0));
  planeQuat.setFromRotationMatrix(planeMat);

  return (
    <group>
      <mesh position={[1.25, 2.25, -4.4]}>
        <circleGeometry args={[0.58, 48]} />
        <meshBasicMaterial color="#FDE68A" />
      </mesh>
      <mesh position={[1.45, 2.36, -4.38]}>
        <circleGeometry args={[0.49, 48]} />
        <meshBasicMaterial color={PALETTE.dreamSkyTop} />
      </mesh>

      {cloudClusters.map((c, ci) => {
        const bob = Math.sin(frame * 0.03 + ci * 1.4) * 0.055;
        return (
          <group
            key={ci}
            position={[c.pos[0], c.pos[1] + bob, c.pos[2]]}
            scale={c.scale}
          >
            <mesh position={[0, 0, 0]} scale={[1.32, 0.56, 0.95]}>
              <sphereGeometry args={[0.58, 36, 28]} />
              <primitive object={materials.dreamCloud} attach="material" />
            </mesh>
            <mesh position={[-0.44, -0.07, 0.12]} scale={[1.08, 0.5, 0.85]}>
              <sphereGeometry args={[0.45, 32, 24]} />
              <primitive object={materials.dreamCloud} attach="material" />
            </mesh>
            <mesh position={[0.48, -0.05, -0.08]} scale={[1.12, 0.52, 0.88]}>
              <sphereGeometry args={[0.47, 32, 24]} />
              <primitive object={materials.dreamCloud} attach="material" />
            </mesh>
          </group>
        );
      })}

      <group
        position={[-0.78, 1.34 + Math.sin(frame * 0.05) * 0.07, -0.55]}
        rotation={[0.52, 0.38 + frame * 0.004, -0.18]}
      >
        <mesh
          position={[-0.16, 0, 0]}
          rotation={[0, 0, 0.28 + Math.sin(frame * 0.14) * 0.12]}
        >
          <boxGeometry args={[0.32, 0.022, 0.42]} />
          <primitive object={materials.dreamPaper} attach="material" />
        </mesh>
        <mesh
          position={[0.16, 0, 0]}
          rotation={[0, 0, -0.28 - Math.sin(frame * 0.14) * 0.12]}
        >
          <boxGeometry args={[0.32, 0.022, 0.42]} />
          <primitive object={materials.dreamPaper} attach="material" />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <boxGeometry args={[0.055, 0.038, 0.44]} />
          <primitive object={materials.dreamWood} attach="material" />
        </mesh>
      </group>

      <group
        position={[0.72, 0.46 + Math.cos(frame * 0.045) * 0.08, 0.1]}
        rotation={[0.48, -0.45, 0.24]}
      >
        <mesh>
          <cylinderGeometry args={[0.28, 0.28, 0.055, 36]} />
          <primitive object={materials.dreamGold} attach="material" />
        </mesh>
        <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.235, 36]} />
          <primitive object={materials.dreamPaper} attach="material" />
        </mesh>
        <mesh position={[0, 0.038, 0]} rotation={[0, frame * 0.09, 0]}>
          <boxGeometry args={[0.02, 0.01, 0.16]} />
          <meshBasicMaterial color="#1E293B" />
        </mesh>
        <mesh position={[0, 0.038, 0]} rotation={[0, -frame * 0.03 + 1.1, 0]}>
          <boxGeometry args={[0.024, 0.01, 0.11]} />
          <meshBasicMaterial color="#1E293B" />
        </mesh>
      </group>

      <group position={[-0.15, 0.55, -1.75]} rotation={[0.14, 0.35, 0.12]}>
        {Array.from({ length: 7 }).map((_, si) => (
          <mesh
            key={si}
            position={[si * 0.2 - 0.6, si * 0.15, -si * 0.11]}
          >
            <boxGeometry args={[0.34, 0.05, 0.24]} />
            <primitive object={materials.dreamWood} attach="material" />
          </mesh>
        ))}
      </group>

      {[
        [-0.82, 1.32, -0.95],
        [0.62, 1.48, -1.15],
        [0.12, 0.28, 0.68],
      ].map((op, oi) => (
        <mesh
          key={oi}
          position={[
            op[0],
            op[1] + Math.sin(frame * 0.06 + oi * 2) * 0.06,
            op[2],
          ]}
        >
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshPhongMaterial
            color={PALETTE.dreamGold}
            emissive={PALETTE.dreamGold}
            emissiveIntensity={0.75}
            shininess={40}
          />
        </mesh>
      ))}

      <mesh geometry={trailGeom}>
        <meshBasicMaterial
          color={PALETTE.dreamGold}
          transparent
          opacity={0.55}
        />
      </mesh>

      <group position={planePos} quaternion={planeQuat}>
        <mesh geometry={planeGeom} scale={1.26}>
          <meshPhongMaterial
            color="#FFFBEB"
            emissive="#F59E0B"
            emissiveIntensity={0.34}
            shininess={30}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <instancedMesh ref={starsRef} args={[undefined, undefined, starSeeds.length]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color="#FFF7D6" transparent opacity={0.85} />
      </instancedMesh>
    </group>
  );
};
