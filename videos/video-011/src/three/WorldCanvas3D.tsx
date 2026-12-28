import React, { useEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useCurrentFrame } from "remotion";
import { getCameraState } from "../camera/cameraRig";
import { SCENES } from "../timeline";
import { PolarityScene3D } from "./PolarityScene3D";
import { SurfactantScene3D } from "./SurfactantScene3D";
import { MicelleScene3D } from "./MicelleScene3D";
import { EmulsionRinseScene3D } from "./EmulsionRinseScene3D";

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

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();
  const isS2 = frame >= SCENES.s2Start && frame < SCENES.s3Start;
  const isS3 = frame >= SCENES.s3Start && frame < SCENES.s4Start;
  const isS4 = frame >= SCENES.s4Start && frame < SCENES.s5aStart;
  const isS5A = frame >= SCENES.s5aStart && frame < SCENES.s5aEnd;
  const show3D = isS2 || isS3 || isS4 || isS5A;

  if (!show3D) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#0C151F",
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
          <color attach="background" args={["#0C151F"]} />
          <fog attach="fog" args={["#0C151F", 10, 28]} />
          <hemisphereLight args={["#D7ECFF", "#28222B", 0.85]} />
          <directionalLight
            position={[5, 8, 7]}
            intensity={1.7}
            color="#FFF6E8"
          />
          <directionalLight
            position={[-6, 3, 5]}
            intensity={0.75}
            color="#9AD0F5"
          />
          <directionalLight
            position={[0, 4, -7]}
            intensity={0.9}
            color="#DDF2FF"
          />

          <SceneEnvironment />
          <CameraDriver frame={frame} />

          <PolarityScene3D frame={frame} visible={isS2} />
          <SurfactantScene3D frame={frame} visible={isS3} />
          <MicelleScene3D frame={frame} visible={isS4} />
          <EmulsionRinseScene3D frame={frame} visible={isS5A} />
        </ThreeCanvas>
      </div>
    </div>
  );
};
