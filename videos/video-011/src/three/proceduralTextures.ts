import * as THREE from "three";

const seeded = (n: number): number => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

export interface SkinTextures {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

export const createSkinTextures = (): SkinTextures => {
  const size = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d");

  if (cCtx && bCtx && rCtx) {
    cCtx.fillStyle = "#D49E76";
    cCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = "#B8B8B8";
    rCtx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y += 6) {
      const wave = Math.sin(y * 0.08) * 10;
      cCtx.strokeStyle = "rgba(165, 108, 72, 0.16)";
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      for (let x = 0; x <= size; x += 16) {
        const yy = y + Math.sin(x * 0.03 + wave) * 4;
        if (x === 0) cCtx.moveTo(x, yy);
        else cCtx.lineTo(x, yy);
      }
      cCtx.stroke();

      bCtx.strokeStyle = "rgba(45, 45, 45, 0.42)";
      bCtx.lineWidth = 2.4;
      bCtx.beginPath();
      for (let x = 0; x <= size; x += 16) {
        const yy = y + Math.sin(x * 0.03 + wave) * 4;
        if (x === 0) bCtx.moveTo(x, yy);
        else bCtx.lineTo(x, yy);
      }
      bCtx.stroke();
    }

    for (let i = 0; i < 420; i++) {
      const x = seeded(i * 3 + 1) * size;
      const y = seeded(i * 3 + 2) * size;
      const r = 1.2 + seeded(i * 3 + 3) * 3.8;
      cCtx.fillStyle =
        i % 2 === 0
          ? "rgba(235, 194, 158, 0.14)"
          : "rgba(150, 94, 62, 0.14)";
      cCtx.beginPath();
      cCtx.arc(x, y, r, 0, Math.PI * 2);
      cCtx.fill();

      bCtx.fillStyle =
        i % 3 === 0 ? "rgba(210,210,210,0.32)" : "rgba(55,55,55,0.35)";
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();

      rCtx.fillStyle =
        i % 2 === 0 ? "rgba(155,155,155,0.3)" : "rgba(215,215,215,0.3)";
      rCtx.beginPath();
      rCtx.arc(x, y, r * 1.4, 0, Math.PI * 2);
      rCtx.fill();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  [map, bumpMap, roughnessMap].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 1.5);
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap, roughnessMap };
};

export const createOilRippleTexture = (): THREE.CanvasTexture => {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 65; i++) {
      const cx = seeded(i * 5 + 1) * size;
      const cy = seeded(i * 5 + 2) * size;
      const rad = 14 + seeded(i * 5 + 3) * 34;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, "rgba(225,225,225,0.28)");
      g.addColorStop(0.6, "rgba(130,130,130,0.08)");
      g.addColorStop(1, "rgba(65,65,65,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
};
