import React, { useEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useCurrentFrame } from "remotion";
import { getCameraState } from "../camera/cameraRig";
import { SCENES, THREE_MOUNT_END, THREE_MOUNT_START } from "../timeline";
import { createSceneTextures } from "./proceduralTextures";
import { GeckoFootLamellaeScene3D } from "./GeckoFootLamellaeScene3D";
import { SetaeForestScene3D } from "./SetaeForestScene3D";
import { SpatulaeVanDerWaalsScene3D } from "./SpatulaeVanDerWaalsScene3D";
import { PeelingBiomechanicsScene3D } from "./PeelingBiomechanicsScene3D";

const SceneEnvironment: React.FC = () => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = new RoomEnvironment();
    const rt = pmrem.fromScene(env, 0.04);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.68;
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

  const isFoot = frame < SCENES.s4Start;
  const isSetae = frame >= SCENES.s4Start && frame < SCENES.s5Start;
  const isSpatulae = frame >= SCENES.s5Start && frame < SCENES.s7Start;
  const isPeel = frame >= SCENES.s7Start;
  const bgColor = isSetae || isSpatulae ? "#12171D" : "#161B20";

  return (
    <>
      <color attach="background" args={[bgColor]} />
      <fog attach="fog" args={[bgColor, 6.2, 16.5]} />
      <hemisphereLight args={["#FFEED9", "#1B2430", 0.9]} />
      <directionalLight position={[4.5, 7.5, 5.5]} intensity={1.9} color="#FFF1D6" />
      <directionalLight position={[-4.5, 3.2, 3.8]} intensity={0.78} color="#B4CFE4" />
      <directionalLight position={[0.4, 4.0, -6.5]} intensity={1.08} color="#EED0A2" />
      <SceneEnvironment />
      <CameraDriver frame={frame} />
      <GeckoFootLamellaeScene3D frame={frame} visible={isFoot} textures={textures} />
      <SetaeForestScene3D frame={frame} visible={isSetae} textures={textures} />
      <SpatulaeVanDerWaalsScene3D frame={frame} visible={isSpatulae} textures={textures} />
      <PeelingBiomechanicsScene3D frame={frame} visible={isPeel} textures={textures} />
    </>
  );
};

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < THREE_MOUNT_START || frame > THREE_MOUNT_END) return null;

  const fadeIn =
    frame < SCENES.s3Start + 14
      ? Math.max(0, (frame - THREE_MOUNT_START) / (SCENES.s3Start + 14 - THREE_MOUNT_START))
      : 1;
  const fadeOut =
    frame > SCENES.s7End - 14
      ? Math.max(0, (THREE_MOUNT_END - frame) / (THREE_MOUNT_END - (SCENES.s7End - 14)))
      : 1;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#161B20",
        opacity: Math.min(fadeIn, fadeOut),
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
            toneMappingExposure: 1.04,
          }}
        >
          <InnerWorld frame={frame} />
        </ThreeCanvas>
      </div>
    </div>
  );
};
