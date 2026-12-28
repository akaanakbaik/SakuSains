import React, { useMemo } from "react";
import { SCENES, clamp, smootherStep } from "../timeline";
import {
  createOilRippleTexture,
  createSkinTextures,
} from "./proceduralTextures";

interface MicelleScene3DProps {
  frame: number;
  visible: boolean;
}

const RingSurfactant: React.FC<{
  radius: number;
  angle: number;
  zOff?: number;
  tailLen?: number;
  headSize?: number;
}> = ({ radius, angle, zOff = 0, tailLen = 0.42, headSize = 0.11 }) => {
  const hx = Math.cos(angle) * radius;
  const hy = Math.sin(angle) * radius;
  const tx = Math.cos(angle) * (radius - tailLen * 0.52);
  const ty = Math.sin(angle) * (radius - tailLen * 0.52);

  return (
    <group>
      <mesh position={[hx, hy, zOff]}>
        <sphereGeometry args={[headSize, 14, 14]} />
        <meshPhysicalMaterial
          color="#38BDF8"
          roughness={0.2}
          clearcoat={0.75}
        />
      </mesh>
      <mesh
        position={[tx, ty, zOff]}
        rotation={[0, 0, angle - Math.PI / 2]}
      >
        <capsuleGeometry args={[0.042, tailLen * 0.65, 5, 8]} />
        <meshStandardMaterial color="#64748B" roughness={0.36} metalness={0.18} />
      </mesh>
    </group>
  );
};

export const MicelleScene3D: React.FC<MicelleScene3DProps> = ({
  frame,
  visible,
}) => {
  const local = clamp(
    (frame - SCENES.s4Start) / (SCENES.s4End - SCENES.s4Start),
    0,
    1
  );
  const adsorb = smootherStep(clamp(local / 0.36, 0, 1));
  const rollUp = smootherStep(clamp((local - 0.25) / 0.45, 0, 1));
  const micelleIn = smootherStep(clamp((local - 0.48) / 0.42, 0, 1));

  const skinTex = useMemo(() => createSkinTextures(), []);
  const oilBump = useMemo(() => createOilRippleTexture(), []);

  const interfaceCount = 16;
  const micelleAngles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => (i / 18) * Math.PI * 2),
    []
  );

  const oilRadiusX = 2.65 - rollUp * 1.48;
  const oilRadiusY = 0.42 + rollUp * 0.72;
  const oilCenterY = -0.98 + rollUp * 0.68;

  return (
    <group visible={visible}>
      <mesh position={[0, -2.05, 0]} receiveShadow>
        <boxGeometry args={[9.8, 1.35, 5.2]} />
        <meshStandardMaterial
          map={skinTex.map}
          bumpMap={skinTex.bumpMap}
          bumpScale={0.08}
          roughnessMap={skinTex.roughnessMap}
          roughness={0.78}
        />
      </mesh>

      <mesh
        position={[-0.35, oilCenterY, 0]}
        scale={[oilRadiusX, oilRadiusY, 1.35]}
        castShadow
      >
        <sphereGeometry args={[1, 36, 28]} />
        <meshPhysicalMaterial
          color="#E5A93B"
          roughness={0.14}
          metalness={0.06}
          clearcoat={0.92}
          clearcoatRoughness={0.12}
          bumpMap={oilBump}
          bumpScale={0.04}
        />
      </mesh>

      <group position={[-0.35, oilCenterY, 0.06]}>
        {Array.from({ length: interfaceCount }, (_, i) => {
          const arcT = i / (interfaceCount - 1);
          const theta = -0.15 * Math.PI + arcT * Math.PI * 1.3;
          const startY = 2.2 + (i % 3) * 0.3;
          const startX = (arcT - 0.5) * 4.8;
          const targetR = oilRadiusY * 1.02 + 0.36;
          const tx = Math.cos(theta) * (oilRadiusX * 0.96 + 0.25);
          const ty = Math.sin(theta) * targetR;
          const x = startX + (tx - startX) * adsorb;
          const y = startY + (ty - startY) * adsorb;
          const rotZ = (theta - Math.PI / 2) * adsorb;
          return (
            <group
              key={i}
              position={[x, y, (i % 2 === 0 ? 0.22 : -0.18) * adsorb]}
              rotation={[0, 0, rotZ]}
            >
              <mesh position={[0, 0.22, 0]}>
                <sphereGeometry args={[0.115, 16, 16]} />
                <meshPhysicalMaterial
                  color="#38BDF8"
                  roughness={0.18}
                  clearcoat={0.8}
                />
              </mesh>
              <mesh position={[0, -0.09, 0]}>
                <capsuleGeometry args={[0.04, 0.36, 5, 8]} />
                <meshStandardMaterial
                  color="#64748B"
                  roughness={0.34}
                  metalness={0.2}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      <group
        position={[1.38, 1.48 + Math.sin(frame * 0.03) * 0.08, 0.15]}
        rotation={[0.18, frame * 0.012, 0]}
        scale={0.01 + micelleIn * 0.82}
      >
        <mesh>
          <sphereGeometry args={[0.38, 22, 22]} />
          <meshPhysicalMaterial
            color="#F5B942"
            roughness={0.18}
            clearcoat={0.8}
            transparent
            opacity={0.78}
          />
        </mesh>
        {micelleAngles.map((a, idx) => (
          <RingSurfactant
            key={`m1-${idx}`}
            radius={0.82}
            angle={a}
            zOff={idx % 2 === 0 ? 0.05 : -0.05}
          />
        ))}
        {micelleAngles
          .filter((_, idx) => idx % 2 === 0)
          .map((a, idx) => (
            <group key={`m2-${idx}`} rotation={[0.85, 0.45, 0]}>
              <RingSurfactant
                radius={0.8}
                angle={a + 0.18}
                tailLen={0.38}
                headSize={0.095}
              />
            </group>
          ))}
      </group>
    </group>
  );
};
