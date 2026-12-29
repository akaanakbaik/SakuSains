import React from "react";
import { PALETTE, SCENES, clamp, easeInQuad, evalEase, lerp } from "../timeline";
import { SceneTextures } from "./proceduralTextures";

interface MaterialComparisonScene3DProps {
  frame: number;
  visible: boolean;
  textures: SceneTextures;
}

export const MaterialComparisonScene3D: React.FC<MaterialComparisonScene3DProps> = ({
  frame,
  visible,
  textures,
}) => {
  const local = frame - SCENES.s7Start;
  const pullT = evalEase(easeInQuad, clamp((local - 45) / 85));
  const settleT = local > 130 ? Math.sin((local - 130) * 0.45) * Math.exp(-(local - 130) * 0.12) * 0.03 : 0;
  const ironX = lerp(-0.95, 0.12, pullT) + settleT;

  return (
    <group visible={visible}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[18, 0.16, 14]} />
        <meshStandardMaterial
          map={textures.deskMap}
          roughnessMap={textures.deskRoughness}
          roughness={0.88}
          metalness={0.04}
        />
      </mesh>

      <group position={[1.48, 0.32, 0]}>
        <mesh position={[-0.45, 0, 0]} castShadow>
          <boxGeometry args={[0.9, 0.64, 3.6]} />
          <meshStandardMaterial color={PALETTE.magnetNorth} roughness={0.44} metalness={0.18} />
        </mesh>
        <mesh position={[0.45, 0, 0]} castShadow>
          <boxGeometry args={[0.9, 0.64, 3.6]} />
          <meshStandardMaterial color={PALETTE.magnetSouth} roughness={0.44} metalness={0.18} />
        </mesh>
        <mesh position={[-0.91, 0, 0]}>
          <boxGeometry args={[0.03, 0.62, 3.56]} />
          <meshStandardMaterial color="#9BA3AE" roughness={0.3} metalness={0.82} />
        </mesh>
      </group>

      <group position={[ironX, 0.145, -1.12]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.075, 0.075, 1.05, 24]} />
          <meshStandardMaterial
            map={textures.ironMap}
            roughnessMap={textures.ironRoughness}
            roughness={0.34}
            metalness={0.9}
          />
        </mesh>
        <mesh position={[-0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.145, 0.14, 0.09, 24]} />
          <meshStandardMaterial map={textures.ironMap} roughness={0.36} metalness={0.88} />
        </mesh>
      </group>

      <group position={[-0.95, 0.09, 0.0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.16, 36]} />
          <meshStandardMaterial
            map={textures.copperMap}
            roughness={0.32}
            metalness={0.92}
          />
        </mesh>
        <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.29, 0.32, 32]} />
          <meshStandardMaterial color="#E0A57D" roughness={0.28} metalness={0.9} />
        </mesh>
      </group>

      <group position={[-0.95, 0.07, 1.12]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.12, 0.12, 0.4]} />
          <meshStandardMaterial
            map={textures.aluminumMap}
            roughness={0.36}
            metalness={0.88}
          />
        </mesh>
      </group>

      <mesh position={[-0.25, 0.005, -0.56]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, 0.016]} />
        <meshBasicMaterial color={PALETTE.steelMid} transparent opacity={0.28} />
      </mesh>
      <mesh position={[-0.25, 0.005, 0.56]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, 0.016]} />
        <meshBasicMaterial color={PALETTE.steelMid} transparent opacity={0.28} />
      </mesh>
    </group>
  );
};
