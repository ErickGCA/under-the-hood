import type { EmbeddingPointDTO } from '../../../api/types';

export interface Bounds2D {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export function computeBounds(
  points: EmbeddingPointDTO[],
  extraPoint?: [number, number] | null,
): Bounds2D {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }

  if (extraPoint) {
    const [ux, uy] = extraPoint;
    if (ux < minX) minX = ux;
    if (ux > maxX) maxX = ux;
    if (uy < minY) minY = uy;
    if (uy > maxY) maxY = uy;
  }

  if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
    return { minX: -1, maxX: 1, minY: -1, maxY: 1 };
  }

  const spanX = Math.max(maxX - minX, 1e-4);
  const spanY = Math.max(maxY - minY, 1e-4);
  const marginX = spanX * 0.08;
  const marginY = spanY * 0.08;

  return {
    minX: minX - marginX,
    maxX: maxX + marginX,
    minY: minY - marginY,
    maxY: maxY + marginY,
  };
}

export function projectPoint(
  x: number,
  y: number,
  bounds: Bounds2D,
  width: number,
  height: number,
  padding = 28,
): { px: number; py: number } {
  const usableW = Math.max(1, width - padding * 2);
  const usableH = Math.max(1, height - padding * 2);
  const normX = (x - bounds.minX) / Math.max(bounds.maxX - bounds.minX, 1e-6);
  const normY = (y - bounds.minY) / Math.max(bounds.maxY - bounds.minY, 1e-6);

  return {
    px: padding + normX * usableW,
    py: height - padding - normY * usableH,
  };
}

export function getTopCuisines(points: EmbeddingPointDTO[], limit = 10): string[] {
  const counts = new Map<string, number>();
  for (const p of points) {
    counts.set(p.cuisine, (counts.get(p.cuisine) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([cuisine]) => cuisine);
}
