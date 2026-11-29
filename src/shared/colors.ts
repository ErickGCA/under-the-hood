/**
 * Restrained scientific categorical palette (Tableau-10 / ColorBrewer inspired)
 * designed for high legibility on light paper backgrounds.
 */

const PALETTE = [
  '#2563eb', // cobalt
  '#0f766e', // deep teal
  '#d97706', // ochre
  '#be123c', // crimson
  '#6d28d9', // indigo-violet
  '#4d7c0f', // olive green
  '#0369a1', // steel blue
  '#b45309', // sienna
  '#9333ea', // plum
  '#047857', // forest
  '#4338ca', // slate indigo
  '#c2410c', // rust
] as const;

export function getCuisineColor(cuisine: string): string {
  let hash = 0;
  for (let i = 0; i < cuisine.length; i += 1) {
    hash = (hash * 31 + cuisine.charCodeAt(i)) >>> 0;
  }
  return PALETTE[hash % PALETTE.length] ?? '#2563eb';
}
