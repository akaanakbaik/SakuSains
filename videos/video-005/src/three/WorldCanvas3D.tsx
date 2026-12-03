import React, { useEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { HEIGHT, PALETTE, WIDTH, smootherStep } from "../timeline";
import { getCameraPose } from "../camera/cameraRig";
import { StudyRoom3D } from "./StudyRoom3D";
import { SocialBrain3D } from "./SocialBrain3D";

const DeterministicCamera: React.FC<{ frame: number }> = ({ frame }) => {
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
  }, [camera, frame]);

  return null;
};

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();

  const isStudyRoom =
    (frame >= 246 && frame <= 496) || (frame >= 1380 && frame <= 1620);
  const isBrainScene = frame >= 894 && frame <= 1334;

  if (!isStudyRoom && !isBrainScene) {
    return null;
  }

  let opacity = 1;
  if (frame >= 246 && frame <= 496) {
    opacity =
      smootherStep(246, 262, frame) * (1 - smootherStep(478, 496, frame));
  } else if (frame >= 894 && frame <= 1334) {
    opacity =
      smootherStep(894, 922, frame) * (1 - smootherStep(1314, 1334, frame));
  } else if (frame >= 1380) {
    opacity = smootherStep(1380, 1404, frame);
  }

  const bgColor = isStudyRoom ? PALETTE.bgWarmPaper : PALETTE.bgDarkDeep;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        backgroundColor: bgColor,
      }}
    >
      <ThreeCanvas
        width={WIDTH}
        height={HEIGHT}
        camera={{ fov: 40, near: 0.12, far: 60, position: [0, 1.5, 5] }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <color attach="background" args={[bgColor]} />
        <DeterministicCamera frame={frame} />
        {isStudyRoom && <StudyRoom3D frame={frame} />}
        {isBrainScene && <SocialBrain3D frame={frame} />}
      </ThreeCanvas>
    </div>
  );
};
