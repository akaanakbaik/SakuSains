import React, { useEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { getCameraState } from "../camera/cameraRig";
import { PALETTE, SCENES, THREE_MOUNT_END, THREE_MOUNT_START } from "../timeline";
import { SoapBubbleMacroScene3D } from "./SoapBubbleMacroScene3D";
import { FilmCrossSectionScene3D } from "./FilmCrossSectionScene3D";
import { WaveInterferenceScene3D } from "./WaveInterferenceScene3D";
import { ThicknessSweepScene3D } from "./ThicknessSweepScene3D";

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
  const isBubble =
    frame < SCENES.s4Start ||
    (frame >= SCENES.s7Start && frame < SCENES.s7RealStart) ||
    frame >= SCENES.s8Start;
  const isCrossSection = frame >= SCENES.s4Start && frame < SCENES.s5Start;
  const isWave = frame >= SCENES.s5Start && frame < SCENES.s6Start;
  const isSweep = frame >= SCENES.s6Start && frame < SCENES.s7Start;

  return (
    <>
      <hemisphereLight args={["#F5F7FA", "#1B2430", 1.15]} />
      <directionalLight position={[4.5, 6.5, 5.2]} intensity={1.75} color="#FFF4E2" />
      <directionalLight position={[-4.0, 2.8, 3.6]} intensity={0.85} color="#B7D2EB" />
      <directionalLight position={[0.4, 3.5, -5.8]} intensity={0.95} color="#E8F1FA" />
      <CameraDriver frame={frame} />
      <SoapBubbleMacroScene3D frame={frame} visible={isBubble} />
      <FilmCrossSectionScene3D frame={frame} visible={isCrossSection} />
      <WaveInterferenceScene3D frame={frame} visible={isWave} />
      <ThicknessSweepScene3D frame={frame} visible={isSweep} />
    </>
  );
};

export const WorldCanvas3D: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < THREE_MOUNT_START || frame > THREE_MOUNT_END) return null;

  const fadeIn =
    frame < SCENES.s2Start + 22 ? Math.max(0, (frame - SCENES.s2Start) / 22) : 1;
  const fadeOut =
    frame > SCENES.s9End - 18 ? Math.max(0, (SCENES.s9End - frame) / 18) : 1;
  const isLightBackdrop = frame < SCENES.s2End || frame >= SCENES.s9Start;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: isLightBackdrop ? "transparent" : PALETTE.labDark,
        opacity: Math.min(fadeIn, fadeOut),
        pointerEvents: "none",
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
            alpha: true,
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
        >
          <InnerWorld frame={frame} />
        </ThreeCanvas>
      </div>
    </div>
  );
};
