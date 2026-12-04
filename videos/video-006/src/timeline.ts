export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1560;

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
  S1_hook: { start: 0, end: 180 },
  S2_chills: { start: 180, end: 390 },
  S3_saku: { start: 390, end: 585 },
  S4_enter: { start: 585, end: 930 },
  S5_mech: { start: 930, end: 1215 },
  S6_evol: { start: 1215, end: 1470 },
  S7_close: { start: 1470, end: 1560 },
} as const;

export interface SubtitleCue {
  start: number;
  end: number;
  lines: string[];
  highlight?: string;
}

export const SUBTITLES: SubtitleCue[] = [
  {
    start: 6,
    end: 100,
    lines: ["Pernah nggak, saat udara dingin", "menyentuh kulitmu,"],
    highlight: "udara dingin",
  },
  {
    start: 101,
    end: 180,
    lines: ["tiba-tiba muncul", "bintil-bintil kecil?"],
    highlight: "bintil-bintil kecil",
  },
  {
    start: 184,
    end: 300,
    lines: ["Saat mendengar musik menyentuh,", "kamu juga merasa merinding."],
    highlight: "merinding",
  },
  {
    start: 302,
    end: 388,
    lines: ["Tapi, apakah keduanya", "selalu sama?"],
    highlight: "selalu sama",
  },
  {
    start: 394,
    end: 492,
    lines: ["Ternyata tidak selalu. Merinding emosi", "belum tentu membuat kulit berbintil."],
    highlight: "belum tentu",
  },
  {
    start: 496,
    end: 585,
    lines: ["Saat kulit benar-benar merinding,", "ada mekanisme di bawahnya."],
    highlight: "mekanisme",
  },
  {
    start: 594,
    end: 745,
    lines: ["Di dalam kulit, setiap folikel rambut", "terhubung dengan otot polos kecil"],
    highlight: "otot polos kecil",
  },
  {
    start: 748,
    end: 925,
    lines: ["bernama arrector pili."],
    highlight: "arrector pili",
  },
  {
    start: 932,
    end: 1068,
    lines: ["Saat sistem saraf simpatik aktif,", "otot arrector pili berkontraksi."],
    highlight: "saraf simpatik",
  },
  {
    start: 1072,
    end: 1212,
    lines: ["Tarikannya mengangkat rambut", "dan membentuk tonjolan kulit."],
    highlight: "mengangkat rambut",
  },
  {
    start: 1220,
    end: 1365,
    lines: ["Pada mamalia berbulu, ini menahan", "udara hangat agar tubuh tampak besar."],
    highlight: "udara hangat",
  },
  {
    start: 1368,
    end: 1466,
    lines: ["Pada manusia, efek penghangatnya", "sangat kecil."],
    highlight: "sangat kecil",
  },
  {
    start: 1472,
    end: 1554,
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
