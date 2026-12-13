/**
 * Zero-dependency OKLCH, WCAG 2.1, APCA Perceptual Contrast (Lc) & CIE76 Lab engine.
 * Extracted from the client-side color studio at https://colorqueue.com/contrast-checker
 */

export interface RGB { r: number; g: number; b: number; }
export interface LAB { l: number; a: number; b: number; }
export interface OKLCH { l: number; c: number; h: number; }

export function hexToRgb(hex: string): RGB {
  const clean = hex.trim().replace(/^#/, "");
  const full = clean.length === 3
    ? clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2]
    : clean.padEnd(6, "0").slice(0, 6);
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

/** Converts sRGB hex to Björn Ottosson's OKLCH perceptual color space. */
export function hexToOklch(hex: string): OKLCH {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const lr = toLinear(r), lg = toLinear(g), lb = toLinear(b);
  const l_ = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m_ = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s_ = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  const L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
  const A = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
  const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;

  const C = Math.sqrt(A * A + B * B);
  let H = (Math.atan2(B, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { l: Number(L.toFixed(3)), c: Number(C.toFixed(3)), h: Math.round(H) };
}

/** WCAG 2.1 Relative Luminance (0.0 .. 1.0). */
export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** WCAG 2.1 Contrast Ratio (1.0 .. 21.0). */
export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

/** APCA Perceptual Contrast (Lc value from -108 to +106, polarity-aware). */
export function getApcaContrast(textHex: string, bgHex: string): number {
  const toY = (hex: string) => {
    const { r, g, b } = hexToRgb(hex);
    return (
      Math.pow(r / 255, 2.4) * 0.2126729 +
      Math.pow(g / 255, 2.4) * 0.7151522 +
      Math.pow(b / 255, 2.4) * 0.0721750
    );
  };
  let Ytxt = toY(textHex);
  let Ybg = toY(bgHex);
  if (Ytxt < 0.022) Ytxt += Math.pow(0.022 - Ytxt, 1.414);
  if (Ybg < 0.022) Ybg += Math.pow(0.022 - Ybg, 1.414);
  if (Math.abs(Ybg - Ytxt) < 0.0005) return 0;

  if (Ybg > Ytxt) {
    const sapc = (Math.pow(Ybg, 0.56) - Math.pow(Ytxt, 0.57)) * 1.14;
    return sapc < 0.1 ? 0 : Math.round((sapc - 0.027) * 100);
  } else {
    const sapc = (Math.pow(Ybg, 0.65) - Math.pow(Ytxt, 0.62)) * 1.14;
    return sapc > -0.1 ? 0 : Math.round((sapc + 0.027) * 100);
  }
}

export function evaluateContrastPair(fgHex: string, bgHex: string) {
  const wcagRatio = getContrastRatio(fgHex, bgHex);
  const apcaLc = getApcaContrast(fgHex, bgHex);
  return {
    fgHex,
    bgHex,
    wcagRatio,
    wcagAA: wcagRatio >= 4.5,
    wcagAALarge: wcagRatio >= 3.0,
    wcagAAA: wcagRatio >= 7.0,
    apcaLc,
    apcaBodyPass: Math.abs(apcaLc) >= 60,
    apcaFluentBodyPass: Math.abs(apcaLc) >= 75,
  };
}
