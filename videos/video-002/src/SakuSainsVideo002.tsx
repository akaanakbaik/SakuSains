import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { SHOTS } from "./timeline";
import { Shot1SleepHook } from "./scenes/Shot1SleepHook";
import { Shot2SakuChestDive } from "./scenes/Shot2SakuChestDive";
import { Shot3SANodeReveal } from "./scenes/Shot3SANodeReveal";
import { Shot4PacemakerCells } from "./scenes/Shot4PacemakerCells";
import { Shot5ConductionCycle } from "./scenes/Shot5ConductionCycle";
import { Shot6AutonomicControl } from "./scenes/Shot6AutonomicControl";
import { Shot7Closing } from "./scenes/Shot7Closing";
import { SubtitleOverlay } from "./components/SubtitleOverlay";

// Audio note: ElevenLabs V4 final voiceover is pending from the project owner.
// Once uploaded to public/audio/voiceover.mp3, uncomment <Audio src={staticFile("audio/voiceover.mp3")} />
// and re-sync SHOTS & SubtitleOverlay cues to actual audio timestamps.
export const SakuSainsVideo002: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={SHOTS[0].start} durationInFrames={SHOTS[0].duration}>
        <Shot1SleepHook />
      </Sequence>
      <Sequence from={SHOTS[1].start} durationInFrames={SHOTS[1].duration}>
        <Shot2SakuChestDive />
      </Sequence>
      <Sequence from={SHOTS[2].start} durationInFrames={SHOTS[2].duration}>
        <Shot3SANodeReveal />
      </Sequence>
      <Sequence from={SHOTS[3].start} durationInFrames={SHOTS[3].duration}>
        <Shot4PacemakerCells />
      </Sequence>
      <Sequence from={SHOTS[4].start} durationInFrames={SHOTS[4].duration}>
        <Shot5ConductionCycle />
      </Sequence>
      <Sequence from={SHOTS[5].start} durationInFrames={SHOTS[5].duration}>
        <Shot6AutonomicControl />
      </Sequence>
      <Sequence from={SHOTS[6].start} durationInFrames={SHOTS[6].duration}>
        <Shot7Closing />
      </Sequence>

      <SubtitleOverlay />
    </AbsoluteFill>
  );
};
