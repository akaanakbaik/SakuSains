import gsap from "gsap";

export const FPS = 45;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_SECONDS = 60;
export const TOTAL_FRAMES = FPS * TOTAL_SECONDS;

export const SCENES = {
  s1Start: 0,
  s1End: 280,
  s2Start: 280,
  s2End: 558,
  s3Start: 558,
  s3End: 810,
  s4Start: 810,
  s4End: 986,
  s5Start: 986,
  s5End: 1360,
  s6Start: 1360,
  s6End: 1925,
  s7Start: 1925,
  s7End: 2330,
  s8Start: 2330,
  s8End: 2700,
} as const;

export const THREE_MOUNT_START = 542;
export const THREE_MOUNT_END = 2348;

export const PALETTE = {
  bgSlate: "#161B20",
  bgMicro: "#12171D",
  sandstone: "#D9CBB6",
  wallWarm: "#CFC2AC",
  geckoSkin: "#8E886F",
  geckoDark: "#5E5A47",
  geckoLight: "#B6AE92",
  keratinAmber: "#E2A84B",
  keratinDeep: "#9D6B2A",
  dipoleCool: "#7AA6C2",
  white: "#F4F4F2",
  inkDark: "#10141A",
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

export const clamp = (v: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, v));

export const posMod = (n: number, m: number): number => ((n % m) + m) % m;

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const smoothStep = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

export const smootherStep = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

export const easeOutCubic = gsap.parseEase("power3.out");
export const easeInOutQuad = gsap.parseEase("power2.inOut");
export const easeInOutCubic = gsap.parseEase("power3.inOut");

export const evalEase = (easeFn: (v: number) => number, t: number): number =>
  easeFn(clamp(t, 0, 1));

export const isBlinking = (frame: number, offset = 0): boolean => {
  const cycle = posMod(frame + offset, 155);
  return cycle >= 146 && cycle < 152;
};

export interface SubtitleCue {
  start: number;
  end: number;
  line1: string;
  line2?: string;
  highlight?: string;
}

export const SUBTITLES: SubtitleCue[] = [
  {
    start: 16,
    end: 270,
    line1: "Lihat cicak ini: merayap tegak",
    line2: "bahkan berjalan terbalik tanpa jatuh.",
    highlight: "tanpa jatuh",
  },
  {
    start: 284,
    end: 546,
    line1: "Kok bisa? Kakinya bukan lem,",
    line2: "dan bukan pula alat pengisap udara.",
    highlight: "bukan lem",
  },
  {
    start: 562,
    end: 806,
    line1: "Di bawah jarinya ada bantalan tipis",
    line2: "berlapis bernama lamellae.",
    highlight: "lamellae",
  },
  {
    start: 816,
    end: 974,
    line1: "Dipenuhi jutaan rambut mikroskopis",
    line2: "yang disebut setae.",
    highlight: "setae",
  },
  {
    start: 988,
    end: 1348,
    line1: "Tiap setae bercabang menjadi ratusan",
    line2: "ujung pipih nanometer: spatulae.",
    highlight: "spatulae",
  },
  {
    start: 1364,
    end: 1645,
    line1: "Saat menempel amat dekat, bekerja",
    line2: "gaya tarik lembut van der Waals.",
    highlight: "van der Waals",
  },
  {
    start: 1656,
    end: 1912,
    line1: "Satu kontak memang sangat kecil,",
    line2: "tapi jutaan kontak menahan bobotnya.",
    highlight: "jutaan kontak",
  },
  {
    start: 1930,
    end: 2318,
    line1: "Saat melepas langkah, jarinya",
    line2: "menggulung lewat 30 derajat.",
    highlight: "30 derajat",
  },
  {
    start: 2334,
    end: 2500,
    line1: "Sederhana dilihat, namun bekerja",
    line2: "luar biasa di dunia mikro.",
    highlight: "dunia mikro",
  },
  {
    start: 2510,
    end: 2665,
    line1: "SakuSains.",
    line2: "Kenali Dunia, Pahami Sains!",
    highlight: "SakuSains",
  },
];
