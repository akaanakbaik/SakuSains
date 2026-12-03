import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SakuCharacter } from "./SakuCharacter";
import { FriendCharacter } from "./FriendCharacter";
import { smootherStep } from "../timeline";

export const StudyCharacterOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  // Scene 2: Saku & Raka in 3D Study Room (f248 - f492)
  if (frame >= 248 && frame <= 494) {
    const enter = smootherStep(248, 264, frame);
    const exit = 1 - smootherStep(478, 494, frame);
    const opacity = enter * exit;

    // Raka yawns first (f272 -> peak f312 -> relax f362)
    const rakaYawn =
      smootherStep(272, 312, frame) * (1 - smootherStep(345, 382, frame));

    // Saku notices Raka (gazeX -> -0.85), resists (f322 -> f396), then yawns right on "mulutnya langsung ikut terbuka" (f402 -> f486)
    const sakuGaze =
      -0.85 * smootherStep(296, 316, frame) * (1 - smootherStep(396, 422, frame));
    const sakuResist =
      smootherStep(320, 344, frame) * (1 - smootherStep(388, 404, frame));
    const sakuYawn =
      smootherStep(402, 438, frame) * (1 - smootherStep(468, 490, frame) * 0.35);

    const camScale = interpolate(frame, [252, 486], [1.0, 1.14], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const camShiftX = interpolate(frame, [252, 486], [0, -52], {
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

  // Scene 6: Saku Closing in 3D Study Room (f1384 - f1620)
  if (frame >= 1384) {
    const enter = smootherStep(1384, 1406, frame);
    const isPlayful = frame >= 1476;
    const camScale = interpolate(frame, [1390, 1620], [1.08, 0.98], {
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
