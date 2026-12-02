import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SceneMaterials } from "./MaterialsLibrary";
import { PALETTE, seededUnit, smootherStep } from "../timeline";

interface BedroomStage3DProps {
  frame: number;
  materials: SceneMaterials;
}

export const BedroomStage3D: React.FC<BedroomStage3DProps> = ({
  frame,
  materials,
}) => {
  const dustRef = useRef<THREE.InstancedMesh>(null);

  const breathPhase = frame * 0.058;
  const chestRise = Math.sin(breathPhase) * 0.025;
  const blanketLag = Math.sin(breathPhase - 0.4) * 0.022;
  const cranialGlow = smootherStep(96, 176, frame);

  const blanketGeometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(1.94, 2.18, 48, 52);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const bodyMound =
        Math.exp(-(x * x) / 0.46) *
        Math.exp(-((z + 0.05) * (z + 0.05)) / 1.05) *
        0.34;
      const sideWrap =
        Math.pow(Math.max(0, Math.abs(x) - 0.58) / 0.39, 1.8) * -0.22;
      const frontRoll =
        z < -0.88 ? Math.sin(((z + 1.09) / 0.21) * Math.PI) * 0.045 : 0;
      const softFolds =
        Math.sin(z * 9.5 + Math.cos(x * 4.2) * 0.6) * 0.011;
      pos.setY(i, bodyMound + sideWrap + frontRoll + softFolds);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  const foldCollarGeometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(1.86, 0.28, 44, 12);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const arch = Math.exp(-(x * x) / 0.52) * 0.23;
      const sideDrop =
        Math.pow(Math.max(0, Math.abs(x) - 0.56) / 0.37, 1.7) * -0.16;
      const puff = Math.cos((z / 0.14) * (Math.PI * 0.5)) * 0.032;
      pos.setY(i, arch + sideDrop + puff);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  const pillowGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.46, 40, 32);
    geom.scale(1.32, 0.34, 0.82);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (y > 0) {
        const indent = Math.exp(-(x * x + z * z) / 0.15) * 0.07;
        pos.setY(i, y - indent);
      }
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  const dustSeeds = useMemo(() => {
    return Array.from({ length: 34 }, (_, i) => ({
      x: -0.6 + seededUnit(i * 3 + 1) * 2.2,
      y: 0.45 + seededUnit(i * 3 + 2) * 2.2,
      z: -1.1 + seededUnit(i * 3 + 3) * 2.0,
      speed: 0.003 + seededUnit(i * 7 + 5) * 0.004,
      scale: 0.0045 + seededUnit(i * 11 + 9) * 0.0055,
    }));
  }, []);

  useEffect(() => {
    const mesh = dustRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    dustSeeds.forEach((d, idx) => {
      const px = d.x + Math.sin(frame * 0.02 + idx) * 0.07;
      const py = ((d.y + frame * d.speed) % 2.3) + 0.35;
      const pz = d.z + Math.cos(frame * 0.016 + idx * 0.7) * 0.06;
      dummy.position.set(px, py, pz);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [dustSeeds, frame]);

  return (
    <group>
      <mesh position={[0, -0.45, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.2, 5.8]} />
        <primitive object={materials.roomFloor} attach="material" />
      </mesh>

      <group position={[1.38, 2.02, -2.3]}>
        <mesh>
          <planeGeometry args={[1.45, 1.95]} />
          <meshBasicMaterial color="#0A1836" />
        </mesh>
        <mesh position={[0.28, 0.52, 0.01]}>
          <circleGeometry args={[0.18, 32]} />
          <meshBasicMaterial color="#F8FAFC" />
        </mesh>
        <mesh position={[0.35, 0.56, 0.012]}>
          <circleGeometry args={[0.15, 32]} />
          <meshBasicMaterial color="#0A1836" />
        </mesh>
        {[-0.62, -0.2, 0.22, 0.62].map((vy, idx) => (
          <mesh key={idx} position={[0, vy, 0.02]}>
            <boxGeometry args={[1.5, 0.04, 0.04]} />
            <primitive object={materials.woodDark} attach="material" />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[0.045, 1.98, 0.04]} />
          <primitive object={materials.woodDark} attach="material" />
        </mesh>
      </group>

      <group position={[0.62, 1.38, -0.72]} rotation={[0.34, -0.28, -0.24]}>
        <mesh>
          <planeGeometry args={[1.45, 4.2]} />
          <primitive object={materials.moonBeam} attach="material" />
        </mesh>
      </group>

      <group position={[-1.78, 1.88, -2.28]}>
        <mesh>
          <boxGeometry args={[0.84, 1.05, 0.05]} />
          <primitive object={materials.woodDark} attach="material" />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[0.7, 0.9]} />
          <meshBasicMaterial color="#16294D" />
        </mesh>
        <mesh position={[0, 0.05, 0.035]} rotation={[0.35, 0.2, -0.3]}>
          <torusGeometry args={[0.21, 0.018, 12, 36]} />
          <meshBasicMaterial color="#93C5FD" />
        </mesh>
        <mesh position={[0, 0.05, 0.036]}>
          <circleGeometry args={[0.11, 28]} />
          <meshBasicMaterial color="#EAB308" />
        </mesh>
      </group>

      <group position={[-0.22, 0, -0.15]}>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[2.18, 0.28, 3.05]} />
          <primitive object={materials.woodFrame} attach="material" />
        </mesh>

        <mesh position={[0, 0.72, -1.48]}>
          <boxGeometry args={[2.22, 1.25, 0.12]} />
          <primitive object={materials.woodDark} attach="material" />
        </mesh>

        {[
          [-1.02, -0.22, -1.42],
          [1.02, -0.22, -1.42],
          [-1.02, -0.22, 1.42],
          [1.02, -0.22, 1.42],
        ].map((p, idx) => (
          <mesh key={idx} position={[p[0], p[1], p[2]]}>
            <boxGeometry args={[0.12, 0.48, 0.12]} />
            <primitive object={materials.woodDark} attach="material" />
          </mesh>
        ))}

        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[1.98, 0.34, 2.86]} />
          <primitive object={materials.mattress} attach="material" />
        </mesh>

        <mesh position={[-0.08, 0.64, -1.02]} geometry={pillowGeometry}>
          <primitive object={materials.pillow} attach="material" />
        </mesh>

        <group position={[-0.08, 0.84, -0.98]} rotation={[0.18, 0.12, -0.04]}>
          <mesh scale={[0.92, 1.04, 0.98]}>
            <sphereGeometry args={[0.265, 44, 36]} />
            <primitive object={materials.skin} attach="material" />
          </mesh>

          <mesh position={[0, 0.045, -0.025]} scale={[0.97, 1.02, 1.02]}>
            <sphereGeometry
              args={[0.272, 44, 32, 0, Math.PI * 2, 0, Math.PI * 0.56]}
            />
            <primitive object={materials.hair} attach="material" />
          </mesh>

          <mesh position={[-0.085, 0.055, 0.232]} rotation={[0, 0, -0.08]}>
            <boxGeometry args={[0.075, 0.014, 0.014]} />
            <meshBasicMaterial color="#2A2421" />
          </mesh>
          <mesh position={[0.085, 0.055, 0.232]} rotation={[0, 0, 0.08]}>
            <boxGeometry args={[0.075, 0.014, 0.014]} />
            <meshBasicMaterial color="#2A2421" />
          </mesh>

          <mesh
            position={[-0.086, 0.012, 0.242]}
            rotation={[0.12, -0.14, Math.PI + 0.06]}
          >
            <torusGeometry args={[0.042, 0.0075, 12, 24, Math.PI]} />
            <meshBasicMaterial color="#231F20" />
          </mesh>
          <mesh
            position={[0.086, 0.012, 0.242]}
            rotation={[0.12, 0.14, Math.PI - 0.06]}
          >
            <torusGeometry args={[0.042, 0.0075, 12, 24, Math.PI]} />
            <meshBasicMaterial color="#231F20" />
          </mesh>

          <mesh position={[0, -0.025, 0.258]}>
            <sphereGeometry args={[0.026, 20, 20]} />
            <primitive object={materials.skin} attach="material" />
          </mesh>

          <mesh
            position={[0, -0.085, 0.242]}
            rotation={[0.1, 0, Math.PI]}
          >
            <torusGeometry args={[0.032, 0.006, 10, 20, Math.PI]} />
            <meshBasicMaterial color="#8F534A" />
          </mesh>

          {cranialGlow > 0.01 && (
            <group position={[0, 0.06, 0]}>
              <mesh
                scale={[
                  0.84 + cranialGlow * 0.14,
                  0.74 + cranialGlow * 0.12,
                  0.92,
                ]}
              >
                <sphereGeometry args={[0.245, 36, 28]} />
                <meshBasicMaterial
                  color={PALETTE.activeGold}
                  transparent
                  opacity={cranialGlow * 0.52}
                  depthWrite={false}
                />
              </mesh>
              <pointLight
                color={PALETTE.activeGold}
                intensity={cranialGlow * 2.6}
                distance={2.0}
              />
            </group>
          )}
        </group>

        <mesh
          position={[-0.08, 0.56 + chestRise * 0.65, -0.44]}
          rotation={[0.08, 0, 0]}
          scale={[1.12, 0.6, 0.85]}
        >
          <sphereGeometry args={[0.37, 32, 24]} />
          <primitive object={materials.pajama} attach="material" />
        </mesh>

        <mesh
          position={[0.28, 0.63 + chestRise * 0.45, -0.36]}
          rotation={[0.15, 0.35, -1.18]}
        >
          <capsuleGeometry args={[0.065, 0.34, 14, 22]} />
          <primitive object={materials.pajama} attach="material" />
        </mesh>
        <mesh position={[0.09, 0.67 + chestRise * 0.5, -0.22]}>
          <sphereGeometry args={[0.058, 20, 20]} />
          <primitive object={materials.skin} attach="material" />
        </mesh>

        <mesh
          position={[0, 0.49 + blanketLag, 0.46]}
          scale={[1, 0.88 + chestRise * 1.25, 0.94]}
          geometry={blanketGeometry}
        >
          <primitive object={materials.blanket} attach="material" />
        </mesh>

        <mesh
          position={[0, 0.51 + blanketLag, -0.48]}
          scale={[1, 0.72, 1]}
          geometry={foldCollarGeometry}
        >
          <primitive object={materials.blanketTrim} attach="material" />
        </mesh>
      </group>

      <group position={[1.34, 0, -1.08]}>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[0.66, 0.68, 0.54]} />
          <primitive object={materials.woodDark} attach="material" />
        </mesh>
        <mesh position={[-0.04, 0.52, 0.06]} rotation={[0, -0.32, 0]}>
          <boxGeometry args={[0.26, 0.12, 0.1]} />
          <meshLambertMaterial color="#0F172A" />
        </mesh>
        <mesh position={[-0.07, 0.52, 0.112]} rotation={[0, -0.32, 0]}>
          <planeGeometry args={[0.18, 0.065]} />
          <meshBasicMaterial color="#7DD3FC" transparent opacity={0.82} />
        </mesh>
        <group position={[0.14, 0.48, -0.08]}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.065, 0.095, 0.16, 20]} />
            <primitive object={materials.woodFrame} attach="material" />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.11, 0.17, 0.23, 22]} />
            <meshLambertMaterial
              color="#E2E8F0"
              emissive="#F59E0B"
              emissiveIntensity={0.18}
            />
          </mesh>
        </group>
      </group>

      <instancedMesh ref={dustRef} args={[undefined, undefined, dustSeeds.length]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial
          color={PALETTE.moonlight}
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
};
