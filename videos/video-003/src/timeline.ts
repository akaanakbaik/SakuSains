export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 1860;

export const FONT_FAMILY =
  "'Plus Jakarta Sans', 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif";

export const SHOTS = {
  coldOpen: { start: 0, end: 215 },
  curiosity: { start: 215, end: 317 },
  bodyDive: { start: 317, end: 515 },
  diaphragm: { start: 515, end: 828 },
  nervousReflex: { start: 828, end: 1148 },
  glottisHic: { start: 1148, end: 1428 },
  fullSystem: { start: 1428, end: 1640 },
  closing: { start: 1640, end: 1860 },
} as const;

export const HICCUP_BEATS = {
  openFirst: 70,
  openSecond: 185,
  diaphragmSpasmOne: 715,
  diaphragmSpasmTwo: 775,
  reflexTriggerSpasm: 1105,
  glottisSnapOne: 1265,
  glottisSnapTwo: 1395,
  systemCycleSpasm: 1525,
  systemCycleGlottis: 1540,
} as const;

export const PALETTE = {
  roomWall: "#F4EFE6",
  roomWallShade: "#E7DFD1",
  tableWood: "#C89F74",
  tableWoodDark: "#A67C52",
  windowSky: "#DCEBF7",
  waterFill: "#6CB4EE",
  waterHighlight: "#BFE4FF",
  glassStroke: "#8DA4B8",

  anatomyBgTop: "#0F1A2B",
  anatomyBgBottom: "#172942",
  lungTissue: "#D48A8A",
  lungDeep: "#B56A6E",
  diaphragmMuscle: "#C65A52",
  diaphragmActive: "#E26A5A",
  centralTendon: "#E8DDD0",
  ribBone: "#E5DEC9",
  intercostalMuscle: "#B9524C",
  intercostalActive: "#EA735E",
  tracheaCartilage: "#D7C9BE",
  stomachTissue: "#C97D63",
  nerveBase: "#D9A84E",
  nervePulse: "#FFE27A",
  brainstemBase: "#C9A99B",
  vocalFold: "#E9C7BE",
  larynxMucosa: "#B95E65",
  airFlow: "#5AC8FA",
  acousticWave: "#FDE047",

  sakuHair: "#25272B",
  sakuHairHighlight: "#41434A",
  sakuBrow: "#302923",
  sakuSkin: "#D9A77F",
  sakuSkinShadow: "#B98260",
  sakuSkinHighlight: "#EBC29E",
  sakuIris: "#493125",
  sakuPupil: "#171717",
  sakuGlasses: "#252525",
  sakuMouth: "#A85F55",
  sakuCoat: "#F4F4F2",
  sakuShirt: "#263B59",
  sakuPants: "#41434A",
  sakuShoes: "#F5F5F5",
  sakuOutline: "#303238",

  rakaHair: "#3A2D26",
  rakaHairHighlight: "#57443A",
  rakaSkin: "#D6A17A",
  rakaSkinShadow: "#B67D59",
  rakaShirt: "#3B6E6C",
  rakaShirtShade: "#2E5654",
  rakaPants: "#3D4654",

  textPrimary: "#F8FAFC",
  textMuted: "#CBD5E1",
  labelBg: "rgba(15, 26, 43, 0.84)",
  labelBorder: "rgba(226, 232, 240, 0.24)",
  subtitleBg: "rgba(12, 20, 36, 0.84)",
  subtitleHighlight: "#FDE047",
  brandAccent: "#38BDF8",
  brandCoral: "#F27059",
} as const;

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

export const SUBTITLES: SubtitleCue[] = [
  {
    start: 0,
    end: 87,
    text: "Lagi asyik minum, eh tiba-tiba... Hik!",
    highlight: "Hik!",
  },
  {
    start: 87,
    end: 215,
    text: "Baru mau lanjut minum... Hik!",
    highlight: "Hik!",
  },
  {
    start: 215,
    end: 317,
    text: "Lho, kok tubuh kita bisa cegukan sendiri tanpa pernah kita suruh, ya?",
    highlight: "cegukan sendiri",
  },
  {
    start: 317,
    end: 386,
    text: "Yuk, kita masuk langsung ke dalam dada!",
  },
  {
    start: 386,
    end: 515,
    text: "Di bawah paru-paru, ada otot kubah besar bernama diafragma.",
    highlight: "diafragma",
  },
  {
    start: 515,
    end: 665,
    text: "Saat bernapas biasa, diafragma dan otot antartulang rusuk turun perlahan.",
    highlight: "otot antartulang rusuk",
  },
  {
    start: 665,
    end: 828,
    text: "Tapi saat cegukan, keduanya berkontraksi mendadak dan menyedot udara cepat!",
    highlight: "berkontraksi mendadak",
  },
  {
    start: 828,
    end: 936,
    text: "Pemicunya bisa dari perut terlalu penuh atau minuman bersoda.",
    highlight: "minuman bersoda",
  },
  {
    start: 936,
    end: 1055,
    text: "Rangsangan itu mengirim sinyal lewat saraf vagus ke jaringan batang otak,",
    highlight: "saraf vagus",
  },
  {
    start: 1055,
    end: 1148,
    text: "lalu memicu refleks otomatis lewat saraf frenikus.",
    highlight: "saraf frenikus",
  },
  {
    start: 1148,
    end: 1308,
    text: "Sekejap setelah udara tersedot, glotis dan pita suara langsung menutup rapat!",
    highlight: "glotis dan pita suara",
  },
  {
    start: 1308,
    end: 1428,
    text: "Udara yang tertahan mendadak itulah yang menghasilkan bunyi khas... Hik!",
    highlight: "Hik!",
  },
  {
    start: 1428,
    end: 1640,
    text: "Jadi, cegukan adalah refleks terkoordinasi saraf, otot pernapasan, dan glotis.",
    highlight: "refleks terkoordinasi",
  },
  {
    start: 1640,
    end: 1758,
    text: "Tubuh melakukannya sendiri tanpa kita perintahkan! Keren banget, kan?",
    highlight: "tanpa kita perintahkan",
  },
  {
    start: 1758,
    end: 1856,
    text: "SakuSains. Kenali Dunia, Pahami Sains!",
    highlight: "SakuSains.",
  },
];

export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function smootherStep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function hiccupSpasmPulse(frame: number, beatFrame: number): number {
  const dt = frame - beatFrame;
  if (dt < -2 || dt > 24) return 0;
  if (dt < 0) {
    return (dt + 2) * 0.12;
  }
  if (dt <= 4) {
    return easeOutCubic(dt / 4);
  }
  const decay = Math.exp(-(dt - 4) * 0.2);
  const rebound = Math.cos((dt - 4) * 0.55) * 0.14 * decay;
  return Math.max(0, decay + rebound);
}

export function microRecoilKick(frame: number, beatFrame: number): number {
  const dt = frame - beatFrame;
  if (dt < 0 || dt > 10) return 0;
  const sign = dt % 2 === 0 ? 1 : -0.65;
  const envelope = Math.exp(-dt * 0.36);
  return sign * envelope;
}

export function isBlinking(frame: number, offset = 0): boolean {
  const cycle = (frame + offset) % 96;
  return cycle >= 88 && cycle <= 92;
}

export function computeDiaphragmContraction(frame: number): number {
  const normalWave = (Math.sin(frame * 0.085) + 1) * 0.22;
  const spasmOne = hiccupSpasmPulse(frame, HICCUP_BEATS.diaphragmSpasmOne);
  const spasmTwo = hiccupSpasmPulse(frame, HICCUP_BEATS.diaphragmSpasmTwo);
  const spasmReflex = hiccupSpasmPulse(frame, HICCUP_BEATS.reflexTriggerSpasm);
  const spasmSystem = hiccupSpasmPulse(frame, HICCUP_BEATS.systemCycleSpasm);

  const combinedSpasm = Math.max(spasmOne, spasmTwo, spasmReflex, spasmSystem);
  if (frame >= 665 && frame < 828) {
    return clamp01(0.14 + combinedSpasm * 0.86);
  }
  return clamp01(normalWave + combinedSpasm * 0.78);
}

export function computeGlottisClosure(frame: number): number {
  const snapAt = (beat: number): number => {
    const dt = frame - beat;
    if (dt < -6 || dt > 30) return 0;
    if (dt < 0) return 0;
    if (dt <= 3) return easeOutCubic(dt / 3);
    if (dt <= 14) return 1;
    return 1 - smootherStep(14, 30, dt);
  };

  return Math.max(
    snapAt(HICCUP_BEATS.glottisSnapOne),
    snapAt(HICCUP_BEATS.glottisSnapTwo),
    snapAt(HICCUP_BEATS.systemCycleGlottis)
  );
}
