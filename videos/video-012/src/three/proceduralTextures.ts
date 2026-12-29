import * as THREE from "three";

const createSeeded = (seed: number): (() => number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const makeCanvas = (size: number): [HTMLCanvasElement, CanvasRenderingContext2D] => {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }
  return [canvas, ctx];
};

export interface KernelTextureSet {
  pericarpMap: THREE.CanvasTexture;
  pericarpBump: THREE.CanvasTexture;
  starchMap: THREE.CanvasTexture;
  starchBump: THREE.CanvasTexture;
  foamMap: THREE.CanvasTexture;
  foamBump: THREE.CanvasTexture;
  castIronMap: THREE.CanvasTexture;
  castIronBump: THREE.CanvasTexture;
  dispose: () => void;
}

export const createKernelTextures = (): KernelTextureSet => {
  const rng = createSeeded(12042026);

  const [periCanvas, pCtx] = makeCanvas(512);
  const periGrad = pCtx.createLinearGradient(0, 0, 0, 512);
  periGrad.addColorStop(0, "#E2A23B");
  periGrad.addColorStop(0.55, "#CF7F22");
  periGrad.addColorStop(1, "#A95B19");
  pCtx.fillStyle = periGrad;
  pCtx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 420; i++) {
    const x = rng() * 512;
    const width = 0.8 + rng() * 2.4;
    const alpha = 0.04 + rng() * 0.09;
    pCtx.fillStyle = rng() > 0.5 ? `rgba(255,222,150,${alpha})` : `rgba(110,55,12,${alpha})`;
    pCtx.fillRect(x, 0, width, 512);
  }
  for (let i = 0; i < 900; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 0.8 + rng() * 2.2;
    pCtx.fillStyle = `rgba(90,46,10,${0.03 + rng() * 0.07})`;
    pCtx.beginPath();
    pCtx.arc(x, y, r, 0, Math.PI * 2);
    pCtx.fill();
  }

  const [periBumpCanvas, pbCtx] = makeCanvas(512);
  pbCtx.fillStyle = "#808080";
  pbCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 650; i++) {
    const x = rng() * 512;
    const shade = Math.floor(96 + rng() * 68);
    pbCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    pbCtx.fillRect(x, 0, 1.2 + rng() * 2.0, 512);
  }

  const [starchCanvas, sCtx] = makeCanvas(512);
  sCtx.fillStyle = "#F3E9CE";
  sCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 1.2 + rng() * 4.5;
    const warm = rng() > 0.4;
    sCtx.fillStyle = warm ? `rgba(255,250,235,${0.25 + rng() * 0.35})` : `rgba(218,196,154,${0.2 + rng() * 0.25})`;
    sCtx.beginPath();
    sCtx.arc(x, y, r, 0, Math.PI * 2);
    sCtx.fill();
  }

  const [starchBumpCanvas, sbCtx] = makeCanvas(512);
  sbCtx.fillStyle = "#808080";
  sbCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 1.5 + rng() * 4.2;
    const v = Math.floor(80 + rng() * 100);
    sbCtx.fillStyle = `rgb(${v},${v},${v})`;
    sbCtx.beginPath();
    sbCtx.arc(x, y, r, 0, Math.PI * 2);
    sbCtx.fill();
  }

  const [foamCanvas, fCtx] = makeCanvas(512);
  fCtx.fillStyle = "#F7F1E1";
  fCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 2 + rng() * 10;
    fCtx.fillStyle = rng() > 0.32 ? `rgba(255,253,246,${0.28 + rng() * 0.3})` : `rgba(205,180,138,${0.22 + rng() * 0.28})`;
    fCtx.beginPath();
    fCtx.arc(x, y, r, 0, Math.PI * 2);
    fCtx.fill();
  }
  for (let i = 0; i < 280; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 3 + rng() * 8;
    fCtx.strokeStyle = `rgba(170,142,102,${0.18 + rng() * 0.16})`;
    fCtx.lineWidth = 1.4;
    fCtx.beginPath();
    fCtx.arc(x, y, r, 0, Math.PI * 2);
    fCtx.stroke();
  }

  const [foamBumpCanvas, fbCtx] = makeCanvas(512);
  fbCtx.fillStyle = "#959595";
  fbCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1800; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 2.5 + rng() * 11;
    const v = Math.floor(45 + rng() * 185);
    fbCtx.fillStyle = `rgb(${v},${v},${v})`;
    fbCtx.beginPath();
    fbCtx.arc(x, y, r, 0, Math.PI * 2);
    fbCtx.fill();
  }

  const [ironCanvas, iCtx] = makeCanvas(512);
  iCtx.fillStyle = "#1B191E";
  iCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4200; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 0.8 + rng() * 2.8;
    const v = Math.floor(18 + rng() * 34);
    iCtx.fillStyle = `rgb(${v},${v - 1},${v + 2})`;
    iCtx.fillRect(x, y, r, r);
  }

  const [ironBumpCanvas, ibCtx] = makeCanvas(512);
  ibCtx.fillStyle = "#808080";
  ibCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4500; i++) {
    const x = rng() * 512;
    const y = rng() * 512;
    const r = 0.8 + rng() * 3.0;
    const v = Math.floor(60 + rng() * 135);
    ibCtx.fillStyle = `rgb(${v},${v},${v})`;
    ibCtx.fillRect(x, y, r, r);
  }

  const makeTex = (canvas: HTMLCanvasElement, repeat = 1, srgb = true): THREE.CanvasTexture => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat, repeat);
    if (srgb) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    return tex;
  };

  const pericarpMap = makeTex(periCanvas, 1, true);
  const pericarpBump = makeTex(periBumpCanvas, 1, false);
  const starchMap = makeTex(starchCanvas, 2, true);
  const starchBump = makeTex(starchBumpCanvas, 2, false);
  const foamMap = makeTex(foamCanvas, 2, true);
  const foamBump = makeTex(foamBumpCanvas, 2, false);
  const castIronMap = makeTex(ironCanvas, 4, true);
  const castIronBump = makeTex(ironBumpCanvas, 4, false);

  return {
    pericarpMap,
    pericarpBump,
    starchMap,
    starchBump,
    foamMap,
    foamBump,
    castIronMap,
    castIronBump,
    dispose: () => {
      pericarpMap.dispose();
      pericarpBump.dispose();
      starchMap.dispose();
      starchBump.dispose();
      foamMap.dispose();
      foamBump.dispose();
      castIronMap.dispose();
      castIronBump.dispose();
    },
  };
};
