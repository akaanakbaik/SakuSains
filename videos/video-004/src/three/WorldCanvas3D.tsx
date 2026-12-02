import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { sampleCameraState } from "../camera/cameraRig";
import { createSceneMaterials } from "./MaterialsLibrary";
import { BedroomStage3D } from "./BedroomStage3D";
import { BrainAnatomy3D } from "./BrainAnatomy3D";
import { NeuronNetwork3D } from "./NeuronNetwork3D";
import { DreamscapeStage3D } from "./DreamscapeStage3D";
import { PALETTE, SHOTS, smootherStep } from "../timeline";

const DeterministicCamera: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  const camState = sampleCameraState(frame);

  useEffect(() => {
    camera.near = 0.12;
    camera.far = 60;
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

const SceneContents: React.FC<{ frame: number }> = ({ frame }) => {
  const materials = useMemo(() => createSceneMaterials(), []);

  const inBedroom = frame < SHOTS.sleepCycleBrain.start;
  const inNeuro =
    frame >= SHOTS.sleepCycleBrain.start && frame < SHOTS.dreamscape.start;
  const inDream =
    frame >= SHOTS.dreamscape.start && frame < SHOTS.scienceSummary.start;
  const inClosing = frame >= SHOTS.scienceSummary.start;

  const neuronOpacity =
    frame >= SHOTS.neuralNetwork.start && frame < 955
      ? smootherStep(SHOTS.neuralNetwork.start, SHOTS.neuralNetwork.start + 16, frame) *
        (1 - smootherStep(915, 950, frame))
      : frame >= 1028 && frame < SHOTS.dreamscape.start
        ? smootherStep(1028, 1044, frame)
        : 0;

  const showMainBrain =
    inNeuro && (frame < SHOTS.neuralNetwork.start + 12 || frame >= 905);

  const bgColor = inBedroom
    ? "#111F3B"
    : inDream
      ? PALETTE.dreamSkyTop
      : inClosing
        ? PALETTE.studioWallTop
        : PALETTE.nightDeep;

  return (
    <>
      <DeterministicCamera frame={frame} />
      <color attach="background" args={[bgColor]} />
      <fog attach="fog" args={[bgColor, 5.8, 16.5]} />

      <hemisphereLight
        args={[
          inDream ? "#DCE8FF" : "#A8C5F0",
          inBedroom ? "#1E1A24" : "#121D38",
          inBedroom ? 0.68 : 0.85,
        ]}
      />

      <directionalLight
        position={inBedroom ? [2.8, 3.8, 2.2] : [3.4, 4.2, 3.6]}
        intensity={inBedroom ? 1.25 : 1.55}
        color={inBedroom ? PALETTE.moonlight : "#FFF5E6"}
      />

      <directionalLight
        position={[-3.2, 2.2, -2.8]}
        intensity={0.78}
        color={inDream ? PALETTE.dreamGold : "#7CC6FE"}
      />

      <directionalLight
        position={[0.4, -2.6, 2.4]}
        intensity={0.35}
        color="#F3B391"
      />

      {inBedroom && <BedroomStage3D frame={frame} materials={materials} />}

      {showMainBrain && (
        <BrainAnatomy3D
          frame={frame}
          materials={materials}
          showcaseMode={false}
        />
      )}

      {inNeuro && (
        <NeuronNetwork3D
          frame={frame}
          materials={materials}
          opacity={neuronOpacity}
        />
      )}

      {inDream && <DreamscapeStage3D frame={frame} materials={materials} />}

      {inClosing && (
        <BrainAnatomy3D
          frame={frame}
          materials={materials}
          showcaseMode={true}
        />
      )}
    </>
  );
};

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      dpr={0.65}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
    >
      <SceneContents frame={frame} />
    </ThreeCanvas>
  );
};
