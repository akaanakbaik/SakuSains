import React, { useEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { getCameraState } from "../camera/cameraRig";
import { PALETTE, SCENES } from "../timeline";
import { NasalMucosa3D } from "./NasalMucosa3D";
import { TrigeminalReflex3D } from "./TrigeminalReflex3D";
import { SneezeMechanics3D } from "./SneezeMechanics3D";

const CameraController: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  const state = getCameraState(frame);

  useEffect(() => {
    camera.position.set(state.pos[0], state.pos[1], state.pos[2]);
    camera.lookAt(state.target[0], state.target[1], state.target[2]);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = state.fov;
      camera.near = 0.12;
      camera.far = 60;
      camera.updateProjectionMatrix();
    }
  }, [camera, state.pos, state.target, state.fov]);

  return null;
};

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const showMucosa = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const showNerve = frame >= SCENES.s4Start && frame < SCENES.s5Start;
  const showMechanics = frame >= SCENES.s5Start && frame < SCENES.s6Start;

  if (!showMucosa && !showNerve && !showMechanics) {
    return null;
  }

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div
        style={{
          width: width / 2,
          height: height / 2,
          transform: "scale(2)",
          transformOrigin: "0 0",
        }}
      >
        <ThreeCanvas
          width={width / 2}
          height={height / 2}
          dpr={1}
          camera={{ fov: 40, near: 0.12, far: 60, position: [0, 0.3, 6] }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={[PALETTE.inkDark]} />
          <CameraController frame={frame} />

          <hemisphereLight args={["#FFF7ED", "#1E293B", 0.9]} />
          <directionalLight
            position={[4.5, 6.0, 5.5]}
            intensity={1.35}
            color="#FFF2DF"
          />
          <directionalLight
            position={[-4.2, -1.5, 3.8]}
            intensity={0.55}
            color="#BAE6FD"
          />
          <directionalLight
            position={[0.4, 2.5, -5.0]}
            intensity={0.7}
            color="#FDE68A"
          />

          <group visible={showMucosa}>
            <NasalMucosa3D frame={frame} />
          </group>
          <group visible={showNerve}>
            <TrigeminalReflex3D frame={frame} />
          </group>
          <group visible={showMechanics}>
            <SneezeMechanics3D frame={frame} />
          </group>
        </ThreeCanvas>
      </div>
    </div>
  );
};
