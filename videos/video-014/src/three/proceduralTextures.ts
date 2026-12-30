import * as THREE from "three";

export interface SceneTextureBundle {
  skinColor: THREE.CanvasTexture;
  skinBump: THREE.CanvasTexture;
  skinRoughness: THREE.CanvasTexture;
  keratinColor: THREE.CanvasTexture;
  keratinBump: THREE.CanvasTexture;
  wallColor: THREE.CanvasTexture;
  wallBump: THREE.CanvasTexture;
  wallRoughness: THREE.CanvasTexture;
  dispose: () => void;
}

const mulberry32 = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const configureTex = (tex: THREE.CanvasTexture, rx: number, ry: number, srgb = false) => {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
};

const createSkinTextures = () => {
  const size = 256;
  const rng = mulberry32(1401);

  const cCol = document.createElement("canvas");
  cCol.width = size;
  cCol.height = size;
  const gCol = cCol.getContext("2d")!;
  gCol.fillStyle = "#8C856C";
  gCol.fillRect(0, 0, size, size);

  const cBump = document.createElement("canvas");
  cBump.width = size;
  cBump.height = size;
  const gBump = cBump.getContext("2d")!;
  gBump.fillStyle = "#363636";
  gBump.fillRect(0, 0, size, size);

  const cRough = document.createElement("canvas");
  cRough.width = size;
  cRough.height = size;
  const gRough = cRough.getContext("2d")!;
  gRough.fillStyle = "#CFCFCF";
  gRough.fillRect(0, 0, size, size);

  for (let i = 0; i < 650; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 2.6 + rng() * 5.2;
    const tone = Math.floor(118 + rng() * 64);
    const green = Math.floor(tone * 0.94);
    const blue = Math.floor(tone * 0.72);
    gCol.fillStyle = `rgba(${tone},${green},${blue},0.65)`;
    gCol.beginPath();
    gCol.arc(x, y, r, 0, Math.PI * 2);
    gCol.fill();

    const grad = gBump.createRadialGradient(x - r * 0.15, y - r * 0.15, 0.4, x, y, r);
    grad.addColorStop(0, "rgba(235,235,235,0.92)");
    grad.addColorStop(0.7, "rgba(130,130,130,0.65)");
    grad.addColorStop(1, "rgba(40,40,40,0)");
    gBump.fillStyle = grad;
    gBump.beginPath();
    gBump.arc(x, y, r, 0, Math.PI * 2);
    gBump.fill();

    const rv = Math.floor(175 + rng() * 55);
    gRough.fillStyle = `rgba(${rv},${rv},${rv},0.5)`;
    gRough.beginPath();
    gRough.arc(x, y, r * 0.9, 0, Math.PI * 2);
    gRough.fill();
  }

  for (let i = 0; i < 42; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 6 + rng() * 14;
    gCol.fillStyle = `rgba(88, 82, 64, ${0.22 + rng() * 0.25})`;
    gCol.beginPath();
    gCol.arc(x, y, r, 0, Math.PI * 2);
    gCol.fill();
  }

  return {
    skinColor: configureTex(new THREE.CanvasTexture(cCol), 2, 2, true),
    skinBump: configureTex(new THREE.CanvasTexture(cBump), 2, 2, false),
    skinRoughness: configureTex(new THREE.CanvasTexture(cRough), 2, 2, false),
  };
};

const createKeratinTextures = () => {
  const size = 256;
  const rng = mulberry32(1402);

  const cCol = document.createElement("canvas");
  cCol.width = size;
  cCol.height = size;
  const gCol = cCol.getContext("2d")!;
  gCol.fillStyle = "#C99546";
  gCol.fillRect(0, 0, size, size);

  const cBump = document.createElement("canvas");
  cBump.width = size;
  cBump.height = size;
  const gBump = cBump.getContext("2d")!;
  gBump.fillStyle = "#808080";
  gBump.fillRect(0, 0, size, size);

  for (let x = 0; x < size; x += 2) {
    const shade = 155 + Math.floor(rng() * 75);
    gCol.fillStyle = `rgba(${shade}, ${Math.floor(shade * 0.72)}, ${Math.floor(shade * 0.34)}, 0.42)`;
    gCol.fillRect(x, 0, 1 + rng() * 2, size);

    const b = 85 + Math.floor(rng() * 130);
    gBump.fillStyle = `rgba(${b},${b},${b},0.65)`;
    gBump.fillRect(x, 0, 1.5, size);
  }

  for (let i = 0; i < 160; i++) {
    const y = rng() * size;
    gCol.fillStyle = `rgba(92, 62, 28, ${0.06 + rng() * 0.1})`;
    gCol.fillRect(0, y, size, 1 + rng() * 2);
  }

  return {
    keratinColor: configureTex(new THREE.CanvasTexture(cCol), 1, 2, true),
    keratinBump: configureTex(new THREE.CanvasTexture(cBump), 1, 2, false),
  };
};

const createWallTextures = () => {
  const size = 256;
  const rng = mulberry32(1403);

  const cCol = document.createElement("canvas");
  cCol.width = size;
  cCol.height = size;
  const gCol = cCol.getContext("2d")!;
  gCol.fillStyle = "#B8AA96";
  gCol.fillRect(0, 0, size, size);

  const cBump = document.createElement("canvas");
  cBump.width = size;
  cBump.height = size;
  const gBump = cBump.getContext("2d")!;
  gBump.fillStyle = "#7D7D7D";
  gBump.fillRect(0, 0, size, size);

  const cRough = document.createElement("canvas");
  cRough.width = size;
  cRough.height = size;
  const gRough = cRough.getContext("2d")!;
  gRough.fillStyle = "#DCDCDC";
  gRough.fillRect(0, 0, size, size);

  for (let i = 0; i < 2400; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 0.8 + rng() * 3.8;
    const v = 148 + Math.floor((rng() - 0.5) * 62);
    gCol.fillStyle = `rgba(${v + 12}, ${v + 4}, ${v - 10}, 0.25)`;
    gCol.beginPath();
    gCol.arc(x, y, r, 0, Math.PI * 2);
    gCol.fill();

    const bv = 60 + Math.floor(rng() * 165);
    gBump.fillStyle = `rgba(${bv},${bv},${bv},0.35)`;
    gBump.beginPath();
    gBump.arc(x, y, r, 0, Math.PI * 2);
    gBump.fill();

    const rv = 185 + Math.floor(rng() * 60);
    gRough.fillStyle = `rgba(${rv},${rv},${rv},0.28)`;
    gRough.beginPath();
    gRough.arc(x, y, r, 0, Math.PI * 2);
    gRough.fill();
  }

  return {
    wallColor: configureTex(new THREE.CanvasTexture(cCol), 3, 3, true),
    wallBump: configureTex(new THREE.CanvasTexture(cBump), 3, 3, false),
    wallRoughness: configureTex(new THREE.CanvasTexture(cRough), 3, 3, false),
  };
};

export const createSceneTextures = (): SceneTextureBundle => {
  const skin = createSkinTextures();
  const keratin = createKeratinTextures();
  const wall = createWallTextures();

  return {
    ...skin,
    ...keratin,
    ...wall,
    dispose: () => {
      skin.skinColor.dispose();
      skin.skinBump.dispose();
      skin.skinRoughness.dispose();
      keratin.keratinColor.dispose();
      keratin.keratinBump.dispose();
      wall.wallColor.dispose();
      wall.wallBump.dispose();
      wall.wallRoughness.dispose();
    },
  };
};
