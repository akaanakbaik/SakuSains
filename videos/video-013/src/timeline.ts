import gsap from "gsap";

export const FPS = 45;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_SEC = 60;
export const DURATION_FRAMES = FPS * DURATION_SEC;

export const PALETTE = {
  bgDeep: "#181D24",
  bgDarkest: "#10141A",
  bgMicro: "#121822",
  walnutDark: "#3B2C22",
  walnutWarm: "#564032",
  steelLight: "#B6BEC8",
  steelMid: "#89939F",
  steelDark: "#4B535E",
  copper: "#C77D52",
  aluminum: "#C9CFD6",
  magnetBody: "#242A33",
  magnetNorth: "#B84C42",
  magnetSouth: "#3D6C94",
  fieldCyan: "#68B4C4",
  fieldAmber: "#E09F5A",
  white: "#F4F4F2",
  textMuted: "#C2CBD4",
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

export const SCENES = {
  s1Start: 0,
  s1End: 290,
  s2Start: 290,
  s2End: 462,
  s3Start: 462,
  s3End: 760,
  s4Start: 760,
  s4End: 1192,
  s5Start: 1192,
  s5End: 1514,
  s6Start: 1514,
  s6End: 1910,
  s7Start: 1910,
  s7End: 2268,
  s8Start: 2268,
  s8End: DURATION_FRAMES,
} as const;

export const SNAP_CONTACT_FRAME = 1872;
export const TAGLINE_START_FRAME = 2491;

export const easeOutCubic = gsap.parseEase("power2.out");
export const easeInOutCubic = gsap.parseEase("power2.inOut");
export const easeOutQuart = gsap.parseEase("power3.out");
export const easeInQuad = gsap.parseEase("power1.in");
export const easeOutBack = gsap.parseEase("back.out(1.4)");

export const clamp = (v: number, min = 0, max = 1): number =>
  Math.min(max, Math.max(min, v));

export const evalEase = (fn: (t: number) => number, t: number): number =>
  fn(clamp(t, 0, 1));

export const lerp = (a: number, b: number, t: number): number =>
  a + (b - a) * t;

export const smootherStep = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

export const posMod = (n: number, m: number): number => ((n % m) + m) % m;

export const isBlinking = (frame: number, offset = 0): boolean => {
  const cycle = 96;
  const local = posMod(frame + offset, cycle);
  return local >= 86 && local < 92;
};

export interface SubtitleCue {
  start: number;
  end: number;
  line1: string;
  line2?: string;
  highlight?: string;
}

export const SUBTITLES: SubtitleCue[] = [
  { start: 26, end: 98, line1: "Lihat paku besi ini.", highlight: "paku besi" },
  { start: 102, end: 170, line1: "Magnetnya belum menyentuh,", line2: "tapi pakunya sudah" },
  { start: 170, end: 268, line1: "bergeser mendekat...", highlight: "bergeser" },
  { start: 294, end: 334, line1: "Kok bisa?", highlight: "Kok bisa?" },
  { start: 336, end: 454, line1: "Dari mana datangnya tarikan", line2: "tanpa sentuhan ini?", highlight: "tanpa sentuhan" },
  { start: 462, end: 560, line1: "Rahasianya ada", line2: "di sekitar magnet.", highlight: "sekitar magnet" },
  { start: 562, end: 644, line1: "Meski tampak kosong,", line2: "ruang itu dipenuhi" },
  { start: 644, end: 744, line1: "medan magnet", line2: "yang tak terlihat.", highlight: "medan magnet" },
  { start: 764, end: 904, line1: "Di dalam besi, atom-atomnya", line2: "punya sifat magnetik" },
  { start: 904, end: 1040, line1: "yang berkelompok membentuk", line2: "domain magnetik.", highlight: "domain magnetik" },
  { start: 1044, end: 1184, line1: "Awalnya, arahnya acak", line2: "sehingga saling meniadakan.", highlight: "saling meniadakan" },
  { start: 1196, end: 1336, line1: "Saat magnet mendekat,", line2: "medannya mengubah susunan itu." },
  { start: 1340, end: 1424, line1: "Domain yang searah membesar,", highlight: "membesar" },
  { start: 1426, end: 1506, line1: "sementara yang lain", line2: "bergeser sejajar.", highlight: "bergeser sejajar" },
  { start: 1516, end: 1626, line1: "Hasilnya, besi ikut", line2: "termagnetisasi!", highlight: "termagnetisasi" },
  { start: 1630, end: 1744, line1: "Sisi terdekatnya membentuk", line2: "kutub berlawanan,", highlight: "kutub berlawanan" },
  { start: 1746, end: 1866, line1: "lalu gaya tarik menggerakkan", line2: "paku hingga menempel.", highlight: "gaya tarik" },
  { start: 1910, end: 2046, line1: "Menariknya, tidak semua logam", line2: "tertarik sekuat besi.", highlight: "sekuat besi" },
  { start: 2048, end: 2158, line1: "Tembaga dan aluminium", line2: "tidak punya domain itu,", highlight: "Tembaga dan aluminium" },
  { start: 2160, end: 2254, line1: "jadi reaksinya sangat lemah.", highlight: "sangat lemah" },
  { start: 2268, end: 2374, line1: "Jadi, meski tanpa sentuhan,", line2: "medan magnet bekerja" },
  { start: 2376, end: 2478, line1: "diam-diam di dalam besi.", highlight: "diam-diam" },
  { start: 2491, end: 2630, line1: "SakuSains.", line2: "Kenali Dunia, Pahami Sains!", highlight: "SakuSains" },
];
