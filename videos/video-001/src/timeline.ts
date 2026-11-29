import { interpolate } from "remotion";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const TOTAL_FRAMES = 1275;

export const SHOTS = [
  { id: 1, name: "Hook", start: 0, duration: 195 },
  { id: 2, name: "IntroSaku", start: 195, duration: 150 },
  { id: 3, name: "Concept", start: 345, duration: 180 },
  { id: 4, name: "Topics", start: 525, duration: 195 },
  { id: 5, name: "EverydayScience", start: 720, duration: 165 },
  { id: 6, name: "TeaserHeart", start: 885, duration: 195 },
  { id: 7, name: "Platforms", start: 1080, duration: 105 },
  { id: 8, name: "Closing", start: 1185, duration: 90 },
] as const;

// Official Saku palette from Saku.md plus clean editorial backgrounds.
export const PALETTE = {
  bgLight: "#EDF1F5",
  bgWarm: "#F2EFE9",
  bgDark: "#1A2538",
  bgSpace: "#121A2B",
  textPrimary: "#1D2430",
  textSecondary: "#4B5565",
  textOnDark: "#F4F6F9",
  accentBlue: "#263B59",
  accentSky: "#3B82C4",
  accentCoral: "#D9534F",
  accentGold: "#E5A93B",
  accentTeal: "#2B8A78",
  cardBg: "#FFFFFF",
  cardBorder: "#DCE2EA",
  // Saku official colors (Saku.md)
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

// Continuous subtle push-in so no shot has static frozen frames.
export function cameraCreep(
  localFrame: number,
  duration: number,
  from = 1,
  to = 1.035
): number {
  return interpolate(localFrame, [0, duration], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

// Natural 4-frame eye blink every ~54 frames (1.8s).
export function isBlinking(frame: number): boolean {
  const cycle = frame % 54;
  return cycle >= 48 && cycle <= 51;
}
