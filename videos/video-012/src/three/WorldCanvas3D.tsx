import React, { useEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useCurrentFrame } from "remotion";
import { getCameraState } from "../camera/cameraRig";
import { SCENES } from "../timeline";
import { createKernelTextures } from "./proceduralTextures";
import { HeatingPressureScene3D } from "./HeatingPressureScene3D";
import { CutawayAnatomyScene3D } from "./CutawayAnatomyScene3D";
import { CrackPopJumpScene3D } from "./CrackPopJumpScene3D";
import { AcousticInspectScene3D } from "./AcousticInspectScene3D";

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
  const textures = useMemo(() => createKernelTextures(), []);
  useEffect(() => () => textures.dispose(), [textures]);

  const isS2 = frame >= SCENES.s2Start && frame < SCENES.s3Start;
  const isS34 = frame >= SCENES.s3Start && frame < SCENES.s5aStart;
  const isS5A = frame >= SCENES.s5aStart && frame < SCENES.s5bStart;
  const isS6A = frame >= SCENES.s6aStart && frame < SCENES.s6bStart;

  return (
    <>
      <color attach="background" args={["#121014"]} />
      <fog attach="fog" args={["#121014", 9, 24]} />
      <hemisphereLight args={["#FFEED9", "#241E22", 0.85]} />
      <directionalLight position={[5, 8, 7]} intensity={1.75} color="#FFF1D8" />
      <directionalLight position={[-5, 3, 5]} intensity={0.72} color="#B8D4EE" />
      <directionalLight position={[0, 4, -7]} intensity={0.95} color="#FFE3BA" />
      <SceneEnvironment />
      <CameraDriver frame={frame} />
      <HeatingPressureScene3D
        frame={frame}
        startFrame={SCENES.s2Start}
        endFrame={SCENES.s2End}
        visible={isS2}
        textures={textures}
      />
      <CutawayAnatomyScene3D frame={frame} visible={isS34} textures={textures} />
      <CrackPopJumpScene3D frame={frame} visible={isS5A} textures={textures} />
      <AcousticInspectScene3D frame={frame} visible={isS6A} textures={textures} />
    </>
  );
};

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();
  const isS2 = frame >= SCENES.s2Start && frame < SCENES.s3Start;
  const isS34 = frame >= SCENES.s3Start && frame < SCENES.s5aStart;
  const isS5A = frame >= SCENES.s5aStart && frame < SCENES.s5bStart;
  const isS6A = frame >= SCENES.s6aStart && frame < SCENES.s6bStart;

  if (!isS2 && !isS34 && !isS5A && !isS6A) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#121014",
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
            toneMappingExposure: 1.06,
          }}
        >
          <InnerWorld frame={frame} />
        </ThreeCanvas>
      </div>
    </div>
  );
};
