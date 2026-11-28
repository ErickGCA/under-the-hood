import { describe, expect, it } from 'vitest';
import { computeBounds, getTopCuisines, projectPoint } from './projection';

describe('projection utilities', () => {
  it('computes padded bounds including an optional user point', () => {
    const bounds = computeBounds(
      [
        { restaurant_id: 'r1', name: 'A', cuisine: 'produce', x: 0, y: 0 },
        { restaurant_id: 'r2', name: 'B', cuisine: 'snacks', x: 10, y: 20 },
      ],
      [-5, 25],
    );

    expect(bounds.minX).toBeLessThan(-5);
    expect(bounds.maxX).toBeGreaterThan(10);
    expect(bounds.minY).toBeLessThan(0);
    expect(bounds.maxY).toBeGreaterThan(25);
  });

  it('projects coordinates into SVG pixel space with inverted Y axis', () => {
    const bounds = { minX: 0, maxX: 10, minY: 0, maxY: 10 };
    const topRight = projectPoint(10, 10, bounds, 200, 100, 10);
    const bottomLeft = projectPoint(0, 0, bounds, 200, 100, 10);

    expect(topRight).toEqual({ px: 190, py: 10 });
    expect(bottomLeft).toEqual({ px: 10, py: 90 });
  });

  it('returns cuisines sorted by descending frequency', () => {
    const top = getTopCuisines(
      [
        { restaurant_id: '1', name: 'A', cuisine: 'snacks', x: 0, y: 0 },
        { restaurant_id: '2', name: 'B', cuisine: 'produce', x: 0, y: 0 },
        { restaurant_id: '3', name: 'C', cuisine: 'produce', x: 0, y: 0 },
      ],
      2,
    );
    expect(top).toEqual(['produce', 'snacks']);
  });
});
