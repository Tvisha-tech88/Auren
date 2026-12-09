/**
 * AUREN Chromatic Scroll Engine
 * Exact 7-Colour Visual Identity:
 *   Cosmic Pink:      #F49CBB
 *   Solar Gold:       #FBB02D
 *   Deep Plum:        #3D2645
 *   Atmospheric Blue: #89C2D9
 *   Sage:             #BACDB0
 *   Energy Crimson:   #C9184A
 *   Midnight Navy:    #03045E
 *
 * Scroll Journey:
 *   01 Origin (Midnight Navy & Deep Plum - Dark)
 *   -> 02 Energy (Cosmic Pink & Solar Gold - Luminous Light)
 *   -> 03 Intelligence (Atmospheric Blue & Sage - Serene Light)
 *   -> 04 Prediction (Midnight Navy, Atmospheric Blue & selective Energy Crimson - Dark)
 *   -> 05 Future (Cinematic Convergence - Dark)
 */

export const PALETTE = {
  cosmicPink: '#F49CBB',
  solarGold: '#FBB02D',
  deepPlum: '#3D2645',
  atmosphericBlue: '#89C2D9',
  sage: '#BACDB0',
  energyCrimson: '#C9184A',
  midnightNavy: '#03045E',
}

export const SCENES = [
  {
    id: 'origin',
    index: '01',
    name: 'The Origin',
    subtitle: 'Midnight Navy · Deep Plum',
    scrollTarget: 0.0,
    swatch: '#3D2645',
  },
  {
    id: 'energy',
    index: '02',
    name: 'Energy',
    subtitle: 'Cosmic Pink · Solar Gold',
    scrollTarget: 0.27,
    swatch: '#F49CBB',
  },
  {
    id: 'intelligence',
    index: '03',
    name: 'Intelligence',
    subtitle: 'Atmospheric Blue · Sage',
    scrollTarget: 0.48,
    swatch: '#89C2D9',
  },
  {
    id: 'prediction',
    index: '04',
    name: 'Prediction',
    subtitle: 'Navy · Crimson Threshold',
    scrollTarget: 0.72,
    swatch: '#C9184A',
  },
  {
    id: 'future',
    index: '05',
    name: 'The Future',
    subtitle: 'Cosmic Convergence',
    scrollTarget: 0.94,
    swatch: '#FBB02D',
  },
]

const STOPS = [
  // 0.00 — SCENE 01: THE ORIGIN (Midnight Navy #03045E & Deep Plum #3D2645)
  {
    t: 0.0,
    bg: '#020336',
    orb1: '#03045E',
    orb2: '#3D2645',
    orb3: '#F49CBB',
    text: '#F7F3FA',
    heading: '#FFFFFF',
    muted: '#C8C6E4',
    subtle: '#9396C2',
    accent: '#F49CBB',
    accent2: '#FBB02D',
    warning: '#C9184A',
    accentSoft: 'rgba(244, 156, 187, 0.14)',
    surface: 'rgba(13, 12, 58, 0.56)',
    surfaceStrong: 'rgba(24, 16, 62, 0.78)',
    border: 'rgba(137, 194, 217, 0.22)',
    borderStrong: 'rgba(244, 156, 187, 0.42)',
    ctaBg: '#F49CBB',
    ctaText: '#1A0D24',
    shadowAlpha: 0.58,
    gridOpacity: 0.04,
    gridColor: 'rgba(137, 194, 217, 0.28)',
    lightness: 0.0,
    // 3D Battery tokens
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#1E2A6E',
    batteryMetal: '#52456B',
    batteryOpacity: 0.36,
    batteryEmissive: 1.45,
    particleColor: '#F49CBB',
    particleOpacity: 0.74,
    lightKey: '#89C2D9',
    lightFill: '#3D2645',
    lightRim: '#F49CBB',
  },
  // 0.15 — SCENE 01 -> 02 Bridge: Deep Plum & Cosmic Dawn
  {
    t: 0.15,
    bg: '#2A1838',
    orb1: '#3D2645',
    orb2: '#03045E',
    orb3: '#FBB02D',
    text: '#FBF4F7',
    heading: '#FFFFFF',
    muted: '#E4C8D8',
    subtle: '#BA96AD',
    accent: '#F49CBB',
    accent2: '#FBB02D',
    warning: '#C9184A',
    accentSoft: 'rgba(251, 176, 45, 0.16)',
    surface: 'rgba(61, 38, 69, 0.56)',
    surfaceStrong: 'rgba(61, 38, 69, 0.78)',
    border: 'rgba(244, 156, 187, 0.28)',
    borderStrong: 'rgba(251, 176, 45, 0.45)',
    ctaBg: '#FBB02D',
    ctaText: '#26142C',
    shadowAlpha: 0.42,
    gridOpacity: 0.055,
    gridColor: 'rgba(244, 156, 187, 0.26)',
    lightness: 0.2,
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#523462',
    batteryMetal: '#856A8F',
    batteryOpacity: 0.4,
    batteryEmissive: 1.4,
    particleColor: '#FBB02D',
    particleOpacity: 0.76,
    lightKey: '#F49CBB',
    lightFill: '#3D2645',
    lightRim: '#FBB02D',
  },
  // 0.22 — Luminous Dawn Crossover (Cosmic Pink & Solar Gold tint; Deep Plum ink)
  {
    t: 0.22,
    bg: '#F7DFE9',
    orb1: '#F49CBB',
    orb2: '#FBB02D',
    orb3: '#FCEBF2',
    text: '#3D2645',
    heading: '#1E1128',
    muted: '#5A3B63',
    subtle: '#775680',
    accent: '#C9184A',
    accent2: '#D98A0F',
    warning: '#C9184A',
    accentSoft: 'rgba(244, 156, 187, 0.24)',
    surface: 'rgba(255, 250, 252, 0.66)',
    surfaceStrong: 'rgba(255, 252, 253, 0.84)',
    border: 'rgba(61, 38, 69, 0.16)',
    borderStrong: 'rgba(201, 24, 74, 0.32)',
    ctaBg: '#3D2645',
    ctaText: '#FDF7FA',
    shadowAlpha: 0.12,
    gridOpacity: 0.08,
    gridColor: 'rgba(61, 38, 69, 0.16)',
    lightness: 0.78,
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#E2EFF6',
    batteryMetal: '#6C5675',
    batteryOpacity: 0.44,
    batteryEmissive: 1.15,
    particleColor: '#C9184A',
    particleOpacity: 0.56,
    lightKey: '#FFFFFF',
    lightFill: '#F49CBB',
    lightRim: '#89C2D9',
  },
  // 0.31 — SCENE 02: ENERGY (Luminous Cosmic Pink #F49CBB & Solar Gold #FBB02D warmth)
  {
    t: 0.31,
    bg: '#FBF1F4',
    orb1: '#F49CBB',
    orb2: '#FBB02D',
    orb3: '#89C2D9',
    text: '#3D2645',
    heading: '#1B1330',
    muted: '#593E64',
    subtle: '#785B82',
    accent: '#C9184A',
    accent2: '#C88010',
    warning: '#C9184A',
    accentSoft: 'rgba(251, 176, 45, 0.18)',
    surface: 'rgba(255, 255, 255, 0.70)',
    surfaceStrong: 'rgba(255, 255, 255, 0.88)',
    border: 'rgba(61, 38, 69, 0.15)',
    borderStrong: 'rgba(61, 38, 69, 0.30)',
    ctaBg: '#03045E',
    ctaText: '#FBF5F8',
    shadowAlpha: 0.1,
    gridOpacity: 0.11,
    gridColor: 'rgba(61, 38, 69, 0.14)',
    lightness: 0.9,
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#CFE6F2',
    batteryMetal: '#5E516E',
    batteryOpacity: 0.45,
    batteryEmissive: 1.1,
    particleColor: '#FBB02D',
    particleOpacity: 0.62,
    lightKey: '#FFFFFF',
    lightFill: '#F49CBB',
    lightRim: '#89C2D9',
  },
  // 0.48 — SCENE 03: INTELLIGENCE (Atmospheric Blue #89C2D9 & Sage #BACDB0 - Genuine Light Scene)
  {
    t: 0.48,
    bg: '#EEF6F8',
    orb1: '#89C2D9',
    orb2: '#BACDB0',
    orb3: '#F49CBB',
    text: '#1D2942',
    heading: '#03045E',
    muted: '#3D4863',
    subtle: '#576880',
    accent: '#03045E',
    accent2: '#4A7C6F',
    warning: '#C9184A',
    accentSoft: 'rgba(137, 194, 217, 0.24)',
    surface: 'rgba(255, 255, 255, 0.74)',
    surfaceStrong: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(3, 4, 94, 0.13)',
    borderStrong: 'rgba(137, 194, 217, 0.55)',
    ctaBg: '#03045E',
    ctaText: '#F2F8FB',
    shadowAlpha: 0.08,
    gridOpacity: 0.2,
    gridColor: 'rgba(61, 38, 69, 0.13)',
    lightness: 1.0,
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#89C2D9',
    batteryMetal: '#4C5A70',
    batteryOpacity: 0.46,
    batteryEmissive: 1.0,
    particleColor: '#03045E',
    particleOpacity: 0.5,
    lightKey: '#FFFFFF',
    lightFill: '#89C2D9',
    lightRim: '#BACDB0',
  },
  // 0.60 — SCENE 03 -> 04 Bridge: Cool Atmospheric Blue & Sage Mist (Still bright & readable)
  {
    t: 0.6,
    bg: '#D5E9F0',
    orb1: '#89C2D9',
    orb2: '#BACDB0',
    orb3: '#03045E',
    text: '#132048',
    heading: '#03045E',
    muted: '#2D3C66',
    subtle: '#475A82',
    accent: '#03045E',
    accent2: '#C9184A',
    warning: '#C9184A',
    accentSoft: 'rgba(137, 194, 217, 0.28)',
    surface: 'rgba(246, 251, 253, 0.72)',
    surfaceStrong: 'rgba(255, 255, 255, 0.88)',
    border: 'rgba(3, 4, 94, 0.18)',
    borderStrong: 'rgba(3, 4, 94, 0.34)',
    ctaBg: '#03045E',
    ctaText: '#EEF6F9',
    shadowAlpha: 0.12,
    gridOpacity: 0.18,
    gridColor: 'rgba(3, 4, 94, 0.16)',
    lightness: 0.82,
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#89C2D9',
    batteryMetal: '#3D4D6B',
    batteryOpacity: 0.44,
    batteryEmissive: 1.15,
    particleColor: '#03045E',
    particleOpacity: 0.56,
    lightKey: '#FFFFFF',
    lightFill: '#89C2D9',
    lightRim: '#C9184A',
  },
  // 0.645 — Midnight Navy & Energy Crimson Threshold Crossover (dark background, luminous text)
  {
    t: 0.645,
    bg: '#08104F',
    orb1: '#03045E',
    orb2: '#89C2D9',
    orb3: '#C9184A',
    text: '#F2F7FA',
    heading: '#FFFFFF',
    muted: '#BBD6E6',
    subtle: '#89C2D9',
    accent: '#89C2D9',
    accent2: '#FBB02D',
    warning: '#C9184A',
    accentSoft: 'rgba(201, 24, 74, 0.22)',
    surface: 'rgba(5, 10, 68, 0.62)',
    surfaceStrong: 'rgba(6, 12, 82, 0.80)',
    border: 'rgba(137, 194, 217, 0.28)',
    borderStrong: 'rgba(201, 24, 74, 0.52)',
    ctaBg: '#89C2D9',
    ctaText: '#03045E',
    shadowAlpha: 0.44,
    gridOpacity: 0.12,
    gridColor: 'rgba(137, 194, 217, 0.22)',
    lightness: 0.18,
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#264B8A',
    batteryMetal: '#6784A8',
    batteryOpacity: 0.38,
    batteryEmissive: 1.45,
    particleColor: '#89C2D9',
    particleOpacity: 0.76,
    lightKey: '#89C2D9',
    lightFill: '#03045E',
    lightRim: '#C9184A',
  },
  // 0.74 — SCENE 04: PREDICTION (Midnight Navy #03045E + Atmospheric Blue #89C2D9 + selective Energy Crimson #C9184A)
  {
    t: 0.74,
    bg: '#03044A',
    orb1: '#03045E',
    orb2: '#89C2D9',
    orb3: '#C9184A',
    text: '#F4F8FB',
    heading: '#FFFFFF',
    muted: '#B8D5E5',
    subtle: '#89C2D9',
    accent: '#89C2D9',
    accent2: '#FBB02D',
    warning: '#C9184A',
    accentSoft: 'rgba(201, 24, 74, 0.20)',
    surface: 'rgba(4, 7, 74, 0.60)',
    surfaceStrong: 'rgba(5, 10, 88, 0.80)',
    border: 'rgba(137, 194, 217, 0.26)',
    borderStrong: 'rgba(201, 24, 74, 0.48)',
    ctaBg: '#FBB02D',
    ctaText: '#03045E',
    shadowAlpha: 0.5,
    gridOpacity: 0.11,
    gridColor: 'rgba(137, 194, 217, 0.20)',
    lightness: 0.1,
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#274E8E',
    batteryMetal: '#6E8AAD',
    batteryOpacity: 0.37,
    batteryEmissive: 1.5,
    particleColor: '#FBB02D',
    particleOpacity: 0.78,
    lightKey: '#89C2D9',
    lightFill: '#03045E',
    lightRim: '#C9184A',
  },
  // 0.86 — SCENE 04 -> 05: Midnight Navy & Deep Plum Convergence
  {
    t: 0.86,
    bg: '#160B36',
    orb1: '#3D2645',
    orb2: '#03045E',
    orb3: '#F49CBB',
    text: '#F7F3FA',
    heading: '#FFFFFF',
    muted: '#D2C4DE',
    subtle: '#A28EB5',
    accent: '#F49CBB',
    accent2: '#FBB02D',
    warning: '#C9184A',
    accentSoft: 'rgba(244, 156, 187, 0.16)',
    surface: 'rgba(30, 18, 56, 0.58)',
    surfaceStrong: 'rgba(38, 22, 64, 0.80)',
    border: 'rgba(244, 156, 187, 0.24)',
    borderStrong: 'rgba(251, 176, 45, 0.42)',
    ctaBg: '#F49CBB',
    ctaText: '#1D0F29',
    shadowAlpha: 0.56,
    gridOpacity: 0.055,
    gridColor: 'rgba(244, 156, 187, 0.22)',
    lightness: 0.04,
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#382B6B',
    batteryMetal: '#7E6A8F',
    batteryOpacity: 0.36,
    batteryEmissive: 1.55,
    particleColor: '#F49CBB',
    particleOpacity: 0.8,
    lightKey: '#89C2D9',
    lightFill: '#3D2645',
    lightRim: '#FBB02D',
  },
  // 1.00 — SCENE 05: THE FUTURE (Full Palette Convergence on Cinematic Midnight Navy + Deep Plum)
  {
    t: 1.0,
    bg: '#040530',
    orb1: '#3D2645',
    orb2: '#03045E',
    orb3: '#FBB02D',
    text: '#F7F5FB',
    heading: '#FFFFFF',
    muted: '#C8CBE3',
    subtle: '#8FA2BF',
    accent: '#F49CBB',
    accent2: '#89C2D9',
    warning: '#C9184A',
    accentSoft: 'rgba(244, 156, 187, 0.16)',
    surface: 'rgba(16, 14, 54, 0.60)',
    surfaceStrong: 'rgba(28, 18, 56, 0.82)',
    border: 'rgba(137, 194, 217, 0.24)',
    borderStrong: 'rgba(251, 176, 45, 0.44)',
    ctaBg: '#FBB02D',
    ctaText: '#03045E',
    shadowAlpha: 0.62,
    gridOpacity: 0.045,
    gridColor: 'rgba(186, 205, 176, 0.24)',
    lightness: 0.0,
    batteryCore: '#F49CBB',
    batterySecondary: '#FBB02D',
    batteryCrimson: '#C9184A',
    batteryShell: '#253978',
    batteryMetal: '#696588',
    batteryOpacity: 0.35,
    batteryEmissive: 1.6,
    particleColor: '#89C2D9',
    particleOpacity: 0.82,
    lightKey: '#89C2D9',
    lightFill: '#3D2645',
    lightRim: '#F49CBB',
  },
]

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const num = parseInt(clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function parseRgba(str) {
  const match = str.match(/rgba?\(([^)]+)\)/)
  if (!match) return [255, 255, 255, 1]
  const parts = match[1].split(',').map((s) => parseFloat(s.trim()))
  return [parts[0], parts[1], parts[2], parts[3] ?? 1]
}

export function lerpColorHex(hexA, hexB, u) {
  const [r1, g1, b1] = hexToRgb(hexA)
  const [r2, g2, b2] = hexToRgb(hexB)
  const r = Math.round(r1 + (r2 - r1) * u)
  const g = Math.round(g1 + (g2 - g1) * u)
  const b = Math.round(b1 + (b2 - b1) * u)
  return `rgb(${r}, ${g}, ${b})`
}

export function lerpColorHexString(hexA, hexB, u) {
  const [r1, g1, b1] = hexToRgb(hexA)
  const [r2, g2, b2] = hexToRgb(hexB)
  const toHex = (n) => Math.round(n).toString(16).padStart(2, '0')
  return `#${toHex(r1 + (r2 - r1) * u)}${toHex(g1 + (g2 - g1) * u)}${toHex(b1 + (b2 - b1) * u)}`
}

function lerpRgba(a, b, u) {
  const [r1, g1, b1, a1] = parseRgba(a)
  const [r2, g2, b2, a2] = parseRgba(b)
  const r = Math.round(r1 + (r2 - r1) * u)
  const g = Math.round(g1 + (g2 - g1) * u)
  const bl = Math.round(b1 + (b2 - b1) * u)
  const al = (a1 + (a2 - a1) * u).toFixed(3)
  return `rgba(${r}, ${g}, ${bl}, ${al})`
}

function lerpNum(a, b, u) {
  return a + (b - a) * u
}

function smoothstep(u) {
  return u * u * (3 - 2 * u)
}

/**
 * Evaluates all atmospheric, typographic, and 3D parameters for progress p in [0, 1].
 */
export function evaluateAtmosphere(p) {
  const clamped = Math.max(0, Math.min(1, p))
  let idx = 0
  while (idx < STOPS.length - 2 && clamped > STOPS[idx + 1].t) {
    idx++
  }
  const a = STOPS[idx]
  const b = STOPS[idx + 1]
  const span = Math.max(0.0001, b.t - a.t)
  const rawU = Math.max(0, Math.min(1, (clamped - a.t) / span))
  const u = smoothstep(rawU)

  // Clean polarity crossover when transitioning between dark and light stops
  const crossesPolarity = Math.abs(a.lightness - b.lightness) > 0.35
  const textU = crossesPolarity
    ? smoothstep(Math.max(0, Math.min(1, (rawU - 0.36) / 0.28)))
    : u

  return {
    progress: clamped,
    bg: lerpColorHex(a.bg, b.bg, u),
    bgHex: lerpColorHexString(a.bg, b.bg, u),
    orb1: lerpColorHex(a.orb1, b.orb1, u),
    orb2: lerpColorHex(a.orb2, b.orb2, u),
    orb3: lerpColorHex(a.orb3, b.orb3, u),
    text: lerpColorHex(a.text, b.text, textU),
    heading: lerpColorHex(a.heading, b.heading, textU),
    muted: lerpColorHex(a.muted, b.muted, textU),
    subtle: lerpColorHex(a.subtle, b.subtle, textU),
    accent: lerpColorHex(a.accent, b.accent, u),
    accent2: lerpColorHex(a.accent2, b.accent2, u),
    warning: lerpColorHex(a.warning, b.warning, u),
    accentSoft: lerpRgba(a.accentSoft, b.accentSoft, u),
    surface: lerpRgba(a.surface, b.surface, textU),
    surfaceStrong: lerpRgba(a.surfaceStrong, b.surfaceStrong, textU),
    border: lerpRgba(a.border, b.border, textU),
    borderStrong: lerpRgba(a.borderStrong, b.borderStrong, textU),
    ctaBg: lerpColorHex(a.ctaBg, b.ctaBg, textU),
    ctaText: lerpColorHex(a.ctaText, b.ctaText, textU),
    shadowAlpha: lerpNum(a.shadowAlpha, b.shadowAlpha, u),
    gridOpacity: lerpNum(a.gridOpacity, b.gridOpacity, u),
    gridColor: lerpRgba(a.gridColor, b.gridColor, u),
    lightness: lerpNum(a.lightness, b.lightness, u),
    // 3D tokens (hex strings for Three.js Color.set)
    batteryCore: lerpColorHexString(a.batteryCore, b.batteryCore, u),
    batterySecondary: lerpColorHexString(a.batterySecondary, b.batterySecondary, u),
    batteryCrimson: lerpColorHexString(a.batteryCrimson, b.batteryCrimson, u),
    batteryShell: lerpColorHexString(a.batteryShell, b.batteryShell, u),
    batteryMetal: lerpColorHexString(a.batteryMetal, b.batteryMetal, u),
    batteryOpacity: lerpNum(a.batteryOpacity, b.batteryOpacity, u),
    batteryEmissive: lerpNum(a.batteryEmissive, b.batteryEmissive, u),
    particleColor: lerpColorHexString(a.particleColor, b.particleColor, u),
    particleOpacity: lerpNum(a.particleOpacity, b.particleOpacity, u),
    lightKey: lerpColorHexString(a.lightKey, b.lightKey, u),
    lightFill: lerpColorHexString(a.lightFill, b.lightFill, u),
    lightRim: lerpColorHexString(a.lightRim, b.lightRim, u),
  }
}

export function getActiveSceneIndex(p) {
  if (p < 0.17) return 0
  if (p < 0.39) return 1
  if (p < 0.62) return 2
  if (p < 0.85) return 3
  return 4
}
