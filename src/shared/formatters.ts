/**
 * Pure formatting utilities shared across lab panels.
 */

export function formatMs(value: number): string {
  return `${value.toFixed(1)} ms`;
}

export function formatPercent(ratio: number, decimals = 1): string {
  return `${(ratio * 100).toFixed(decimals)}%`;
}

export function formatScore(score: number): string {
  return score.toFixed(3);
}

export function formatRankDelta(delta: number | null): string {
  if (delta === null) {
    return 'NEW';
  }
  if (delta > 0) {
    return `+${delta}`;
  }
  return String(delta);
}
