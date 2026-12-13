# ColorQueue — OKLCH, WCAG 2.1 & APCA Contrast Engine

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Zero-dependency TypeScript color-science engine implementing **OKLCH conversion**, **WCAG 2.1 relative luminance & contrast ratio**, **APCA perceptual contrast (`Lc`, `-108..+106`)**, and **CIE76 Lab Delta-E color distance**.

Extracted from the client-side color studio powering **[ColorQueue](https://colorqueue.com)** — 183+ free zero-signup color, accessibility, physical matching, 4K static gradient, and WebGPU shader tools.

## What Is Included

1. [`src/contrast-oklch.ts`](src/contrast-oklch.ts) — Pure TypeScript implementation of `hexToOklch()`, `getRelativeLuminance()`, `getContrastRatio()`, `getApcaContrast()`, `getColorDistance()`, and `evaluateContrastPair()`. Zero runtime dependencies; works in browsers, Node.js, Deno, and Cloudflare Workers.
2. [`datasets/ui-contrast-benchmarks.json`](datasets/ui-contrast-benchmarks.json) — Side-by-side WCAG 2.1 vs. APCA `Lc` reference pairs highlighting polarity-dependent dark-mode disagreements.

## Quick Usage

```ts
import { evaluateContrastPair, hexToOklch } from "./src/contrast-oklch";

console.log(evaluateContrastPair("#6EE7B7", "#090D16"));
// -> { wcagRatio: 13.48, apcaLc: -82, wcagAA: true, wcagAAA: true, apcaBodyPass: true }

console.log(hexToOklch("#0052CC"));
// -> { l: 0.483, c: 0.214, h: 261 }
```

## Live Browser Tools on ColorQueue

All math in this package runs live (free, zero sign-up) at **[colorqueue.com](https://colorqueue.com)**:

- [Dual WCAG 2.1 + APCA Contrast Checker (with 1-Click OKLCH Auto-Fix)](https://colorqueue.com/contrast-checker)
- [Spacebar Color Palette Generator](https://colorqueue.com/color-palette-generator) & [AI Palette Generator](https://colorqueue.com/ai-palette-generator)
- [8-Mode Color Blindness Simulator](https://colorqueue.com/color-blindness-simulator)
- [Delta-E Color Calculator](https://colorqueue.com/delta-e-color-calculator) & [Dark Mode Generator](https://colorqueue.com/dark-mode-generator)
- [Figma-to-Tailwind v4 Variable Converter](https://colorqueue.com/figma-to-tailwind-v4-variable-converter)
- [Physical Standards Matchers: RAL Colors](https://colorqueue.com/ral-colors) · [CMYK to Pantone](https://colorqueue.com/cmyk-to-pantone) · [Munsell Color Chart](https://colorqueue.com/munsell-color-chart) · [DMC Thread Chart](https://colorqueue.com/dmc-color-chart)
- [239 Static 4K Gradient Backgrounds](https://colorqueue.com/gradients) & [103 Animated WebGPU Shaders](https://colorqueue.com/shaders)

## Empirical Color Research Studies

- [WCAG 2.1 vs. APCA Disagreement Audit Across 5 Design Systems](https://colorqueue.com/guides/wcag-vs-apca-disagreement-audit-5-color-systems)
- [OKLCH vs. sRGB Gradient Midpoint Chroma Collapse](https://colorqueue.com/guides/oklch-vs-srgb-gradient-midpoint-chroma-collapse)
- [W3C CSS Named Colors WCAG Contrast Audit](https://colorqueue.com/guides/w3c-css-named-colors-wcag-contrast-audit)
- [Red-Green Colorblind Collision Audit Across 7 Frameworks](https://colorqueue.com/guides/red-green-colorblind-collision-audit-7-frameworks)

## License

MIT
