/**
 * Smart Interiors (white / black / gold) — non-CSS contexts (WebGL, canvas).
 * Keep in sync with `src/index.css` @theme primitives.
 */
export const color = {
  ink: '#0B0B0B',
  wine: '#1F1F1F',
  maroon: '#0B0B0B',
  steel: '#4A4A4A',
  coolGrey: '#E6E4DF',
  snow: '#FFFFFF',
  white: '#FFFFFF',
  /** Gold accent (decor) and deep gold (text on white) */
  gold: '#C9A24A',
  goldDeep: '#8C6A1F',
  /** White label on black/gold fills */
  onMaroon: '#FFFFFF',
  /** Technical drawing stroke on paper */
  wire: '#1E1E1E',
} as const

/** Faint blueprint line opacity on light paper (18–28%) */
export const wireOpacity = {
  faint: 0.18,
  mid: 0.22,
  strong: 0.28,
} as const

export type BrandColor = keyof typeof color
