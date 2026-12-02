export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1620;

export const FONT_FAMILY =
  "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif";

export const SHOTS = {
  bedroomHook: { start: 0, end: 174 },
  sleepCycleBrain: { start: 174, end: 466 },
  remAtonia: { start: 466, end: 786 },
  neuralNetwork: { start: 786, end: 1036 },
  dreamscape: { start: 1036, end: 1255 },
  scienceSummary: { start: 1255, end: 1468 },
  closing: { start: 1468, end: 1620 },
} as const;

export const PALETTE = {
  nightDeep: "#091124",
  nightMid: "#111F3D",
  nightSlate: "#1C3159",
  moonlight: "#D7E6FA",
  moonBeam: "#8AB4F8",

  woodDark: "#5A3D2B",
  woodWarm: "#7D563C",
  mattressCream: "#DFD9CE",
  pillowSoft: "#ECE8DF",
  blanketNavy: "#253A63",
  blanketFold: "#1B2B4B",
  pajamaTeal: "#355C7D",
  sleeperSkin: "#D8A47F",
  sleeperHair: "#23252A",

  cortexBase: "#D48880",
  cortexSulcus: "#7E3F45",
  cortexRidge: "#E7A9A0",
  cerebellumBase: "#C27874",
  brainstemBase: "#DFBFB5",

  activeGold: "#F6C453",
  activeCoral: "#F2845C",
  activeGlow: "#FFE28A",
  calmTeal: "#4ECDC4",
  logicDim: "#3B5B78",

  dreamSkyTop: "#0F1B3D",
  dreamSkyHorizon: "#2B3A67",
  dreamCloud: "#D8E2F3",
  dreamCloudShade: "#7C8FB8",
  dreamPaper: "#F7F3EA",
  dreamGold: "#FAD06C",

  studioWallTop: "#101D38",
  studioWallBottom: "#182B4F",
  studioFloor: "#24375B",
  studioFloorTrim: "#324A75",

  hudBg: "rgba(9, 17, 36, 0.84)",
  hudBorder: "rgba(215, 230, 250, 0.24)",
  subtitleBg: "rgba(8, 14, 28, 0.82)",
  subtitleHighlight: "#FDE047",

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
  sakuShoeSole: "#D4D7DD",
  sakuOutline: "#303238",
} as const;

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

export const SUBTITLES: SubtitleCue[] = [
  {
    start: 2,
    end: 56,
    text: "Saat tubuhmu terlelap malam ini...",
    highlight: "terlelap",
  },
  {
    start: 56,
    end: 172,
    text: "otakmu justru sibuk menyalakan dunia lain di dalam kepalamu.",
    highlight: "sibuk menyalakan",
  },
  {
    start: 174,
    end: 295,
    text: "Saat tidur, otak berputar melewati fase non-REM dan REM.",
    highlight: "non-REM dan REM",
  },
  {
    start: 297,
    end: 377,
    text: "Mimpi sebenarnya bisa muncul di kedua fase ini,",
    highlight: "kedua fase ini",
  },
  {
    start: 379,
    end: 465,
    text: "ketika jaringan sensorik di belakang otak tetap menyala.",
    highlight: "jaringan sensorik",
  },
  {
    start: 468,
    end: 575,
    text: "Namun, mimpi paling hidup lahir di fase REM!",
    highlight: "paling hidup",
  },
  {
    start: 576,
    end: 648,
    text: "Mata bergerak cepat di balik kelopak,",
    highlight: "bergerak cepat",
  },
  {
    start: 648,
    end: 785,
    text: "sementara batang otak mengunci otot agar tak lari di kasur.",
    highlight: "mengunci otot",
  },
  {
    start: 788,
    end: 928,
    text: "Uniknya, pusat penglihatan, emosi, dan ingatan menyala kuat...",
    highlight: "menyala kuat",
  },
  {
    start: 928,
    end: 1035,
    text: "sedangkan bagian depan otak pengatur logika justru melambat.",
    highlight: "pengatur logika",
  },
  {
    start: 1038,
    end: 1174,
    text: "Itulah sebabnya potongan pengalaman harian jadi mimpi nyata,",
    highlight: "mimpi nyata",
  },
  {
    start: 1174,
    end: 1254,
    text: "walau ceritanya melompat aneh.",
    highlight: "melompat aneh",
  },
  {
    start: 1257,
    end: 1371,
    text: "Ilmuwan menduga proses ini membantu mengolah memori dan emosi,",
    highlight: "memori dan emosi",
  },
  {
    start: 1371,
    end: 1466,
    text: "meski fungsi pastinya masih terus diteliti.",
    highlight: "masih terus diteliti",
  },
  {
    start: 1468,
    end: 1524,
    text: "Keren banget ya otak kita?",
    highlight: "otak kita?",
  },
  {
    start: 1524,
    end: 1618,
    text: "SakuSains. Kenali Dunia, Pahami Sains!",
    highlight: "SakuSains.",
  },
];

export function clamp01(v: number): number {
  if (v <= 0) return 0;
  if (v >= 1) return 1;
  return v;
}

export function smootherStep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInCubic(t: number): number {
  const c = clamp01(t);
  return c * c * c;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function seededUnit(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

export function gyralFoldField(x: number, y: number, z: number): number {
  const f1 =
    Math.sin(x * 7.4 + Math.cos(y * 6.2) * 1.35) *
    Math.cos(z * 7.1 + Math.sin(x * 5.8) * 1.25);
  const f2 =
    Math.sin(y * 12.6 - z * 9.8 + Math.cos(x * 8.4) * 0.9) * 0.52;
  const f3 = Math.cos(x * 16.5 + y * 14.2 + z * 15.1) * 0.24;
  const raw = f1 + f2 + f3;
  return 1.0 - Math.min(1.0, Math.abs(raw) * 0.82);
}

export function isBlinking(frame: number, offset = 0): boolean {
  const cycle = (frame + offset) % 54;
  return cycle >= 49 && cycle <= 52;
}
