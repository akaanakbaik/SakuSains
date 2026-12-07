import React, { useEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { getCameraState } from "../camera/cameraRig";
import { PALETTE, SCENES } from "../timeline";
import { Hemostasis3D } from "./Hemostasis3D";
import { Inflammation3D } from "./Inflammation3D";
import { Proliferation3D } from "./Proliferation3D";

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

  const showHemostasis = frame >= SCENES.s2Start && frame < SCENES.s3Start;
  const showInflammation = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const showProliferation = frame >= SCENES.s4Start && frame < SCENES.s5Start;

  if (!showHemostasis && !showInflammation && !showProliferation) {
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
          camera={{ fov: 40, near: 0.12, far: 60, position: [0, 0.5, 6] }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={[PALETTE.tissueBg]} />
          <CameraController frame={frame} />

          <hemisphereLight args={["#FFF5EA", "#2D131A", 0.92]} />
          <directionalLight
            position={[4.2, 6.4, 5.2]}
            intensity={1.35}
            color="#FFF1E0"
          />
          <directionalLight
            position={[-4.0, -1.2, 3.6]}
            intensity={0.55}
            color="#FBCFE8"
          />
          <directionalLight
            position={[0.5, 2.8, -4.8]}
            intensity={0.72}
            color="#FDE68A"
          />

          <group visible={showHemostasis}>
            <Hemostasis3D frame={frame} />
          </group>
          <group visible={showInflammation}>
            <Inflammation3D frame={frame} />
          </group>
          <group visible={showProliferation}>
            <Proliferation3D frame={frame} />
          </group>
        </ThreeCanvas>
      </div>
    </div>
  );
};
