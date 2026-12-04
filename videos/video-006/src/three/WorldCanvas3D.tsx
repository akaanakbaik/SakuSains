import React, { useEffect } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useCurrentFrame } from "remotion";
import { HEIGHT, PALETTE, WIDTH } from "../timeline";
import { getCameraPose } from "../camera/cameraRig";
import { ScienceStudio3D } from "./ScienceStudio3D";
import { SkinAnatomy3D } from "./SkinAnatomy3D";
import { MammalFur3D } from "./MammalFur3D";

const CameraController: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  useEffect(() => {
    const pose = getCameraPose(frame);
    camera.position.set(pose.pos[0], pose.pos[1], pose.pos[2]);
    camera.lookAt(pose.look[0], pose.look[1], pose.look[2]);
    camera.rotation.z += pose.roll;
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = pose.fov;
      camera.near = 0.12;
      camera.far = 60;
      camera.updateProjectionMatrix();
    }
  }, [frame, camera]);

  return null;
};

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();

  const showStudio = (frame >= 348 && frame < 684) || frame >= 1428;
  const showSkin = frame >= 684 && frame < 1137;
  const showFur = frame >= 1290 && frame < 1428;

  if (!showStudio && !showSkin && !showFur) {
    return null;
  }

  const bgColor = showStudio ? PALETTE.bgStudio : PALETTE.bgDeep;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <ThreeCanvas
        width={WIDTH}
        height={HEIGHT}
        camera={{ fov: 38, near: 0.12, far: 60, position: [0, 1.5, 6.2] }}
      >
        <color attach="background" args={[bgColor]} />
        <hemisphereLight args={["#FFF8EE", "#283548", showStudio ? 1.15 : 0.82]} />
        <directionalLight
          position={[4.5, 6.5, 5.5]}
          intensity={showStudio ? 1.45 : 1.65}
          color="#FFF3E0"
        />
        <directionalLight
          position={[-4.5, 2.8, 3.2]}
          intensity={0.62}
          color="#CFE4FF"
        />
        <directionalLight
          position={[0.5, 3.5, -4.5]}
          intensity={0.55}
          color="#FDE6C4"
        />
        <CameraController />
        <ScienceStudio3D visible={showStudio} />
        <SkinAnatomy3D visible={showSkin} />
        <MammalFur3D visible={showFur} />
      </ThreeCanvas>
    </div>
  );
};
