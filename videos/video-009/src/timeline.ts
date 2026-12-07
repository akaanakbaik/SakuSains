export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1560;

export const SCENES = {
  s1Start: 0,
  s1End: 225,
  s2Start: 225,
  s2End: 555,
  s3Start: 555,
  s3End: 885,
  s4Start: 885,
  s4End: 1290,
  s5Start: 1290,
  s5End: 1560,
} as const;

export const PALETTE = {
  inkDark: "#1A0E12",
  tissueBg: "#261218",
  creamBg: "#F6EFE6",
  creamFloor: "#E7DACB",
  epidermis: "#D8A47F",
  epidermisDeep: "#BC845E",
  dermis: "#9E4A52",
  dermisDeep: "#7A323B",
  hypodermis: "#CFA86E",
  vesselRed: "#B91C1C",
  bloodBright: "#DC2626",
  plateletCream: "#FDE68A",
  fibrinGold: "#F5C869",
  immuneBlue: "#DCEEFB",
  immuneCore: "#60A5FA",
  macrophageTeal: "#99D5C9",
  scabDark: "#5A1E1C",
  fibroblastCoral: "#F29C85",
  collagenWarm: "#F3D9A4",
  accentGold: "#FDE047",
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
    start: 8,
    end: 112,
    line1: "Pernah sadar nggak? Saat jarimu",
    line2: "tergores kecil, darah memang keluar.",
    highlight: "tergores kecil",
  },
  {
    start: 116,
    end: 220,
    line1: "Tapi tak lama, perdarahannya berhenti.",
    line2: "Bagaimana kulit kita memperbaikinya?",
    highlight: "memperbaikinya",
  },
  {
    start: 230,
    end: 326,
    line1: "Tubuh punya sistem perbaikan alami",
    line2: "yang bekerja secara bertahap.",
    highlight: "perbaikan alami",
  },
  {
    start: 330,
    end: 438,
    line1: "Pertama, pembuluh darah menyempit,",
    line2: "lalu trombosit membentuk sumbat awal,",
    highlight: "trombosit",
  },
  {
    start: 442,
    end: 550,
    line1: "dan jaring fibrin menguncinya",
    line2: "menjadi bekuan darah yang kuat.",
    highlight: "jaring fibrin",
  },
  {
    start: 560,
    end: 710,
    line1: "Selanjutnya, neutrofil dan makrofag",
    line2: "membersihkan bakteri dan jaringan rusak.",
    highlight: "neutrofil dan makrofag",
  },
  {
    start: 715,
    end: 880,
    line1: "Darah mengering membentuk keropeng",
    line2: "pelindung sementara, bukan kulit baru.",
    highlight: "pelindung sementara",
  },
  {
    start: 890,
    end: 1015,
    line1: "Di bawah keropeng, fibroblas membuat",
    line2: "kolagen dan pembuluh darah baru tumbuh,",
    highlight: "kolagen",
  },
  {
    start: 1020,
    end: 1140,
    line1: "lalu sel kulit keratinosit perlahan",
    line2: "menutup kembali permukaan luka.",
    highlight: "keratinosit",
  },
  {
    start: 1145,
    end: 1285,
    line1: "Jaringan baru ditata ulang agar kuat,",
    line2: "kecepatannya tergantung kedalaman luka.",
    highlight: "kedalaman luka",
  },
  {
    start: 1296,
    end: 1418,
    line1: "Pernah punya bekas luka yang",
    line2: "ceritanya paling kamu ingat?",
    highlight: "bekas luka",
  },
  {
    start: 1426,
    end: 1548,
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

export const posMod = (x: number): number => ((x % 1) + 1) % 1;

export const isBlinking = (frame: number, offset = 0): boolean => {
  const period = 54;
  const f = (frame + offset) % period;
  return f >= 0 && f < 4;
};
