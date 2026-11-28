/**
 * Deterministic color palette for food categories / cuisines across cards and 2D charts.
 */

const PALETTE = [
  '#34d399', // emerald-400
  '#38bdf8', // sky-400
  '#fbbf24', // amber-400
  '#a78bfa', // violet-400
  '#fb7185', // rose-400
  '#2dd4bf', // teal-400
  '#f97316', // orange-500
  '#818cf8', // indigo-400
  '#a3e635', // lime-400
  '#f472b6', // pink-400
  '#22d3ee', // cyan-400
  '#e879f9', // fuchsia-400
] as const;

export function getCuisineColor(cuisine: string): string {
  let hash = 0;
  for (let i = 0; i < cuisine.length; i += 1) {
    hash = (hash * 31 + cuisine.charCodeAt(i)) >>> 0;
  }
  return PALETTE[hash % PALETTE.length] ?? '#34d399';
}
