export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1575;

export const SCENES = {
  s1Start: 0,
  s1End: 216,
  s2Start: 216,
  s2End: 324,
  s3Start: 324,
  s3End: 576,
  s4Start: 576,
  s4End: 780,
  s5Start: 780,
  s5End: 1245,
  s6Start: 1245,
  s6End: 1575,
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
    start: 4,
    end: 118,
    line1: "Pernah nggak, hidungmu tiba-tiba geli,",
    line2: "lalu tanpa bisa ditahan langsung bersin?",
    highlight: "langsung bersin",
  },
  {
    start: 122,
    end: 212,
    line1: "Sebenarnya, apa yang terjadi",
    line2: "di dalam tubuhmu?",
    highlight: "di dalam tubuhmu",
  },
  {
    start: 220,
    end: 320,
    line1: "Bersin adalah sistem pembersih",
    line2: "darurat alami tubuh kita.",
    highlight: "pembersih",
  },
  {
    start: 328,
    end: 452,
    line1: "Saat debu, serbuk sari, atau iritan",
    line2: "masuk ke dalam rongga hidung,",
    highlight: "rongga hidung",
  },
  {
    start: 456,
    end: 572,
    line1: "partikel itu menyentuh mukosa dan",
    line2: "merangsang ujung saraf trigeminal.",
    highlight: "saraf trigeminal",
  },
  {
    start: 582,
    end: 774,
    line1: "Saraf ini langsung mengirim sinyal cepat",
    line2: "ke pusat refleks di batang otak.",
    highlight: "batang otak",
  },
  {
    start: 786,
    end: 912,
    line1: "Tubuh langsung menarik napas dalam",
    line2: "dan menutup saluran pita suara,",
    highlight: "pita suara",
  },
  {
    start: 916,
    end: 1038,
    line1: "lalu otot dada dan diafragma menekan",
    line2: "kuat membangun tekanan udara.",
    highlight: "tekanan udara",
  },
  {
    start: 1042,
    end: 1152,
    line1: "Begitu terbuka, udara menyembur kuat",
    line2: "untuk mengusir pengganggu keluar,",
    highlight: "menyembur kuat",
  },
  {
    start: 1156,
    end: 1240,
    line1: "sambil mata ikut tertutup",
    line2: "secara refleks.",
    highlight: "secara refleks",
  },
  {
    start: 1250,
    end: 1352,
    line1: "Jadi, jangan ditahan ya,",
    line2: "cukup tutup dengan tisu atau siku.",
    highlight: "tisu atau siku",
  },
  {
    start: 1356,
    end: 1468,
    line1: "Oh iya, pernah nggak kamu bersin",
    line2: "cuma gara-gara kena cahaya terang?",
    highlight: "cahaya terang",
  },
  {
    start: 1474,
    end: 1568,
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
