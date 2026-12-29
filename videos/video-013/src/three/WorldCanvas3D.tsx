import React, { useEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useCurrentFrame } from "remotion";
import { getCameraState } from "../camera/cameraRig";
import { SCENES } from "../timeline";
import { createSceneTextures } from "./proceduralTextures";
import { MagnetDeskScene3D } from "./MagnetDeskScene3D";
import { MagneticDomainsScene3D } from "./MagneticDomainsScene3D";
import { MaterialComparisonScene3D } from "./MaterialComparisonScene3D";

const SceneEnvironment: React.FC = () => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = new RoomEnvironment();
    const rt = pmrem.fromScene(env, 0.04);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.72;
    return () => {
      scene.environment = null;
      rt.dispose();
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
};

const CameraDriver: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  const state = getCameraState(frame);

  useEffect(() => {
    camera.position.set(state.pos[0], state.pos[1], state.pos[2]);
    camera.lookAt(state.look[0], state.look[1], state.look[2]);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = state.fov;
      camera.near = 0.12;
      camera.far = 65;
      camera.updateProjectionMatrix();
    }
  }, [camera, state.pos, state.look, state.fov]);

  return null;
};

const InnerWorld: React.FC<{ frame: number }> = ({ frame }) => {
  const textures = useMemo(() => createSceneTextures(), []);
  useEffect(() => () => textures.dispose(), [textures]);

  const isDesk =
    frame < SCENES.s4Start ||
    (frame >= SCENES.s6Start && frame < SCENES.s7Start) ||
    frame >= SCENES.s8Start;
  const isDomains = frame >= SCENES.s4Start && frame < SCENES.s6Start;
  const isCompare = frame >= SCENES.s7Start && frame < SCENES.s8Start;

  return (
    <>
      <color attach="background" args={[isDomains ? "#121822" : "#181D24"]} />
      <fog attach="fog" args={[isDomains ? "#121822" : "#181D24", 8.5, 22]} />
      <hemisphereLight args={["#FFEED9", "#1E2633", 0.88]} />
      <directionalLight position={[5, 8, 6]} intensity={1.85} color="#FFF2DC" />
      <directionalLight position={[-5, 3.5, 4.5]} intensity={0.82} color="#B4D4EE" />
      <directionalLight position={[0, 4.5, -7]} intensity={1.05} color="#F5DCBA" />
      <SceneEnvironment />
      <CameraDriver frame={frame} />
      <MagnetDeskScene3D frame={frame} visible={isDesk} textures={textures} />
      <MagneticDomainsScene3D frame={frame} visible={isDomains} textures={textures} />
      <MaterialComparisonScene3D frame={frame} visible={isCompare} textures={textures} />
    </>
  );
};

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#181D24",
      }}
    >
      <div
        style={{
          width: 720,
          height: 1280,
          transform: "scale(1.5)",
          transformOrigin: "top left",
        }}
      >
        <ThreeCanvas
          width={720}
          height={1280}
          dpr={1}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
        >
          <InnerWorld frame={frame} />
        </ThreeCanvas>
      </div>
    </div>
  );
};
