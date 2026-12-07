import React, { useMemo } from "react";
import * as THREE from "three";
import { PALETTE, lerp } from "../timeline";

interface SkinLayersBaseProps {
  woundGap?: number;
  granulationFill?: number;
}

export const SkinLayersBase: React.FC<SkinLayersBaseProps> = ({
  woundGap = 1,
  granulationFill = 0,
}) => {
  const halfGap = lerp(0.06, 0.72, woundGap);
  const blockW = 2.65;
  const leftX = -(halfGap + blockW / 2);
  const rightX = halfGap + blockW / 2;

  const dermalRidgeGeo = useMemo(() => {
    return new THREE.CylinderGeometry(0.14, 0.14, 2.2, 16);
  }, []);

  return (
    <group>
      <mesh position={[leftX, 0.92, 0]}>
        <boxGeometry args={[blockW, 0.42, 2.3]} />
        <meshStandardMaterial
          color={PALETTE.epidermis}
          roughness={0.62}
          metalness={0.04}
        />
      </mesh>
      <mesh position={[rightX, 0.92, 0]}>
        <boxGeometry args={[blockW, 0.42, 2.3]} />
        <meshStandardMaterial
          color={PALETTE.epidermis}
          roughness={0.62}
          metalness={0.04}
        />
      </mesh>

      <mesh position={[-halfGap, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]} geometry={dermalRidgeGeo}>
        <meshStandardMaterial
          color={PALETTE.epidermisDeep}
          roughness={0.66}
          metalness={0.04}
        />
      </mesh>
      <mesh position={[halfGap, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]} geometry={dermalRidgeGeo}>
        <meshStandardMaterial
          color={PALETTE.epidermisDeep}
          roughness={0.66}
          metalness={0.04}
        />
      </mesh>

      <mesh position={[leftX - 0.1, -0.18, -0.04]}>
        <boxGeometry args={[blockW + 0.35, 1.78, 2.22]} />
        <meshStandardMaterial
          color={PALETTE.dermis}
          roughness={0.72}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[rightX + 0.1, -0.18, -0.04]}>
        <boxGeometry args={[blockW + 0.35, 1.78, 2.22]} />
        <meshStandardMaterial
          color={PALETTE.dermis}
          roughness={0.72}
          metalness={0.05}
        />
      </mesh>

      <mesh position={[0, -0.78, -0.06]}>
        <boxGeometry args={[6.4, 0.72, 2.18]} />
        <meshStandardMaterial
          color={PALETTE.dermisDeep}
          roughness={0.76}
          metalness={0.05}
        />
      </mesh>

      {granulationFill > 0.02 ? (
        <mesh position={[0, lerp(-0.52, 0.16, granulationFill), -0.58]}>
          <boxGeometry
            args={[
              lerp(1.2, 1.55, granulationFill),
              lerp(0.15, 1.28, granulationFill),
              0.86,
            ]}
          />
          <meshStandardMaterial
            color="#8F3B44"
            roughness={0.78}
            metalness={0.04}
          />
        </mesh>
      ) : null}

      <mesh position={[0, -1.52, -0.08]}>
        <boxGeometry args={[6.5, 0.78, 2.16]} />
        <meshStandardMaterial
          color={PALETTE.hypodermis}
          roughness={0.8}
          metalness={0.02}
        />
      </mesh>
    </group>
  );
};
