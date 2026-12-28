import gsap from "gsap";

export const FPS = 45;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_FRAMES = 2340;

export const SCENES = {
  s1aStart: 0,
  s1aEnd: 189,
  s1bStart: 189,
  s1bEnd: 387,
  s2Start: 387,
  s2End: 790,
  s3Start: 790,
  s3End: 1182,
  s4Start: 1182,
  s4End: 1643,
  s5aStart: 1643,
  s5aEnd: 1843,
  s5bStart: 1843,
  s5bEnd: 1931,
  s6Start: 1931,
  s6End: 2137,
  s7Start: 2137,
  s7End: 2340,
} as const;

export const PALETTE = {
  bgDark: "#0C151F",
  bgSurface: "#162332",
  bgStudio: "#EEF4FA",
  inkDark: "#1A2230",
  white: "#FFFFFF",
  foamWhite: "#F4F8FB",
  waterCyan: "#38BDF8",
  waterDeep: "#0284C7",
  oilAmber: "#E5A93B",
  oilDeep: "#B47A16",
  oxygenRed: "#EF4444",
  carbonSlate: "#334155",
  hydrogenLight: "#F1F5F9",
  sodiumViolet: "#A78BFA",
  skinBase: "#D9A77F",
  skinWarm: "#C7926A",
  accentGold: "#FDE047",
  textMuted: "#CBD5E1",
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

export interface SubtitleCue {
  start: number;
  end: number;
  line1: string;
  line2?: string;
  highlight?: string;
}

export const SUBTITLES: SubtitleCue[] = [
  {
    start: 14,
    end: 126,
    line1: "Coba siram tangan berminyak",
    line2: "pakai air saja.",
    highlight: "air saja.",
  },
  {
    start: 134,
    end: 186,
    line1: "Kok masih licin?",
    highlight: "masih licin?",
  },
  {
    start: 194,
    end: 328,
    line1: "Tapi begitu pakai sabun,",
    line2: "minyaknya langsung hilang.",
    highlight: "pakai sabun,",
  },
  {
    start: 332,
    end: 384,
    line1: "Kenapa bisa begitu?",
    highlight: "Kenapa bisa begitu?",
  },
  {
    start: 392,
    end: 522,
    line1: "Air itu molekul polar",
    line2: "yang saling berikatan erat.",
    highlight: "molekul polar",
  },
  {
    start: 526,
    end: 626,
    line1: "Sementara minyak bersifat nonpolar,",
    highlight: "nonpolar,",
  },
  {
    start: 628,
    end: 788,
    line1: "jadi air kesulitan membawanya",
    line2: "dan memilih lewat begitu saja.",
    highlight: "lewat begitu saja.",
  },
  {
    start: 794,
    end: 878,
    line1: "Nah, sabun punya trik unik!",
    highlight: "trik unik!",
  },
  {
    start: 882,
    end: 978,
    line1: "Molekul surfaktannya",
    line2: "punya dua sisi:",
    highlight: "surfaktannya",
  },
  {
    start: 980,
    end: 1178,
    line1: "kepala hidrofilik yang suka air,",
    line2: "dan ekor hidrofobik ke minyak.",
    highlight: "hidrofilik",
  },
  {
    start: 1186,
    end: 1376,
    line1: "Saat bertemu, ekor menyusup ke minyak",
    line2: "dan kepalanya menghadap ke air.",
    highlight: "menyusup ke minyak",
  },
  {
    start: 1380,
    end: 1474,
    line1: "Ini menurunkan tegangan antarmuka.",
    highlight: "tegangan antarmuka.",
  },
  {
    start: 1476,
    end: 1640,
    line1: "Saat konsentrasinya cukup,",
    line2: "molekul sabun membentuk misel.",
    highlight: "membentuk misel.",
  },
  {
    start: 1646,
    end: 1842,
    line1: "Saat tangan digosok, minyak terlepas",
    line2: "jadi tetesan kecil berlapis sabun,",
    highlight: "tetesan kecil",
  },
  {
    start: 1844,
    end: 1929,
    line1: "lalu mudah terbawa saat dibilas.",
    highlight: "terbawa saat dibilas.",
  },
  {
    start: 1934,
    end: 2030,
    line1: "Jadi, sabun tidak menghancurkan minyak,",
    highlight: "tidak menghancurkan",
  },
  {
    start: 2032,
    end: 2134,
    line1: "melainkan menjembatani",
    line2: "minyak dan air!",
    highlight: "menjembatani",
  },
  {
    start: 2140,
    end: 2330,
    line1: "SakuSains.",
    line2: "Kenali Dunia, Pahami Sains!",
    highlight: "Kenali Dunia, Pahami Sains!",
  },
];

export const clamp = (v: number, lo: number, hi: number): number =>
  Math.max(lo, Math.min(hi, v));

export const smootherStep = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

export const easeOutCubic = gsap.parseEase("power3.out");
export const easeInOutQuad = gsap.parseEase("power2.inOut");
export const easeOutBack = gsap.parseEase("back.out(1.4)");

export const evalEase = (fn: (t: number) => number, t: number): number =>
  fn(clamp(t, 0, 1));

export const posMod = (n: number, m: number): number => ((n % m) + m) % m;

export const isBlinking = (frame: number, offset = 0): boolean => {
  const cycle = 148;
  const f = posMod(frame + offset, cycle);
  return f >= 120 && f < 126;
};
