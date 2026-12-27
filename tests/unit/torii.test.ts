import { PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { kinds } from '../../src/content/kinds';
import { contrast } from '../../src/kit/color';
import { positionCamera } from '../../src/torii/camera';
import { plateAt, plateStart, prints } from '../../src/torii/mosaic';

describe('the lake and the product index meet in the same plane', () => {
  test('each kind has one print with legible small type', () => {
    expect(prints.map(p => p.id).sort()).toEqual(kinds.map(k => k.id).sort());
    for (const print of prints) expect(contrast(print.ink, print.color), print.id).toBeGreaterThanOrEqual(4.5);
  });

  test.each([false, true])('every cell is covered exactly once, portrait %s', portrait => {
    const [cols, rows] = portrait ? [12, 24] : [24, 16];
    const assigned = new Set<number>();
    for (const print of prints) {
      const [x, y, w, h] = portrait ? print.tall : print.wide;
      expect(x + w).toBeLessThanOrEqual(cols);
      expect(y + h).toBeLessThanOrEqual(rows);
      for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) {
        expect(plateAt(i, j, portrait)).toBe(print);
        expect(plateStart((i + .5) / cols, (j + .5) / rows) + .115).toBeLessThan(.93);
        assigned.add(j * cols + i);
      }
    }
    expect(assigned.size).toBe(cols * rows);
  });

  test.each([[390, 844], [900, 900], [1440, 900]])('the camera sees the exact screen edges at %i by %i', (width, height) => {
    const camera = new PerspectiveCamera();
    positionCamera(camera, {
      width, height, progress: 1, dpr: 1, time: 0, material: 'lacquer', light: 'dawn', quality: 1, reduced: false,
    });
    for (const x of [-1, 1]) for (const z of [-1, 1]) {
      const corner = new Vector3(x * 5 * width / height, .38, z * 5).project(camera);
      expect(corner.x).toBeCloseTo(x, 6);
      expect(corner.y).toBeCloseTo(-z, 6);
    }
  });
});
