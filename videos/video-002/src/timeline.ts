import { interpolate } from "remotion";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const TOTAL_FRAMES = 1320; // 44.0 seconds (preview timing; re-sync when final V4 audio arrives)

export const SHOTS = [
  { id: 1, name: "SleepHook", start: 0, duration: 165 },
  { id: 2, name: "SakuChestDive", start: 165, duration: 120 },
  { id: 3, name: "SANodeReveal", start: 285, duration: 210 },
  { id: 4, name: "PacemakerCells", start: 495, duration: 150 },
  { id: 5, name: "ConductionCycle", start: 645, duration: 285 },
  { id: 6, name: "AutonomicControl", start: 930, duration: 255 },
  { id: 7, name: "Closing", start: 1185, duration: 135 },
] as const;

export const PALETTE = {
  bgLight: "#EDF1F5",
  bgWarm: "#F2EFE9",
  bgNight: "#141D2E",
  bgOrgan: "#172234",
  textPrimary: "#1D2430",
  textSecondary: "#4B5565",
  textOnDark: "#F4F6F9",
  accentBlue: "#263B59",
  accentSky: "#38BDF8",
  accentCoral: "#E05252",
  accentOrange: "#FB923C",
  accentGold: "#F59E0B",
  accentElectric: "#FDE047",
  accentTeal: "#2B8A78",
  // Anatomical heart palette
  heartMuscle: "#C9444B",
  heartMuscleDark: "#9E2F36",
  heartMuscleLight: "#DF6A70",
  heartChamber: "#6B1D24",
  aortaRed: "#D14949",
  venaBlue: "#3B6EA5",
  pulmonaryBlue: "#527FA8",
  // Official Saku palette (Saku.md)
  sakuHair: "#25272B",
  sakuHairHighlight: "#41434A",
  sakuBrow: "#302923",
  sakuSkin: "#D9A77F",
  sakuSkinShadow: "#B98260",
  sakuSkinHighlight: "#EBC29E",
  sakuIris: "#493125",
  sakuPupil: "#171717",
  sakuGlasses: "#252525",
  sakuMouth: "#A85F55",
  sakuCoat: "#F4F4F2",
  sakuShirt: "#263B59",
  sakuPants: "#41434A",
  sakuShoes: "#F5F5F5",
  sakuOutline: "#303238",
} as const;

export const FONT_FAMILY =
  "'Plus Jakarta Sans', 'Nunito', 'Segoe UI', system-ui, -apple-system, sans-serif";

export function cameraCreep(
  localFrame: number,
  duration: number,
  from = 1,
  to = 1.038
): number {
  return interpolate(localFrame, [0, duration], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function isBlinking(frame: number): boolean {
  const cycle = frame % 56;
  return cycle >= 50 && cycle <= 53;
}

export function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}
