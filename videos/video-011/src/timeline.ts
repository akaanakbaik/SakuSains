import gsap from "gsap";

export const FPS = 45;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_FRAMES = 2385;

export const SCENES = {
  s1aStart: 0,
  s1aEnd: 135,
  s1bStart: 135,
  s1bEnd: 248,
  s2Start: 248,
  s2End: 585,
  s3Start: 585,
  s3End: 990,
  s4Start: 990,
  s4End: 1463,
  s5aStart: 1463,
  s5aEnd: 1710,
  s5bStart: 1710,
  s5bEnd: 1890,
  s6Start: 1890,
  s6End: 2205,
  s7Start: 2205,
  s7End: 2385,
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
    start: 10,
    end: 132,
    line1: "Coba siram tangan berminyak",
    line2: "pakai air saja. Kok masih licin?",
    highlight: "masih licin?",
  },
  {
    start: 136,
    end: 244,
    line1: "Begitu pakai sabun, minyak hilang.",
    line2: "Kenapa bisa begitu?",
    highlight: "Kenapa bisa begitu?",
  },
  {
    start: 256,
    end: 416,
    line1: "Air itu molekul polar",
    line2: "yang saling berikatan erat.",
    highlight: "molekul polar",
  },
  {
    start: 418,
    end: 580,
    line1: "Sementara minyak bersifat nonpolar,",
    line2: "jadi air memilih lewat begitu saja.",
    highlight: "nonpolar",
  },
  {
    start: 594,
    end: 785,
    line1: "Sabun punya trik unik!",
    line2: "Molekul surfaktannya punya dua sisi.",
    highlight: "surfaktannya",
  },
  {
    start: 787,
    end: 985,
    line1: "Kepala hidrofilik suka air,",
    line2: "ekor hidrofobik menempel ke minyak.",
    highlight: "hidrofilik",
  },
  {
    start: 1000,
    end: 1235,
    line1: "Ekornya menyusup ke minyak,",
    line2: "kepalanya menghadap ke air.",
    highlight: "menyusup ke minyak",
  },
  {
    start: 1237,
    end: 1456,
    line1: "Tegangan antarmuka turun.",
    line2: "Di atas CMC, terbentuk juga misel.",
    highlight: "misel",
  },
  {
    start: 1472,
    end: 1705,
    line1: "Saat tangan digosok, lapisan minyak",
    line2: "terlepas jadi tetesan berlapis sabun.",
    highlight: "tetesan berlapis sabun",
  },
  {
    start: 1714,
    end: 1884,
    line1: "Tetesan stabil itu pun mudah",
    line2: "terbawa aliran air saat dibilas.",
    highlight: "terbawa aliran air",
  },
  {
    start: 1898,
    end: 2196,
    line1: "Sabun tidak menghancurkan minyak,",
    line2: "tapi menjembatani minyak dan air!",
    highlight: "menjembatani minyak dan air!",
  },
  {
    start: 2212,
    end: 2374,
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
