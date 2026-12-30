import gsap from "gsap";

export const VIDEO_FPS = 45;
export const VIDEO_DURATION_SEC = 105;
export const TOTAL_FRAMES = VIDEO_FPS * VIDEO_DURATION_SEC; // 4725
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

// Locked to 11-chunk silence-midpoint placement of ElevenLabs V4 MP3 (narration-segments.json).
export const SCENES = {
  s1Start: 0,
  s1End: 609,
  s2Start: 610,
  s2End: 1004,
  s3Start: 1005,
  s3End: 1264,
  s4Start: 1265,
  s4End: 1739,
  s5Start: 1740,
  s5End: 2799,
  s5Mid: 2105,
  s6Start: 2800,
  s6End: 3024,
  s7Start: 3025,
  s7End: 3439,
  s7RealStart: 3260,
  s8Start: 3440,
  s8PopFrame: 4068,
  s8End: 4129,
  s9Start: 4130,
  s9End: 4479,
  s10Start: 4480,
  s10End: 4724,
} as const;

export const THREE_MOUNT_START = 610;
export const THREE_MOUNT_END = 4479;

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

const BLINK_FRAMES = [76, 215, 345, 480, 660, 815, 1080, 1340, 1510, 1660, 1840, 2020, 2210, 2410, 2600, 2860, 3110, 3310, 3530, 3760, 3960, 4190, 4390, 4560];

export const isBlinking = (frame: number): boolean => {
  for (let i = 0; i < BLINK_FRAMES.length; i++) {
    const d = frame - BLINK_FRAMES[i];
    if (d >= 0 && d < 6) return true;
  }
  return false;
};

// Exact 36 voice-active frame intervals derived from silencedetect (-36dB, d=0.14s) on ElevenLabs V4 MP3.
export const SPEECH_SPANS: readonly [number, number][] = [
  [16, 71], [82, 211], [220, 302], [308, 437], [446, 507], [516, 589],
  [625, 737], [746, 833], [845, 996], [1011, 1089], [1099, 1248], [1278, 1385],
  [1394, 1507], [1513, 1572], [1579, 1732], [1749, 1924], [1933, 2093], [2114, 2285],
  [2293, 2370], [2379, 2451], [2459, 2561], [2568, 2656], [2665, 2792], [2808, 2985],
  [3037, 3344], [3352, 3429], [3447, 3618], [3626, 3792], [3801, 3857], [3866, 4049],
  [4057, 4086], [4143, 4271], [4279, 4473], [4506, 4541], [4548, 4589], [4597, 4639],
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
  { start: 16, end: 211, line1: "Halo, Sobat Sains!", line2: "Sudah beberapa minggu tidak bertemu, ya." },
  { start: 220, end: 437, line1: "Mimin SakuSains mau minta maaf,", line2: "sejak awal Desember absen unggah video." },
  { start: 446, end: 589, line1: "Ada beberapa kesibukan,", line2: "ditambah liburan akhir tahun." },
  { start: 625, end: 737, line1: "Terima kasih yang tetap mampir", line2: "dan mendukung SakuSains." },
  { start: 746, end: 833, line1: "Semoga liburan kalian menyenangkan!" },
  { start: 845, end: 996, line1: "Nah, sekarang kita kembali dengan", line2: "satu pertanyaan menarik." },
  { start: 1011, end: 1089, line1: "Pernah memperhatikan gelembung sabun?", highlight: "gelembung sabun" },
  { start: 1099, end: 1248, line1: "Kenapa benda yang bening ini", line2: "bisa punya banyak warna?", highlight: "banyak warna" },
  { start: 1278, end: 1385, line1: "Gelembung sabun tidak mengandung", line2: "pigmen pelangi.", highlight: "pigmen pelangi" },
  { start: 1394, end: 1572, line1: "Dindingnya hanyalah lapisan air tipis,", line2: "hanya ratusan nanometer.", highlight: "ratusan nanometer" },
  { start: 1579, end: 1732, line1: "Diapit dua lapis molekul surfaktan", line2: "agar tetap stabil.", highlight: "surfaktan" },
  { start: 1749, end: 1924, line1: "Saat cahaya mengenai gelembung,", line2: "sebagian memantul dari luar." },
  { start: 1933, end: 2093, line1: "Sebagian masuk lalu memantul", line2: "dari permukaan dalam." },
  { start: 2114, end: 2370, line1: "Pantulan luar geser fase λ/2,", line2: "pantulan dalam tidak bergeser.", highlight: "geser fase" },
  { start: 2379, end: 2656, line1: "Sebagian gelombang saling menguat,", line2: "sebagian lain saling melemahkan." },
  { start: 2665, end: 2792, line1: "Inilah interferensi cahaya", line2: "pada lapisan tipis.", highlight: "interferensi" },
  { start: 2808, end: 2985, line1: "Warna bergantung pada ketebalan film", line2: "dan sudut pandangmu.", highlight: "ketebalan film" },
  { start: 3037, end: 3344, line1: "Gravitasi, aliran udara, dan tegangan", line2: "permukaan mengubah ketebalannya." },
  { start: 3352, end: 3429, line1: "Pola warnanya pun ikut bergerak." },
  { start: 3447, end: 3618, line1: "Saat bagian atas menipis", line2: "di bawah sekitar 30 nanometer...", highlight: "30 nanometer" },
  { start: 3626, end: 3857, line1: "Cahaya meniadakan hingga gelap,", line2: "disebut black film.", highlight: "black film" },
  { start: 3866, end: 4086, line1: "Penguapan dan gangguan kecil membuat", line2: "lapisan tak stabil... dan pecah!", highlight: "pecah!" },
  { start: 4143, end: 4271, line1: "Jadi, warna gelembung bukan cat", line2: "atau pigmen..." },
  { start: 4279, end: 4473, line1: "melainkan tarian gelombang cahaya", line2: "di atas lapisan air super tipis.", highlight: "gelombang cahaya" },
  { start: 4506, end: 4652, line1: "SakuSains, pelajari dunia, pahami sains!", highlight: "SakuSains" },
];

export const getThicknessSweepNm = (frame: number): number => {
  const p = rangeProgress(frame, SCENES.s6Start + 18, SCENES.s6End - 22);
  return 125 + evalEase(easeInOutCubic, p) * 635;
};

export const getSweepAngleDeg = (frame: number): number => {
  const p = rangeProgress(frame, SCENES.s6Start + 12, SCENES.s6End - 18);
  return 10 + Math.sin(p * Math.PI * 1.35) * 28 + p * 18;
};
