export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1530;

export const SCENES = {
  s1Start: 0,
  s1End: 266,
  s2Start: 266,
  s2End: 372,
  s3Start: 372,
  s3End: 617,
  s4Start: 617,
  s4End: 732,
  s5Start: 732,
  s5End: 1176,
  s6Start: 1176,
  s6End: 1530,
} as const;

export const PALETTE = {
  inkDark: "#111827",
  slateMid: "#1E293B",
  creamBg: "#F6EFE6",
  creamFloor: "#E7DACB",
  mucosaRose: "#D47472",
  mucosaDeep: "#B85658",
  mucusSage: "#A8CBBF",
  reflexGold: "#F59E0B",
  reflexBright: "#FDE047",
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
    end: 170,
    line1: "Pernah nggak, hidungmu tiba-tiba geli,",
    line2: "lalu tanpa bisa ditahan langsung bersin?",
    highlight: "langsung bersin",
  },
  {
    start: 174,
    end: 262,
    line1: "Sebenarnya, apa yang terjadi",
    line2: "di dalam tubuhmu?",
    highlight: "di dalam tubuhmu",
  },
  {
    start: 270,
    end: 368,
    line1: "Bersin adalah sistem pembersih",
    line2: "darurat alami tubuh kita.",
    highlight: "pembersih",
  },
  {
    start: 376,
    end: 492,
    line1: "Saat debu, serbuk sari, atau iritan",
    line2: "masuk ke dalam rongga hidung,",
    highlight: "rongga hidung",
  },
  {
    start: 496,
    end: 613,
    line1: "partikel itu menyentuh mukosa dan",
    line2: "merangsang ujung saraf trigeminal.",
    highlight: "saraf trigeminal",
  },
  {
    start: 620,
    end: 728,
    line1: "Saraf ini langsung mengirim sinyal cepat",
    line2: "ke pusat refleks di batang otak.",
    highlight: "batang otak",
  },
  {
    start: 736,
    end: 874,
    line1: "Tubuh langsung menarik napas dalam",
    line2: "dan menutup saluran pita suara,",
    highlight: "pita suara",
  },
  {
    start: 878,
    end: 984,
    line1: "lalu otot dada dan diafragma menekan",
    line2: "kuat membangun tekanan udara.",
    highlight: "tekanan udara",
  },
  {
    start: 988,
    end: 1094,
    line1: "Begitu terbuka, udara menyembur kuat",
    line2: "untuk mengusir pengganggu keluar,",
    highlight: "menyembur kuat",
  },
  {
    start: 1098,
    end: 1172,
    line1: "sambil mata ikut tertutup",
    line2: "secara refleks.",
    highlight: "secara refleks",
  },
  {
    start: 1180,
    end: 1286,
    line1: "Jadi, jangan ditahan ya,",
    line2: "cukup tutup dengan tisu atau siku.",
    highlight: "tisu atau siku",
  },
  {
    start: 1290,
    end: 1392,
    line1: "Oh iya, pernah nggak kamu bersin",
    line2: "cuma gara-gara kena cahaya terang?",
    highlight: "cahaya terang",
  },
  {
    start: 1396,
    end: 1518,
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
