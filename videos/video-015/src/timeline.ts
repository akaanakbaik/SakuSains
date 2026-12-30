import gsap from "gsap";

export const VIDEO_FPS = 45;
export const VIDEO_DURATION_SEC = 105;
export const TOTAL_FRAMES = VIDEO_FPS * VIDEO_DURATION_SEC; // 4725
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const SCENES = {
  s1Start: 0,
  s1End: 539,
  s2Start: 540,
  s2End: 809,
  s3Start: 810,
  s3End: 1124,
  s4Start: 1125,
  s4End: 1619,
  s5Start: 1620,
  s5End: 2339,
  s5Mid: 1980,
  s6Start: 2340,
  s6End: 3059,
  s7Start: 3060,
  s7End: 3554,
  s7RealStart: 3360,
  s8Start: 3555,
  s8PopFrame: 3840,
  s8End: 4004,
  s9Start: 4005,
  s9End: 4319,
  s10Start: 4320,
  s10End: 4724,
} as const;

export const THREE_MOUNT_START = 540;
export const THREE_MOUNT_END = 4319;

export const PALETTE = {
  studioBase: "#EAE6DE",
  studioCool: "#D5E0EA",
  labDark: "#0F141B",
  labSurface: "#171F2A",
  inkDark: "#1E242D",
  inkMuted: "#556170",
  offWhite: "#F4F4F2",
  slateMuted: "#B8C4D4",
  amber: "#E8A838",
  waterBlue: "#4E9AD6",
  waterDeep: "#1B4C73",
  surfactantHead: "#E8A838",
  surfactantTail: "#D8E2EC",
  sakuSkin: "#D9A77F",
  sakuSkinShadow: "#B98260",
  sakuSkinHighlight: "#EBC29E",
  sakuHair: "#25272B",
  sakuHairHighlight: "#41434A",
  sakuBrow: "#302923",
  sakuIris: "#493125",
  sakuPupil: "#171717",
  sakuGlasses: "#252525",
  sakuCoat: "#F4F4F2",
  sakuCoatShade: "#E6E6E1",
  sakuShirt: "#263B59",
  sakuPants: "#41434A",
  sakuShoes: "#F5F5F5",
  sakuShoeSole: "#D0D4DA",
  sakuMouth: "#A85F55",
  sakuOutline: "#303238",
} as const;

export const clamp = (v: number, min = 0, max = 1): number =>
  Math.max(min, Math.min(max, v));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const smootherStep = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

export const easeOutCubic = gsap.parseEase("power3.out");
export const easeInOutCubic = gsap.parseEase("power2.inOut");
export const easeOutBack = gsap.parseEase("back.out(1.25)");

export const evalEase = (fn: (v: number) => number, t: number): number =>
  fn(clamp(t, 0, 1));

export const rangeProgress = (frame: number, start: number, end: number): number =>
  clamp((frame - start) / Math.max(1, end - start), 0, 1);

const BLINK_FRAMES = [76, 198, 332, 464, 588, 725, 920, 1215, 1380, 1510, 1730, 1910, 2110, 2270, 2490, 2680, 2890, 3150, 3320, 3660, 3790, 3960, 4125, 4270, 4440, 4595];

export const isBlinking = (frame: number): boolean => {
  for (let i = 0; i < BLINK_FRAMES.length; i++) {
    const d = frame - BLINK_FRAMES[i];
    if (d >= 0 && d < 6) return true;
  }
  return false;
};

export const SPEECH_SPANS: readonly [number, number][] = [
  [36, 252],
  [274, 535],
  [567, 775],
  [823, 1102],
  [1143, 1575],
  [1638, 1944],
  [1975, 2317],
  [2362, 3015],
  [3078, 3510],
  [3577, 3895],
  [4023, 4288],
  [4347, 4565],
];

export const isSpeaking = (frame: number): boolean =>
  SPEECH_SPANS.some(([s, e]) => frame >= s && frame <= e);

export interface SubtitleCue {
  start: number;
  end: number;
  line1: string;
  line2?: string;
  highlight?: string;
}

export const SUBTITLES: readonly SubtitleCue[] = [
  { start: 30, end: 148, line1: "Halo, Sobat Sains!", line2: "Sudah beberapa minggu tidak bertemu, ya." },
  { start: 152, end: 270, line1: "Mimin SakuSains mau minta maaf,", line2: "sejak awal Desember absen unggah video." },
  { start: 274, end: 398, line1: "Ada beberapa kesibukan,", line2: "ditambah liburan akhir tahun." },
  { start: 404, end: 530, line1: "Terima kasih yang tetap mampir", line2: "dan mendukung SakuSains." },
  { start: 545, end: 710, line1: "Semoga liburan kalian seru!", line2: "Yuk balik dengan pertanyaan menarik." },
  { start: 818, end: 965, line1: "Pernah memperhatikan gelembung sabun?", highlight: "gelembung sabun" },
  { start: 970, end: 1118, line1: "Kenapa benda bening ini", line2: "bisa punya banyak warna?", highlight: "banyak warna" },
  { start: 1138, end: 1320, line1: "Gelembung sabun tidak punya", line2: "pigmen pelangi sama sekali.", highlight: "pigmen pelangi" },
  { start: 1326, end: 1595, line1: "Lapisan air ratusan nanometer", line2: "diapit dua lapis molekul surfaktan.", highlight: "surfaktan" },
  { start: 1632, end: 1805, line1: "Saat cahaya mengenai gelembung,", line2: "sebagian memantul dari luar." },
  { start: 1810, end: 1965, line1: "Sebagian masuk lalu memantul", line2: "dari permukaan dalam film." },
  { start: 1978, end: 2145, line1: "Pantulan luar geser fase λ/2,", line2: "pantulan dalam tidak bergeser.", highlight: "geser fase" },
  { start: 2150, end: 2328, line1: "Sebagian warna menguat, lainnya melemah:", line2: "interferensi lapisan tipis.", highlight: "interferensi" },
  { start: 2358, end: 2610, line1: "Warna bergantung pada", line2: "ketebalan film dan sudut pandang.", highlight: "ketebalan film" },
  { start: 2625, end: 2845, line1: "Beda puluhan nanometer saja", line2: "langsung mengubah warna pantul." },
  { start: 2855, end: 3035, line1: "Makin miring sudut pandang,", line2: "lintasan optik ikut berubah." },
  { start: 3075, end: 3325, line1: "Gravitasi menarik cairan ke bawah,", line2: "udara & tegangan permukaan menggesernya." },
  { start: 3330, end: 3530, line1: "Warna bergerak bukan pigmen,", line2: "tapi ketebalan film berubah." },
  { start: 3570, end: 3775, line1: "Bagian atas < 30 nm tampak gelap:", line2: "interferensi destruktif (black film).", highlight: "black film" },
  { start: 3782, end: 3960, line1: "Penguapan dan gangguan kecil", line2: "membuat lapisan tak stabil... pecah!" },
  { start: 4018, end: 4295, line1: "Warnanya bukan cat atau pigmen,", line2: "tapi gelombang cahaya di film tipis.", highlight: "gelombang cahaya" },
  { start: 4345, end: 4590, line1: "SakuSains, pelajari dunia, pahami sains!", highlight: "SakuSains" },
];

export const getThicknessSweepNm = (frame: number): number => {
  const p = rangeProgress(frame, SCENES.s6Start + 45, SCENES.s6End - 55);
  return 125 + evalEase(easeInOutCubic, p) * 635;
};

export const getSweepAngleDeg = (frame: number): number => {
  const p = rangeProgress(frame, SCENES.s6Start + 30, SCENES.s6End - 40);
  return 10 + Math.sin(p * Math.PI * 1.35) * 28 + p * 18;
};
