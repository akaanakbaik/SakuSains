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
import { PALETTE, SHOTS, smootherStep } from "../timeline";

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
    (frame >= SHOTS.diaphragm.start && frame < SHOTS.diaphragm.end) ||
    (frame >= SHOTS.fullSystem.start && frame < SHOTS.fullSystem.end);
  const showAirflow =
    (frame >= SHOTS.diaphragm.start && frame < SHOTS.diaphragm.end) ||
    (frame >= SHOTS.glottisHic.start && frame < SHOTS.glottisHic.end) ||
    (frame >= SHOTS.fullSystem.start && frame < SHOTS.fullSystem.end);

  const nerveVisibility =
    frame >= SHOTS.nervousReflex.start - 10 &&
    frame < SHOTS.nervousReflex.end + 20
      ? smootherStep(
          SHOTS.nervousReflex.start - 10,
          SHOTS.nervousReflex.start + 15,
          frame
        ) *
        (1 -
          smootherStep(
            SHOTS.nervousReflex.end - 5,
            SHOTS.nervousReflex.end + 20,
            frame
          ))
      : frame >= SHOTS.fullSystem.start - 5 && frame <= SHOTS.closing.start + 45
        ? smootherStep(SHOTS.fullSystem.start - 5, SHOTS.fullSystem.start + 25, frame)
        : 0;

  const isMacroGlottis =
    frame >= SHOTS.glottisHic.start + 15 && frame < SHOTS.glottisHic.end + 10;

  return (
    <>
      <DeterministicCamera frame={frame} />
      <color attach="background" args={[PALETTE.anatomyBgTop]} />
      <fog attach="fog" args={[PALETTE.anatomyBgTop, 6.5, 16.5]} />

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
        dpr={0.55}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.35, 9.4], fov: 40, near: 0.1, far: 40 }}
      >
        <AnatomySceneContent frame={frame} />
      </ThreeCanvas>
    </div>
  );
};
