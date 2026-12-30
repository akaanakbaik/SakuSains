export const SOAP_FILM_IOR = 1.33;

interface SpectralBand {
  nm: number;
  x: number;
  y: number;
  z: number;
}

// 9 CIE 1931 D65-weighted visible bands spanning 410..670 nm.
export const SPECTRAL_BANDS: readonly SpectralBand[] = [
  { nm: 410, x: 0.043, y: 0.001, z: 0.207 },
  { nm: 445, x: 0.348, y: 0.031, z: 1.772 },
  { nm: 475, x: 0.142, y: 0.113, z: 1.042 },
  { nm: 505, x: 0.002, y: 0.407, z: 0.212 },
  { nm: 535, x: 0.226, y: 0.914, z: 0.030 },
  { nm: 565, x: 0.678, y: 0.978, z: 0.002 },
  { nm: 595, x: 1.056, y: 0.695, z: 0.001 },
  { nm: 625, x: 0.751, y: 0.321, z: 0.000 },
  { nm: 660, x: 0.165, y: 0.061, z: 0.000 },
] as const;

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const thinFilmReflectance = (
  wavelengthNm: number,
  thicknessNm: number,
  incidentAngleDeg: number,
  nFilm = SOAP_FILM_IOR
): number => {
  const thetaI = (incidentAngleDeg * Math.PI) / 180;
  const sinT = Math.sin(thetaI) / nFilm;
  const cosT = Math.sqrt(Math.max(0.0, 1 - sinT * sinT));

  // Normal-incidence Fresnel amplitudes encode the pi shift between outer and inner boundaries.
  const r1 = (1.0 - nFilm) / (1.0 + nFilm);
  const r2 = (nFilm - 1.0) / (nFilm + 1.0);
  const delta = (4.0 * Math.PI * nFilm * thicknessNm * cosT) / wavelengthNm;
  const cosD = Math.cos(delta);

  const num = r1 * r1 + r2 * r2 + 2.0 * r1 * r2 * cosD;
  const den = 1.0 + r1 * r1 * r2 * r2 + 2.0 * r1 * r2 * cosD;
  return clamp01(num / Math.max(1e-6, den));
};

export const wavelengthToHex = (nm: number): string => {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / 60;
    b = 1;
  } else if (nm >= 440 && nm < 490) {
    g = (nm - 440) / 50;
    b = 1;
  } else if (nm >= 490 && nm < 510) {
    g = 1;
    b = -(nm - 510) / 20;
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / 70;
    g = 1;
  } else if (nm >= 580 && nm < 645) {
    r = 1;
    g = -(nm - 645) / 65;
  } else if (nm >= 645 && nm <= 700) {
    r = 1;
  }
  const toHex = (c: number) => Math.round(clamp01(c) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r * 0.92 + 0.04)}${toHex(g * 0.92 + 0.04)}${toHex(b * 0.92 + 0.04)}`;
};

export const thinFilmToRgbHex = (
  thicknessNm: number,
  incidentAngleDeg: number,
  exposure = 6.2
): string => {
  let X = 0;
  let Y = 0;
  let Z = 0;
  let normY = 0;
  for (const b of SPECTRAL_BANDS) {
    const R = thinFilmReflectance(b.nm, thicknessNm, incidentAngleDeg);
    X += R * b.x;
    Y += R * b.y;
    Z += R * b.z;
    normY += b.y;
  }
  const s = exposure / Math.max(1e-5, normY);
  const rl = 3.2406 * X * s - 1.5372 * Y * s - 0.4986 * Z * s;
  const gl = -0.9689 * X * s + 1.8758 * Y * s + 0.0415 * Z * s;
  const bl = 0.0557 * X * s - 0.2040 * Y * s + 1.0570 * Z * s;
  const gamma = (v: number) => {
    const c = clamp01(v);
    return Math.round(Math.pow(c, 1 / 2.2) * 255)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${gamma(rl)}${gamma(gl)}${gamma(bl)}`;
};
