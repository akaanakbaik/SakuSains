import React, { useEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { getCameraState } from "../camera/cameraRig";
import { SCENES } from "../timeline";
import { OnionCell3D } from "./OnionCell3D";
import { BiochemReaction3D } from "./BiochemReaction3D";
import { EyeAnatomy3D } from "./EyeAnatomy3D";
import { LacrimalReflex3D } from "./LacrimalReflex3D";

const CameraDriver: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  const state = getCameraState(frame);

  useEffect(() => {
    camera.position.set(state.pos[0], state.pos[1], state.pos[2]);
    camera.lookAt(state.look[0], state.look[1], state.look[2]);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = state.fov;
      camera.near = 0.12;
      camera.far = 60;
      camera.updateProjectionMatrix();
    }
  }, [camera, state.pos, state.look, state.fov]);

  return null;
};

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();
  const isS2 = frame >= SCENES.s2Start && frame < SCENES.s3Start;
  const isS3 = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const isS4 = frame >= SCENES.s4Start && frame < SCENES.s5Start;
  const isS5 = frame >= SCENES.s5Start && frame < SCENES.s6aStart;
  const show3D = isS2 || isS3 || isS4 || isS5;

  if (!show3D) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#0E131B",
      }}
    >
      <div
        style={{
          width: 540,
          height: 960,
          transform: "scale(2)",
          transformOrigin: "top left",
        }}
      >
        <ThreeCanvas
          width={540}
          height={960}
          dpr={1}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
        >
          <color attach="background" args={["#0E131B"]} />
          <hemisphereLight args={["#DCE8F7", "#2A2230", 0.95]} />
          <directionalLight position={[5, 7, 8]} intensity={1.75} color="#FFF5E8" />
          <directionalLight position={[-6, 2, 5]} intensity={0.75} color="#B8D4F2" />
          <directionalLight position={[0, 4, -6]} intensity={0.9} color="#E0EEFF" />

          <CameraDriver frame={frame} />

          <OnionCell3D frame={frame} visible={isS2} />
          <BiochemReaction3D frame={frame} visible={isS3} />
          <EyeAnatomy3D frame={frame} visible={isS4} />
          <LacrimalReflex3D frame={frame} visible={isS5} />
        </ThreeCanvas>
      </div>
    </div>
  );
};
