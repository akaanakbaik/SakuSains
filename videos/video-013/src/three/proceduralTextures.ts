import * as THREE from "three";

const createSeededRandom = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
};

const makeCanvas = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};

const makeBrushedMetal = (baseRgb: [number, number, number], seed: number, streakStrength: number) => {
  const rng = createSeededRandom(seed);
  const c = makeCanvas(512, 256);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = `rgb(${baseRgb[0]},${baseRgb[1]},${baseRgb[2]})`;
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 650; i++) {
    const y = Math.floor(rng() * 256);
    const x = Math.floor(rng() * 512);
    const len = 30 + rng() * 140;
    const delta = (rng() - 0.5) * streakStrength;
    const r = Math.max(0, Math.min(255, Math.round(baseRgb[0] + delta)));
    const g = Math.max(0, Math.min(255, Math.round(baseRgb[1] + delta)));
    const b = Math.max(0, Math.min(255, Math.round(baseRgb[2] + delta)));
    ctx.strokeStyle = `rgba(${r},${g},${b},${0.22 + rng() * 0.45})`;
    ctx.lineWidth = 1 + rng() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

const makeRoughnessMap = (baseVal: number, spread: number, seed: number) => {
  const rng = createSeededRandom(seed);
  const c = makeCanvas(512, 256);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = `rgb(${baseVal},${baseVal},${baseVal})`;
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 500; i++) {
    const y = Math.floor(rng() * 256);
    const x = Math.floor(rng() * 512);
    const len = 24 + rng() * 130;
    const v = Math.max(0, Math.min(255, Math.round(baseVal + (rng() - 0.5) * spread)));
    ctx.strokeStyle = `rgba(${v},${v},${v},0.35)`;
    ctx.lineWidth = 1 + rng() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
};

const makeSlateWoodDesk = () => {
  const rng = createSeededRandom(4213);
  const c = makeCanvas(1024, 1024);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#332720";
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 900; i++) {
    const y = rng() * 1024;
    const amp = 4 + rng() * 10;
    const shade = rng() > 0.5 ? 1 : -1;
    const r = Math.max(20, Math.min(95, Math.round(52 + shade * (4 + rng() * 16))));
    const g = Math.max(16, Math.min(76, Math.round(40 + shade * (3 + rng() * 13))));
    const b = Math.max(12, Math.min(64, Math.round(33 + shade * (2 + rng() * 10))));
    ctx.strokeStyle = `rgba(${r},${g},${b},${0.16 + rng() * 0.25})`;
    ctx.lineWidth = 1 + rng() * 3.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 128) {
      ctx.lineTo(x, y + Math.sin(x * 0.008 + i * 0.2) * amp);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

const makeDomainGrainBump = () => {
  const rng = createSeededRandom(9013);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) {
    const x = rng() * 256;
    const y = rng() * 256;
    const v = Math.floor(96 + rng() * 64);
    ctx.fillStyle = `rgba(${v},${v},${v},0.28)`;
    ctx.fillRect(x, y, 2 + rng() * 6, 1 + rng() * 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
};

export interface SceneTextures {
  ironMap: THREE.CanvasTexture;
  ironRoughness: THREE.CanvasTexture;
  copperMap: THREE.CanvasTexture;
  aluminumMap: THREE.CanvasTexture;
  deskMap: THREE.CanvasTexture;
  deskRoughness: THREE.CanvasTexture;
  grainBump: THREE.CanvasTexture;
  dispose: () => void;
}

export const createSceneTextures = (): SceneTextures => {
  const ironMap = makeBrushedMetal([158, 166, 178], 1301, 46);
  const ironRoughness = makeRoughnessMap(115, 70, 1302);
  const copperMap = makeBrushedMetal([198, 126, 84], 1303, 38);
  const aluminumMap = makeBrushedMetal([206, 212, 220], 1304, 30);
  const deskMap = makeSlateWoodDesk();
  const deskRoughness = makeRoughnessMap(190, 50, 1305);
  const grainBump = makeDomainGrainBump();
  return {
    ironMap,
    ironRoughness,
    copperMap,
    aluminumMap,
    deskMap,
    deskRoughness,
    grainBump,
    dispose: () => {
      ironMap.dispose();
      ironRoughness.dispose();
      copperMap.dispose();
      aluminumMap.dispose();
      deskMap.dispose();
      deskRoughness.dispose();
      grainBump.dispose();
    },
  };
};
