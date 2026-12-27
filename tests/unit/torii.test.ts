import { PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { kinds } from '../../src/content/kinds';
import { contrast } from '../../src/kit/color';
import { endView, indexZ, positionCamera } from '../../src/torii/camera';
import { prints } from '../../src/torii/mosaic';
import type { Frame } from '../../src/torii/types';

describe('the folding index', () => {
  test('each kind has one print with legible small type', () => {
    expect(prints.map(p => p.id).sort()).toEqual(kinds.map(k => k.id).sort());
    for (const print of prints) expect(contrast(print.ink, print.color), print.id).toBeGreaterThanOrEqual(4.5);
  });

  test.each([false, true])('each track belongs to exactly one link, portrait %s', portrait => {
    const [cols, rows] = portrait ? [12, 24] : [24, 16];
    const owners = Array<number>(cols * rows).fill(0);
    for (const print of prints) {
      const [x, y, w, h] = portrait ? print.tall : print.wide;
      expect(x + w).toBeLessThanOrEqual(cols);
      expect(y + h).toBeLessThanOrEqual(rows);
      for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) owners[j * cols + i]!++;
    }
    expect(new Set(owners)).toEqual(new Set([1]));
  });
});

describe.each([[390, 844], [900, 900], [1440, 900], [2560, 1080]])('passage at %i × %i', (width, height) => {
  const scene: Frame = {
    width, height, progress: 0, dpr: 1, time: 0, material: 'lacquer', light: 'dawn', quality: 1, reduced: false,
  };

  test('the camera actually crosses the opening, clears the lintel and returns on the same route', () => {
    const view = new PerspectiveCamera();
    const at = (progress: number) => positionCamera(view, { ...scene, progress });
    at(.25);
    expect(view.position.z).toBeCloseTo(0, 6);
    const crossing = view.matrixWorld.clone();
    const prev = new Vector3();
    at(0);
    expect(view.position.z).toBeGreaterThan(0);
    for (let i = 1; i <= 1000; i++) {
      prev.copy(view.position);
      at(i / 1000);
      expect(prev.distanceTo(view.position)).toBeLessThan(.31);
      expect(view.position.y).toBeGreaterThan(.1);
      if (Math.abs(view.position.z) < 1.4) {
        expect(Math.abs(view.position.x)).toBeLessThan(1.8);
        expect(view.position.y).toBeLessThan(2.6);
      }
      if (i > 250) expect(view.position.z).toBeLessThan(0);
    }
    at(.25);
    expect(view.matrixWorld.equals(crossing)).toBe(true);
  });

  test('the final 3D sheet and the HTML index fill the same viewport', () => {
    const camera = new PerspectiveCamera();
    positionCamera(camera, { ...scene, progress: 1 });
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      const corner = new Vector3(x * 5 * width / height, endView.y + y * 5, indexZ).project(camera);
      expect(corner.x).toBeCloseTo(x, 6);
      expect(corner.y).toBeCloseTo(y, 6);
    }
  });
});
