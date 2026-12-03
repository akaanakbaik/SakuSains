export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_FRAMES = 1620; // 54.0 seconds synced to final-mix.mp3

export const FONT_FAMILY =
  "'Inter', 'Plus Jakarta Sans', 'Segoe UI', system-ui, -apple-system, sans-serif";

export const PALETTE = {
  bgDark: "#141C2B",
  bgDarkDeep: "#0B111E",
  bgWarmPaper: "#F4EFE6",
  accentTeal: "#38BDF8",
  accentAmber: "#F59E0B",
  accentCoral: "#FB7185",
  textLight: "#F8FAFC",
  textMuted: "#CBD5E1",
  subtitleBg: "rgba(15, 23, 42, 0.84)",
  subtitleHighlight: "#FBBF24",
  // Official Saku.md color tokens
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

export const SHOTS = {
  S1_hook: { start: 0, end: 252 },
  S2_saku: { start: 252, end: 486 },
  S3_term: { start: 486, end: 804 },
  S4_gaze: { start: 804, end: 1032 },
  S5_brain: { start: 1032, end: 1323 },
  S6_close: { start: 1323, end: 1620 },
} as const;

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

// Frame-accurately synced to ElevenLabs V4 narration (atempo=1.08, 54.0s)
export const SUBTITLES: SubtitleCue[] = [
  {
    start: 2,
    end: 68,
    text: "Pernah nggak, kamu melihat\nseseorang menguap...",
    highlight: "menguap",
  },
  {
    start: 71,
    end: 170,
    text: "lalu beberapa detik kemudian,\nkamu ikut menguap juga?",
    highlight: "ikut menguap",
  },
  {
    start: 173,
    end: 250,
    text: "Padahal, kamu tadinya tidak\nmerasa mengantuk.",
    highlight: "tidak merasa mengantuk",
  },
  {
    start: 255,
    end: 318,
    text: "Saku juga sering begitu.",
    highlight: "Saku",
  },
  {
    start: 321,
    end: 414,
    text: "Mau ditahan sekuat apa pun,\nbegitu melihat temannya menguap,",
    highlight: "melihat temannya menguap",
  },
  {
    start: 417,
    end: 484,
    text: "mulutnya langsung ikut terbuka.",
    highlight: "ikut terbuka",
  },
  {
    start: 489,
    end: 572,
    text: "Fenomena ini disebut\nmenguap menular.",
    highlight: "menguap menular",
  },
  {
    start: 575,
    end: 708,
    text: "Penelitian menunjukkan, melihat\ngerakan wajah adalah pemicu utamanya,",
    highlight: "melihat gerakan wajah",
  },
  {
    start: 711,
    end: 802,
    text: "lebih kuat daripada sekadar\nmendengar suaranya.",
    highlight: "lebih kuat",
  },
  {
    start: 807,
    end: 910,
    text: "Tapi, bukan karena ada satu\ntombol khusus di otak.",
    highlight: "bukan karena ada satu tombol",
  },
  {
    start: 914,
    end: 1030,
    text: "Saat melihat orang menguap,\notak memproses pengamatan tindakan,",
    highlight: "pengamatan tindakan",
  },
  {
    start: 1034,
    end: 1176,
    text: "perhatian sosial, kedekatan, dan\nrespons emosional secara bersamaan.",
    highlight: "perhatian sosial",
  },
  {
    start: 1180,
    end: 1321,
    text: "Namun, ilmuwan masih meneliti\nbagaimana semua proses itu bekerja.",
    highlight: "masih meneliti",
  },
  {
    start: 1326,
    end: 1474,
    text: "Dan tenang saja, tidak ikut menguap\nbukan berarti kamu kurang empati.",
    highlight: "bukan berarti kamu kurang empati",
  },
  {
    start: 1478,
    end: 1612,
    text: "Nah, sekarang... setelah menonton ini,\nkamu ikut menguap juga nggak?",
    highlight: "ikut menguap juga nggak?",
  },
];

export function clamp(v: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smootherStep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function easeOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function isBlinking(frame: number, phaseOffset = 0): boolean {
  const period = 56;
  const f = (frame + phaseOffset) % period;
  return f >= 46 && f <= 49;
}

export function gyralFoldField(x: number, y: number, z: number): number {
  const a =
    Math.sin(x * 5.2 + Math.cos(y * 4.4 + z * 3.1) * 1.45) +
    Math.cos(y * 5.6 - Math.sin(z * 4.8 + x * 2.9) * 1.35) +
    Math.sin(z * 5.0 + Math.cos(x * 4.2 - y * 3.7) * 1.4);
  return clamp((a + 3) / 6, 0, 1);
}
