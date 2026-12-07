export const FPS = 45;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_FRAMES = 2475;

export const SCENES = {
  s1aStart: 0,
  s1aEnd: 165,
  s1bStart: 165,
  s1bEnd: 292,
  s2Start: 292,
  s2End: 697,
  s3Start: 697,
  s3End: 1170,
  s4Start: 1170,
  s4End: 1710,
  s5Start: 1710,
  s5End: 2115,
  s6aStart: 2115,
  s6aEnd: 2295,
  s6bStart: 2295,
  s6bEnd: 2475,
} as const;

export const PALETTE = {
  bgDark: "#0E131B",
  bgSurface: "#161E2A",
  bgStudioTop: "#EEF4FA",
  bgStudioBottom: "#DCE7F3",
  white: "#FFFFFF",
  inkDark: "#1A2230",
  accentGold: "#FDE047",
  accentCyan: "#38BDF8",
  accentTeal: "#2DD4BF",
  onionIvory: "#E8D8C3",
  onionPurple: "#8B5488",
  onionWall: "#C89EC4",
  sulfurYellow: "#EAB308",
  oxygenRed: "#EF4444",
  carbonDark: "#374151",
  hydrogenLight: "#F3F4F6",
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
    end: 158,
    line1: "Pernah motong bawang,",
    line2: "tapi malah bikin kita menangis?",
    highlight: "menangis?",
  },
  {
    start: 168,
    end: 282,
    line1: "Padahal, bawangnya",
    line2: "nggak menyedihkan!",
    highlight: "nggak menyedihkan!",
  },
  {
    start: 306,
    end: 495,
    line1: "Saat pisau memotong bawang,",
    line2: "dinding sel tumbuhan ikut pecah.",
    highlight: "dinding sel",
  },
  {
    start: 505,
    end: 688,
    line1: "Kompartemen sel yang terpisah",
    line2: "akhirnya mulai bercampur.",
    highlight: "bercampur.",
  },
  {
    start: 710,
    end: 930,
    line1: "Senyawa sulfur bertemu alliinase,",
    line2: "lalu diubah oleh enzim LFS.",
    highlight: "enzim LFS.",
  },
  {
    start: 940,
    end: 1160,
    line1: "Terbentuk senyawa mudah menguap:",
    line2: "syn-propanethial-S-oxide.",
    highlight: "syn-propanethial-S-oxide.",
  },
  {
    start: 1185,
    end: 1380,
    line1: "Molekul tak kasatmata ini melayang,",
    line2: "lalu menyentuh permukaan kornea.",
    highlight: "kornea.",
  },
  {
    start: 1392,
    end: 1555,
    line1: "Ujung saraf sensorik kornea",
    line2: "langsung mendeteksi iritasi.",
    highlight: "saraf sensorik",
  },
  {
    start: 1565,
    end: 1700,
    line1: "Sinyal dikirim lewat saraf trigeminal",
    line2: "menuju pusat refleks batang otak.",
    highlight: "saraf trigeminal",
  },
  {
    start: 1722,
    end: 1920,
    line1: "Secara refleks, saraf fasialis",
    line2: "mengaktifkan kelenjar lakrimal.",
    highlight: "kelenjar lakrimal.",
  },
  {
    start: 1930,
    end: 2105,
    line1: "Air mata diproduksi lebih banyak",
    line2: "untuk mengencerkan dan membilas iritan.",
    highlight: "membilas",
  },
  {
    start: 2125,
    end: 2290,
    line1: "Jadi, bukan bawangnya yang bikin sedih.",
    line2: "Itu refleks alami mata melindungi diri!",
    highlight: "refleks alami",
  },
  {
    start: 2305,
    end: 2465,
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

export const posMod = (n: number, m: number): number => ((n % m) + m) % m;

export const isBlinking = (frame: number, offset = 0): boolean => {
  const cycle = 148;
  const f = posMod(frame + offset, cycle);
  return f >= 120 && f < 126;
};
