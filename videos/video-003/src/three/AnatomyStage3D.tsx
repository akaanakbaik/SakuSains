import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { sampleCameraState } from "../camera/cameraRig";
import { createAnatomicalMaterials } from "./AnatomicalMaterials";
import { ThoraxModel } from "./ThoraxModel";
import { NervousReflexModel } from "./NervousReflexModel";
import { LarynxGlottisModel } from "./LarynxGlottisModel";
import { PALETTE, smootherStep } from "../timeline";

const DeterministicCamera: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  const camState = sampleCameraState(frame);

  useEffect(() => {
    camera.position.set(
      camState.position[0],
      camState.position[1],
      camState.position[2]
    );
    camera.lookAt(
      camState.target[0],
      camState.target[1],
      camState.target[2]
    );
    camera.rotation.z += camState.roll;
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = camState.fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, camState]);

  return null;
};

const AnatomySceneContent: React.FC<{ frame: number }> = ({ frame }) => {
  const materials = useMemo(() => createAnatomicalMaterials(), []);

  const showIntercostalHighlight =
    (frame >= 360 && frame < 630) || (frame >= 1110 && frame < 1290);
  const showAirflow =
    (frame >= 360 && frame < 630) ||
    (frame >= 870 && frame < 1110) ||
    (frame >= 1110 && frame < 1290);

  const nerveVisibility =
    frame >= 620 && frame < 890
      ? smootherStep(620, 645, frame) * (1 - smootherStep(865, 890, frame))
      : frame >= 1105 && frame <= 1335
        ? smootherStep(1105, 1135, frame)
        : 0;

  const isMacroGlottis = frame >= 885 && frame < 1120;

  return (
    <>
      <DeterministicCamera frame={frame} />
      <color attach="background" args={[PALETTE.anatomyBgTop]} />
      <fog attach="fog" args={[PALETTE.anatomyBgTop, 6.5, 15.5]} />

      <hemisphereLight args={["#DDEAF8", "#1B283C", 0.95]} />
      <directionalLight
        position={[4.5, 6.0, 5.5]}
        intensity={1.65}
        color="#FFF5EA"
      />
      <directionalLight
        position={[-5.0, 2.5, 3.0]}
        intensity={0.85}
        color="#A8CBEB"
      />
      <directionalLight
        position={[0.0, 3.5, -5.5]}
        intensity={1.05}
        color="#E6F2FF"
      />

      <ThoraxModel
        frame={frame}
        materials={materials}
        showIntercostalHighlight={showIntercostalHighlight}
        showAirflow={showAirflow}
        fadeOpacity={1}
      />

      <NervousReflexModel
        frame={frame}
        materials={materials}
        visibility={nerveVisibility}
      />

      <LarynxGlottisModel
        frame={frame}
        materials={materials}
        detailLevel={isMacroGlottis ? "macro" : "overview"}
      />
    </>
  );
};

export const AnatomyStage3D: React.FC<{ opacity: number }> = ({ opacity }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  if (opacity <= 0.005) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, 0.35, 8.6], fov: 40, near: 0.1, far: 40 }}
      >
        <AnatomySceneContent frame={frame} />
      </ThreeCanvas>
    </div>
  );
};
