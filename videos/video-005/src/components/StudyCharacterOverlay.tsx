import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SakuCharacter } from "./SakuCharacter";
import { FriendCharacter } from "./FriendCharacter";
import { smootherStep } from "../timeline";

export const StudyCharacterOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  // Scene 2: Saku & Raka in 3D Study Room (f240 - f468)
  if (frame >= 238 && frame <= 472) {
    const enter = smootherStep(238, 254, frame);
    const exit = 1 - smootherStep(456, 472, frame);
    const opacity = enter * exit;

    // Raka yawns first (f258 -> peak f298 -> relax f345)
    const rakaYawn =
      smootherStep(258, 296, frame) * (1 - smootherStep(330, 368, frame));

    // Saku notices Raka (gazeX -> -0.85), resists (f308 -> f368), then yawns (f372 -> f458)
    const sakuGaze =
      -0.85 * smootherStep(284, 304, frame) * (1 - smootherStep(380, 405, frame));
    const sakuResist =
      smootherStep(306, 330, frame) * (1 - smootherStep(364, 382, frame));
    const sakuYawn =
      smootherStep(374, 412, frame) * (1 - smootherStep(444, 466, frame) * 0.35);

    // Subtle camera push-in matching 3D StudyRoom camera dolly-in
    const camScale = interpolate(frame, [240, 465], [1.0, 1.14], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const camShiftX = interpolate(frame, [240, 465], [0, -52], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity,
          pointerEvents: "none",
          zIndex: 20,
        }}
      >
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{
            transform: `translateX(${camShiftX}px) scale(${camScale})`,
            transformOrigin: "540px 880px",
          }}
        >
          <FriendCharacter x={325} y={1020} scale={1.72} yawnAmount={rakaYawn} />
          <SakuCharacter
            x={735}
            y={1010}
            scale={1.78}
            pose="study"
            expression="curious"
            gazeX={sakuGaze}
            resistAmount={sakuResist}
            yawnAmount={sakuYawn}
          />
        </svg>
      </div>
    );
  }

  // Scene 6: Saku Closing in 3D Study Room (f1334 - f1560)
  if (frame >= 1334) {
    const enter = smootherStep(1334, 1356, frame);
    const isPlayful = frame >= 1425;
    const camScale = interpolate(frame, [1340, 1560], [1.08, 0.98], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: enter,
          pointerEvents: "none",
          zIndex: 20,
        }}
      >
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{
            transform: `scale(${camScale})`,
            transformOrigin: "540px 920px",
          }}
        >
          <SakuCharacter
            x={540}
            y={1020}
            scale={1.92}
            pose={isPlayful ? "welcome" : "explain"}
            expression={isPlayful ? "playful" : "smile"}
          />
        </svg>
      </div>
    );
  }

  return null;
};
