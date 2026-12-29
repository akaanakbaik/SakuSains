import gsap from "gsap";

export const FPS = 45;
export const DURATION_SEC = 60;
export const DURATION_FRAMES = FPS * DURATION_SEC;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SCENES = {
  s1Start: 0,
  s1End: 358,
  s2Start: 358,
  s2End: 504,
  s3Start: 504,
  s3End: 729,
  s4Start: 729,
  s4End: 1413,
  s5aStart: 1413,
  s5aEnd: 1791,
  s5bStart: 1791,
  s5bEnd: 1861,
  s6aStart: 1861,
  s6aEnd: 2090,
  s6bStart: 2090,
  s6bEnd: 2279,
  s7aStart: 2279,
  s7aEnd: 2491,
  s7bStart: 2491,
  s7bEnd: 2700,
} as const;

export const POP_TIMING = {
  crackStart: 1430,
  popBurst: 1440,
  expandEnd: 1516,
  jumpStart: 1476,
  jumpEnd: 1570,
} as const;

export const PALETTE = {
  castIron: "#121014",
  surfaceDark: "#1D1920",
  pericarpAmber: "#D98A2B",
  pericarpDeep: "#9C5519",
  starchCream: "#F7F1E1",
  thermalEmber: "#E85D2A",
  moistureCyan: "#67B9E0",
  slateLight: "#CBD5E1",
  white: "#FFFFFF",
  studioBg: "#EEF4FA",
  studioInk: "#1A2230",
  sakuSkin: "#D9A77F",
  sakuSkinShadow: "#B98260",
  sakuSkinHighlight: "#EBC29E",
  sakuHair: "#25272B",
  sakuHairHighlight: "#41434A",
  sakuBrow: "#302923",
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

export const clamp = (val: number, min = 0, max = 1): number =>
  Math.max(min, Math.min(max, val));

export const smootherStep = (x: number): number => {
  const t = clamp(x, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export const posMod = (n: number, m: number): number => ((n % m) + m) % m;

export const seededRandom = (seed: number): number => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

export const isBlinking = (frame: number, offset = 0): boolean => {
  const cycle = posMod(frame + offset, 126);
  return cycle >= 118 && cycle < 124;
};

export type EasingFn = (t: number) => number;

export const easeOutCubic: EasingFn = gsap.parseEase("power3.out");
export const easeInOutQuad: EasingFn = gsap.parseEase("power2.inOut");
export const easeOutBack: EasingFn = gsap.parseEase("back.out(1.3)");
export const easeInCubic: EasingFn = gsap.parseEase("power3.in");

export const evalEase = (fn: EasingFn, t: number): number => fn(clamp(t, 0, 1));

export interface SubtitleCue {
  start: number;
  end: number;
  line1: string;
  line2?: string;
  highlight?: string;
}

const sec = (s: number): number => Math.round(s * FPS);

export const SUBTITLES: SubtitleCue[] = [
  {
    start: sec(0.68),
    end: sec(3.60),
    line1: "Biji jagung keras ini tampak diam",
    line2: "di panci panas.",
    highlight: "diam",
  },
  {
    start: sec(3.90),
    end: sec(7.15),
    line1: "Tapi sebentar lagi, ia meledak",
    line2: "puluhan kali lebih besar.",
    highlight: "meledak",
  },
  {
    start: sec(7.38),
    end: sec(8.30),
    line1: "Kok bisa?",
    highlight: "Kok bisa?",
  },
  {
    start: sec(9.52),
    end: sec(11.35),
    line1: "Rahasianya ada di dalam.",
    highlight: "di dalam",
  },
  {
    start: sec(11.50),
    end: sec(13.35),
    line1: "Di balik kulit kedap",
    line2: "bernama perikarp,",
    highlight: "perikarp",
  },
  {
    start: sec(13.48),
    end: sec(15.65),
    line1: "tersimpan pati padat",
    line2: "dan sedikit air.",
    highlight: "pati padat",
  },
  {
    start: sec(16.55),
    end: sec(20.02),
    line1: "Saat dipanaskan mendekati",
    line2: "180 derajat Celsius,",
    highlight: "180 derajat Celsius",
  },
  {
    start: sec(20.18),
    end: sec(22.15),
    line1: "air menjadi uap",
    line2: "bertekanan tinggi.",
    highlight: "bertekanan tinggi",
  },
  {
    start: sec(22.35),
    end: sec(25.00),
    line1: "Kulit keras itu menahannya",
    line2: "bagai panci presto mini,",
    highlight: "panci presto mini",
  },
  {
    start: sec(25.20),
    end: sec(27.55),
    line1: "sementara pati melunak",
    line2: "jadi gel panas.",
    highlight: "gel panas",
  },
  {
    start: sec(28.75),
    end: sec(30.55),
    line1: "Begitu melewati",
    line2: "batas kuatnya...",
    highlight: "batas kuatnya",
  },
  {
    start: sec(30.76),
    end: sec(31.72),
    line1: "kulit pun retak!",
    highlight: "retak!",
  },
  {
    start: sec(33.88),
    end: sec(36.75),
    line1: "Tekanan turun drastis, uap mendorong",
    line2: "pati mengembang jadi busa berpori",
    highlight: "busa berpori",
  },
  {
    start: sec(36.85),
    end: sec(40.45),
    line1: "yang seketika mengeras",
    line2: "dan melontarkan popcorn.",
    highlight: "melontarkan",
  },
  {
    start: sec(41.35),
    end: sec(44.20),
    line1: "Uniknya, suara pop lahir dari",
    line2: "pelepasan uap di rongga dalam,",
    highlight: "pelepasan uap",
  },
  {
    start: sec(44.30),
    end: sec(46.28),
    line1: "bukan sekadar kulit pecah.",
    highlight: "bukan sekadar",
  },
  {
    start: sec(46.78),
    end: sec(50.32),
    line1: "Biji gagal meletup biasanya terlalu",
    line2: "kering atau kulitnya sudah retak.",
    highlight: "terlalu kering",
  },
  {
    start: sec(51.05),
    end: sec(55.20),
    line1: "Semua berkat paduan air, panas,",
    line2: "tekanan, dan ekspansi pati.",
    highlight: "ekspansi pati",
  },
  {
    start: sec(55.80),
    end: sec(58.65),
    line1: "SakuSains.",
    line2: "Kenali Dunia, Pahami Sains!",
    highlight: "SakuSains",
  },
];
