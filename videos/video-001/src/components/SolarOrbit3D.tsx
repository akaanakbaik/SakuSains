import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useCurrentFrame } from "remotion";
import { VIDEO_HEIGHT, VIDEO_WIDTH } from "../timeline";

interface SolarOrbit3DProps {
  localFrame: number;
}

const OrbitScene: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  // Start angle in front-left so Earth sweeps across the front of the Sun visibly
  const angle = 0.6 + localFrame * 0.05;
  const earthX = Math.cos(angle) * 2.55;
  const earthZ = Math.sin(angle) * 1.85;

  return (
    <group position={[0, -0.5, 0]}>
      <ambientLight intensity={0.75} />
      <pointLight position={[0, 0, 0]} intensity={2.6} color="#FFF3D1" />
      <directionalLight position={[4, 6, 4]} intensity={0.9} />

      {/* Sun */}
      <mesh position={[0, 0, 0]} rotation={[0, localFrame * 0.02, 0]}>
        <icosahedronGeometry args={[0.88, 2]} />
        <meshToonMaterial color="#F59E0B" emissive="#D97706" emissiveIntensity={0.45} />
      </mesh>

      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2 - 0.36, 0, 0]}>
        <torusGeometry args={[2.25, 0.03, 8, 64]} />
        <meshBasicMaterial color="#64748B" transparent opacity={0.65} />
      </mesh>

      {/* Earth */}
      <group position={[earthX, Math.sin(angle) * 0.65, earthZ]}>
        <mesh rotation={[0, localFrame * 0.08, 0.3]}>
          <icosahedronGeometry args={[0.38, 2]} />
          <meshToonMaterial color="#3B82C4" />
        </mesh>
        {/* Moon */}
        <mesh position={[Math.cos(localFrame * 0.18) * 0.68, 0.1, Math.sin(localFrame * 0.18) * 0.68]}>
          <icosahedronGeometry args={[0.11, 1]} />
          <meshToonMaterial color="#CBD5E1" />
        </mesh>
      </group>
    </group>
  );
};

export const SolarOrbit3D: React.FC<SolarOrbit3DProps> = ({ localFrame }) => {
  const frame = useCurrentFrame();
  return (
    <ThreeCanvas
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      camera={{ position: [0, 4.4, 11.2], fov: 40 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <OrbitScene localFrame={localFrame + frame * 0.001} />
    </ThreeCanvas>
  );
};
