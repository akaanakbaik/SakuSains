import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

interface StudyRoom3DProps {
  frame: number;
}

function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#B88456";
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 3) {
      const shade = Math.sin(y * 0.08) * 10 + Math.cos(y * 0.21) * 6;
      ctx.fillStyle = `rgb(${176 + shade}, ${124 + shade * 0.8}, ${78 + shade * 0.5})`;
      ctx.fillRect(0, y, 512, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const StudyRoom3D: React.FC<StudyRoom3DProps> = ({ frame }) => {
  const woodTex = useMemo(() => createWoodTexture(), []);
  const dustRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const dustSeeds = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        x: ((i * 73) % 100) / 16 - 3.1,
        y: ((i * 41) % 100) / 30 + 0.5,
        z: ((i * 29) % 100) / 22 - 2.2,
        speed: 0.004 + (i % 5) * 0.0012,
        phase: i * 0.7,
        scale: 0.014 + (i % 3) * 0.006,
      })),
    []
  );

  useEffect(() => {
    const mesh = dustRef.current;
    if (!mesh) return;
    dustSeeds.forEach((d, i) => {
      const y = d.y + Math.sin(frame * d.speed * 4 + d.phase) * 0.14;
      const x = d.x + Math.cos(frame * d.speed * 3 + d.phase) * 0.12;
      dummy.position.set(x, y, d.z);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [frame, dustSeeds, dummy]);

  const books = useMemo(
    () => [
      { x: -1.75, h: 0.42, w: 0.09, c: "#263B59" },
      { x: -1.64, h: 0.36, w: 0.08, c: "#B45309" },
      { x: -1.53, h: 0.45, w: 0.1, c: "#0F766E" },
      { x: -1.41, h: 0.38, w: 0.08, c: "#475569" },
      { x: -1.3, h: 0.41, w: 0.09, c: "#9A3412" },
      { x: -1.18, h: 0.34, w: 0.09, c: "#1D4ED8" },
    ],
    []
  );

  return (
    <group>
      <hemisphereLight args={["#FFF8EB", "#7A6A58", 1.15]} />
      <directionalLight position={[3.5, 5.2, 3.8]} intensity={1.4} color="#FFF1D6" />
      <directionalLight position={[-3.2, 2.8, 2.2]} intensity={0.45} color="#CBE5FF" />
      <pointLight position={[1.55, 1.45, 0.35]} intensity={1.1} distance={4.5} color="#FDE68A" />

      {/* Back wall */}
      <mesh position={[0, 2.1, -2.1]}>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color="#EFE7DA" roughness={0.92} />
      </mesh>

      {/* Floor */}
      <mesh position={[0, -0.4, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color="#D6C6B2" roughness={0.85} />
      </mesh>

      {/* Afternoon Window on Right */}
      <group position={[1.45, 2.35, -2.02]}>
        <mesh>
          <boxGeometry args={[1.98, 2.34, 0.08]} />
          <meshStandardMaterial color="#8C6239" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[1.74, 2.08]} />
          <meshBasicMaterial color="#FFF6DF" />
        </mesh>
        <mesh position={[0, 0, 0.055]}>
          <boxGeometry args={[0.06, 2.1, 0.03]} />
          <meshStandardMaterial color="#8C6239" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.15, 0.055]}>
          <boxGeometry args={[1.76, 0.06, 0.03]} />
          <meshStandardMaterial color="#8C6239" roughness={0.7} />
        </mesh>
      </group>

      {/* Wall Bookshelf on Left */}
      <group position={[0, 0, -1.85]}>
        <mesh position={[-1.45, 2.02, 0]}>
          <boxGeometry args={[1.35, 0.07, 0.34]} />
          <meshStandardMaterial color="#8B5E3C" roughness={0.68} />
        </mesh>
        {books.map((b, i) => (
          <mesh key={i} position={[b.x, 2.06 + b.h / 2, 0]}>
            <boxGeometry args={[b.w, b.h, 0.24]} />
            <meshStandardMaterial color={b.c} roughness={0.75} />
          </mesh>
        ))}
      </group>

      {/* Wooden Study Desk positioned cleanly along back wall behind characters */}
      <group position={[0, 0.72, -1.25]}>
        <mesh>
          <boxGeometry args={[4.4, 0.12, 1.5]} />
          <meshStandardMaterial map={woodTex} roughness={0.58} metalness={0.04} />
        </mesh>
        <mesh position={[-1.95, -0.55, 0.52]}>
          <boxGeometry args={[0.1, 1.05, 0.1]} />
          <meshStandardMaterial color="#5C4033" roughness={0.75} />
        </mesh>
        <mesh position={[1.95, -0.55, 0.52]}>
          <boxGeometry args={[0.1, 1.05, 0.1]} />
          <meshStandardMaterial color="#5C4033" roughness={0.75} />
        </mesh>

        {/* Open Study Notebook */}
        <group position={[-0.25, 0.08, 0.12]} rotation={[0, 0.08, 0]}>
          <mesh position={[-0.2, 0, 0]} rotation={[0, 0, 0.04]}>
            <boxGeometry args={[0.4, 0.025, 0.52]} />
            <meshStandardMaterial color="#FAF8F5" roughness={0.9} />
          </mesh>
          <mesh position={[0.2, 0, 0]} rotation={[0, 0, -0.04]}>
            <boxGeometry args={[0.4, 0.025, 0.52]} />
            <meshStandardMaterial color="#FAF8F5" roughness={0.9} />
          </mesh>
        </group>

        {/* Warm Brass Desk Lamp */}
        <group position={[1.5, 0.06, -0.2]}>
          <mesh position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.16, 0.18, 0.06, 24]} />
            <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.36, -0.04]} rotation={[0.15, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.62, 12]} />
            <meshStandardMaterial color="#B45309" roughness={0.35} metalness={0.7} />
          </mesh>
          <mesh position={[-0.08, 0.64, 0.05]} rotation={[0.35, 0, 0.45]}>
            <coneGeometry args={[0.19, 0.24, 24, 1, true]} />
            <meshStandardMaterial color="#1E293B" roughness={0.45} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[-0.1, 0.58, 0.07]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#FEF08A" />
          </mesh>
        </group>

        {/* Small Desk Plant */}
        <group position={[-1.45, 0.06, -0.22]}>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.11, 0.08, 0.2, 20]} />
            <meshStandardMaterial color="#C26D4A" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <dodecahedronGeometry args={[0.16, 1]} />
            <meshStandardMaterial color="#3F7D58" roughness={0.78} />
          </mesh>
        </group>
      </group>

      {/* Sunlit Dust Motes */}
      <instancedMesh ref={dustRef} args={[undefined, undefined, dustSeeds.length]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#FFF7D6" transparent opacity={0.48} />
      </instancedMesh>
    </group>
  );
};
