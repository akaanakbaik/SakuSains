import * as THREE from "three";

const deformKernelVertex = (
  x: number,
  y: number,
  z: number,
  scale: number,
  asymmetry: number
): [number, number, number] => {
  const yn = y;
  const taper = yn < 0 ? 1 + yn * 0.42 : 1 + Math.sin(yn * Math.PI * 0.5) * 0.14;
  const flatten = 0.72 + Math.max(0, yn) * 0.08;
  const crownBump = yn > 0.35 ? 1 + 0.04 * Math.cos(Math.atan2(z, x) * 2) : 1;
  const skewX = asymmetry * 0.08 * (1 - yn * yn);
  const dent =
    yn > -0.1 && yn < 0.65 && Math.abs(z) > 0.35
      ? 1 - 0.06 * Math.exp(-Math.pow(x * 2.1, 2))
      : 1;
  return [
    (x * taper * crownBump + skewX) * scale,
    yn * 1.18 * scale,
    z * flatten * taper * dent * scale,
  ];
};

export const buildOrganicKernelGeometry = (
  scale = 1,
  halfCut = false,
  radialSegs = 48,
  heightSegs = 36
): THREE.BufferGeometry => {
  const phiLength = halfCut ? Math.PI : Math.PI * 2;
  const phiStart = halfCut ? Math.PI : 0;
  const geo = new THREE.SphereGeometry(1, radialSegs, heightSegs, phiStart, phiLength, 0, Math.PI);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const [nx, ny, nz] = deformKernelVertex(
      pos.getX(i),
      pos.getY(i),
      pos.getZ(i),
      scale,
      0.7
    );
    pos.setXYZ(i, nx, ny, nz);
  }
  geo.computeVertexNormals();
  return geo;
};

export const buildCutawayCapGeometry = (scale = 0.94): THREE.BufferGeometry => {
  const shape = new THREE.Shape();
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const bx = Math.cos(angle);
    const by = Math.sin(angle);
    const [nx, ny] = deformKernelVertex(bx, by, 0, scale, 0.7);
    if (i === 0) {
      shape.moveTo(nx, ny);
    } else {
      shape.lineTo(nx, ny);
    }
  }
  const geo = new THREE.ShapeGeometry(shape, 1);
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = pos.getX(i) * 0.45 + 0.5;
    uvs[i * 2 + 1] = pos.getY(i) * 0.45 + 0.5;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
};

export interface FoamLobeSpec {
  pos: [number, number, number];
  scale: [number, number, number];
  rot: [number, number, number];
}

export const POPCORN_FOAM_LOBES: FoamLobeSpec[] = [
  { pos: [0.0, 0.12, 0.0], scale: [0.85, 0.78, 0.82], rot: [0.2, 0.4, 0.1] },
  { pos: [-0.72, 0.34, 0.18], scale: [0.68, 0.62, 0.56], rot: [0.5, 0.2, -0.4] },
  { pos: [0.68, 0.28, -0.14], scale: [0.64, 0.72, 0.58], rot: [-0.3, 0.8, 0.2] },
  { pos: [0.16, 0.78, 0.24], scale: [0.58, 0.66, 0.54], rot: [0.4, -0.5, 0.3] },
  { pos: [-0.32, 0.72, -0.34], scale: [0.52, 0.54, 0.5], rot: [-0.2, 0.3, 0.6] },
  { pos: [0.48, -0.36, 0.38], scale: [0.54, 0.58, 0.5], rot: [0.1, -0.4, -0.5] },
  { pos: [-0.52, -0.32, -0.28], scale: [0.56, 0.48, 0.52], rot: [0.7, 0.1, 0.2] },
  { pos: [-0.14, 0.18, 0.68], scale: [0.52, 0.46, 0.52], rot: [0.2, 0.9, -0.2] },
  { pos: [0.28, 0.08, -0.64], scale: [0.48, 0.52, 0.48], rot: [-0.6, 0.2, 0.3] },
  { pos: [-0.88, 0.1, -0.12], scale: [0.42, 0.46, 0.4], rot: [0.3, -0.6, 0.5] },
  { pos: [0.88, 0.58, 0.12], scale: [0.44, 0.42, 0.38], rot: [-0.4, 0.5, -0.3] },
];

export const buildCraggyFoamGeometry = (detail = 2): THREE.BufferGeometry => {
  const geo = new THREE.SphereGeometry(1, detail * 12, detail * 10);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const bump =
      1 +
      0.11 * Math.sin(x * 5.2 + y * 3.1) * Math.cos(z * 4.4) +
      0.07 * Math.cos(y * 7.5 - z * 5.1);
    pos.setXYZ(i, x * bump, y * bump, z * bump);
  }
  geo.computeVertexNormals();
  return geo;
};

export const buildCrackCurveGeometry = (): THREE.TubeGeometry => {
  const pts = [
    new THREE.Vector3(-0.08, -0.78, 0.72),
    new THREE.Vector3(0.06, -0.44, 0.84),
    new THREE.Vector3(-0.12, -0.06, 0.88),
    new THREE.Vector3(0.14, 0.34, 0.86),
    new THREE.Vector3(-0.04, 0.72, 0.76),
    new THREE.Vector3(-0.18, 0.98, 0.54),
  ];
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 32, 0.022, 8, false);
};
