import { existsSync } from 'node:fs';
import { PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { kinds } from '../../src/content/kinds';
import { currentStop, nightAt, stationAt, stops, visibility } from '../../src/railway/layout';
import { contrast } from '../../src/kit/color';
import { positionCamera } from '../../src/torii/camera';
import { bands, subjects } from '../../src/torii/mosaic';
import { readPage, telescope } from '../../src/torii/scene';
import type { Frame } from '../../src/torii/types';

test('the long spread has one illustrated destination per subject', () => {
  const links = bands.flat();
  expect(links.map((p) => p.id).sort()).toEqual(
    [...kinds.map((k) => k.id), ...Object.keys(subjects), 'developers'].sort(),
  );
  expect(new Set(links.map((p) => p.href)).size).toBe(links.length);
  for (const print of links) {
    expect(contrast(print.ink, print.color), print.id).toBeGreaterThanOrEqual(4.5);
    expect(existsSync('public' + print.src), print.id).toBe(true);
  }
});

describe.each([
  [390, 844],
  [900, 900],
  [1440, 900],
  [2560, 1080],
])('passage at %i × %i', (width, height) => {
  const scene: Frame = {
    width,
    height,
    progress: 0,
    dpr: 1,
    time: 0,
    quality: 1,
    pointer: { x: 0, y: 0, pressure: 0 },
  };

  test('the camera actually crosses the opening, clears the lintel and returns on the same route', () => {
    const view = new PerspectiveCamera();
    const at = (progress: number) => positionCamera(view, { ...scene, progress });
    at(0.198);
    expect(view.position.z).toBeCloseTo(0, 6);
    const crossing = view.matrixWorld.clone();
    const prev = new Vector3();
    at(0);
    expect(view.position.z).toBeGreaterThan(0);
    for (let i = 1; i <= 1000; i++) {
      prev.copy(view.position);
      at(i / 1000);
      expect(prev.distanceTo(view.position)).toBeLessThan(0.48);
      expect(view.position.y).toBeGreaterThan(0.1);
      if (Math.abs(view.position.z) < 1.4) {
        expect(Math.abs(view.position.x)).toBeLessThan(1.8);
        expect(view.position.y).toBeLessThan(2.6);
      }
      if (i > 198) expect(view.position.z).toBeLessThan(0);
    }
    at(0.198);
    expect(view.matrixWorld.equals(crossing)).toBe(true);
  });

  test('the glass starts on the two stars cut into the page', () => {
    const camera = new PerspectiveCamera();
    const progress = 0.584;
    readPage(camera, { ...scene, progress }, new Vector3());
    const { x, y, span } = telescope(width / height, progress);
    for (const k of [-1, 1]) {
      const star = new Vector3(0.085 + 0.885 * k, 2.7 - 0.35 * k, -2.032 + 0.013 * k).project(camera);
      const dx = ((0.5 + 0.5 * star.x - x) * width) / height - k * span * 0.225;
      const dy = 0.5 - 0.5 * star.y - y - k * span * 0.09;
      expect(Math.hypot(dx, dy)).toBeLessThan(0.018);
    }
  });
});

test('each readable railway stop has a single matching marker and a contrasting sky', () => {
  for (let n = 0; n <= 700; n++) {
    const t = n / 100;
    const visible = visibility(t).flatMap((opacity, i) => (opacity >= 0.5 ? [i] : []));
    if (!visible.length) continue;
    const current = currentStop(t / 7);
    expect(visible, 'at ' + t).toEqual([current]);
    expect(nightAt(t) > 0.5, 'at ' + t).toBe(current >= 2 && current <= 5);
  }
  for (const [i, stop] of stops.entries()) {
    expect(currentStop(stop)).toBe(i);
    if (i < stops.length - 1) expect(visibility(stop * 7)[i]).toBe(1);
  }
  // The last station must already be visible when navigating directly to the map.
  expect(stationAt(3)).toBeGreaterThan(2.8);
});
