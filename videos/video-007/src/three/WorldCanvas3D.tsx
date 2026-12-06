import React, { useEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { getCameraState } from "../camera/cameraRig";
import { PALETTE, SCENES } from "../timeline";
import { Tongue3D } from "./Tongue3D";
import { Retronasal3D } from "./Retronasal3D";
import { FlavorBrain3D } from "./FlavorBrain3D";
import { CongestionCompare3D } from "./CongestionCompare3D";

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

  const showTongue = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const showRetronasal = frame >= SCENES.s4Start && frame < SCENES.s5Start;
  const showBrain = frame >= SCENES.s5Start && frame < SCENES.s6Start;
  const showCompare = frame >= SCENES.s6Start && frame < SCENES.s7Start;

  if (!showTongue && !showRetronasal && !showBrain && !showCompare) {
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

        <hemisphereLight args={["#FFF7ED", "#1E293B", 0.88]} />
        <directionalLight
          position={[4.5, 6.2, 5.5]}
          intensity={1.35}
          color="#FFF3E0"
        />
        <directionalLight
          position={[-4.2, -1.8, 3.8]}
          intensity={0.55}
          color="#BAE6FD"
        />
        <directionalLight
          position={[0.5, 2.2, -5.2]}
          intensity={0.65}
          color="#FDE68A"
        />

        <group visible={showTongue}>
          <Tongue3D frame={frame} />
        </group>
        <group visible={showRetronasal}>
          <Retronasal3D frame={frame} />
        </group>
        <group visible={showBrain}>
          <FlavorBrain3D frame={frame} />
        </group>
        <group visible={showCompare}>
          <CongestionCompare3D frame={frame} />
        </group>
        </ThreeCanvas>
      </div>
    </div>
  );
};
