export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1620;

export const PALETTE = {
  bgDeep: "#131A26",
  bgStudio: "#F3ECE2",
  skinWarm: "#E5C1A0",
  skinDermis: "#D99B82",
  skinHypodermis: "#E7C478",
  muscleRose: "#C85A53",
  muscleActive: "#DC4B42",
  amber: "#F59E0B",
  amberSoft: "#FBBF24",
  iceBlue: "#7DD3FC",
  textLight: "#F8FAFC",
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

export const SHOTS = {
  S1_hook: { start: 0, end: 156 },
  S2_chills: { start: 156, end: 348 },
  S3_saku: { start: 348, end: 684 },
  S4_enter: { start: 684, end: 852 },
  S5_mech: { start: 852, end: 1137 },
  S6_evol: { start: 1137, end: 1428 },
  S7_close: { start: 1428, end: 1620 },
} as const;

export interface SubtitleCue {
  start: number;
  end: number;
  lines: string[];
  highlight?: string;
}

export const SUBTITLES: SubtitleCue[] = [
  {
    start: 2,
    end: 88,
    lines: ["Pernah nggak, saat udara dingin", "menyentuh kulitmu,"],
    highlight: "udara dingin",
  },
  {
    start: 90,
    end: 152,
    lines: ["tiba-tiba muncul", "bintil-bintil kecil?"],
    highlight: "bintil-bintil kecil",
  },
  {
    start: 156,
    end: 268,
    lines: ["Saat mendengar musik menyentuh,", "kamu juga merasa merinding."],
    highlight: "merinding",
  },
  {
    start: 274,
    end: 344,
    lines: ["Tapi, apakah keduanya", "selalu sama?"],
    highlight: "selalu sama",
  },
  {
    start: 350,
    end: 536,
    lines: ["Ternyata tidak selalu. Merinding emosi", "belum tentu membuat kulit berbintil."],
    highlight: "belum tentu",
  },
  {
    start: 541,
    end: 680,
    lines: ["Saat kulit benar-benar merinding,", "ada mekanisme di bawahnya."],
    highlight: "mekanisme",
  },
  {
    start: 688,
    end: 785,
    lines: ["Di dalam kulit, setiap folikel rambut", "terhubung dengan otot polos kecil"],
    highlight: "otot polos kecil",
  },
  {
    start: 787,
    end: 848,
    lines: ["bernama arrector pili."],
    highlight: "arrector pili",
  },
  {
    start: 854,
    end: 998,
    lines: ["Saat sistem saraf simpatik aktif,", "otot arrector pili berkontraksi."],
    highlight: "saraf simpatik",
  },
  {
    start: 1002,
    end: 1132,
    lines: ["Tarikannya mengangkat rambut", "dan membentuk tonjolan kulit."],
    highlight: "mengangkat rambut",
  },
  {
    start: 1138,
    end: 1338,
    lines: ["Pada mamalia berbulu, ini menahan", "udara hangat agar tubuh tampak besar."],
    highlight: "udara hangat",
  },
  {
    start: 1342,
    end: 1424,
    lines: ["Pada manusia, efek penghangatnya", "sangat kecil."],
    highlight: "sangat kecil",
  },
  {
    start: 1428,
    end: 1598,
    lines: ["Refleks kecil ini tetap aktif otomatis", "di kulitmu tanpa pernah kamu sadari."],
    highlight: "otomatis",
  },
];

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function smootherStep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / Math.max(0.0001, edge1 - edge0), 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function isBlinking(frame: number, offset = 0): boolean {
  const cycle = (frame + offset) % 54;
  return cycle >= 49 && cycle <= 52;
}
