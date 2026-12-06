export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1560;

export const SCENES = {
  s1Start: 0,
  s1Cut: 144,
  s1End: 264,
  s2Start: 264,
  s2End: 368,
  s3Start: 368,
  s3End: 596,
  s4Start: 596,
  s4End: 905,
  s5Start: 905,
  s5End: 1086,
  s6Start: 1086,
  s6End: 1438,
  s7Start: 1438,
  s7End: 1560,
} as const;

export const PALETTE = {
  inkDark: "#111827",
  slateMid: "#1E293B",
  slateLight: "#334155",
  creamBg: "#F6EFE6",
  creamWarm: "#EFE5D8",
  tissueRose: "#D97875",
  tissueDeep: "#B85656",
  aromaGold: "#F59E0B",
  aromaBright: "#FDE047",
  mucusSage: "#7AA899",
  mucusDeep: "#4E786B",
  white: "#FFFFFF",
  mutedText: "#CBD5E1",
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
    start: 2,
    end: 140,
    line1: "Pernah nggak, saat hidung tersumbat,",
    line2: "makanan favorit tiba-tiba terasa hambar?",
    highlight: "hambar",
  },
  {
    start: 146,
    end: 260,
    line1: "Padahal lidahmu masih baik-baik saja.",
    line2: "Kenapa bisa begitu?",
    highlight: "lidahmu",
  },
  {
    start: 268,
    end: 364,
    line1: "Ternyata, cita rasa makanan",
    line2: "bukan cuma kerja lidah.",
    highlight: "cita rasa",
  },
  {
    start: 372,
    end: 498,
    line1: "Lidah mendeteksi lima rasa dasar:",
    line2: "manis, asin, asam, pahit, dan umami",
    highlight: "lima rasa dasar",
  },
  {
    start: 500,
    end: 592,
    line1: "lewat ribuan kuncup pengecap",
    line2: "di permukaan lidahmu.",
    highlight: "kuncup pengecap",
  },
  {
    start: 600,
    end: 718,
    line1: "Tapi saat kamu mengunyah, molekul aroma",
    line2: "naik dari belakang rongga mulut",
    highlight: "molekul aroma",
  },
  {
    start: 720,
    end: 814,
    line1: "menuju rongga hidung",
    line2: "lewat jalur retronasal.",
    highlight: "jalur retronasal",
  },
  {
    start: 816,
    end: 901,
    line1: "Di sana, reseptor penciuman",
    line2: "langsung menangkap aromanya.",
    highlight: "reseptor penciuman",
  },
  {
    start: 908,
    end: 1004,
    line1: "Lalu, otak menggabungkan sinyal rasa",
    line2: "dari lidah dan aroma dari hidung",
    highlight: "otak menggabungkan",
  },
  {
    start: 1006,
    end: 1082,
    line1: "menjadi satu cita rasa",
    line2: "yang utuh dan kaya.",
    highlight: "cita rasa",
  },
  {
    start: 1090,
    end: 1244,
    line1: "Saat hidung tersumbat flu, pembengkakan",
    line2: "dan lendir menghalangi jalur aroma itu.",
    highlight: "menghalangi",
  },
  {
    start: 1248,
    end: 1432,
    line1: "Lidah tetap merasakan manis atau asin,",
    line2: "tapi tanpa aroma, rasanya jauh lebih datar.",
    highlight: "tanpa aroma",
  },
  {
    start: 1440,
    end: 1554,
    line1: "SakuSains.",
    line2: "Kenali Dunia, Pahami Sains!",
    highlight: "SakuSains",
  },
];

export const clamp = (v: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, v));

export const smootherStep = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const isBlinking = (frame: number, offset = 0): boolean => {
  const period = 54;
  const f = (frame + offset) % period;
  return f >= 0 && f < 4;
};
