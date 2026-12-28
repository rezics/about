import { existsSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { kinds } from '../../src/content/kinds';
import { createFlight, gateAt, halfGauge, trackHeight, trackX } from '../../src/railway/flight';
import { artTime, bend, cameraTime, currentStop, linesAt, nightAt, stops, visibility } from '../../src/railway/layout';
import { createObservatory } from '../../src/railway/observatory';
import { Vector3 } from 'three';
import { contrast } from '../../src/kit/color';
import { covers, printOrigin } from '../../src/railway/spread';
import { bands } from '../../src/torii/mosaic';
import { subjects } from '../../src/kit/directory';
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

  test('the first seven covers open from separate points inside the viewport', () => {
    const opening = bands.slice(0, 3).flat();
    expect(opening).toHaveLength(covers);
    const positions = new Set();
    for (const i of opening.keys()) {
      const { x, y } = printOrigin(width, i);
      expect(Math.min(x, y, 1 - x, 1 - y)).toBeGreaterThan(0.09);
      positions.add([x, y].join(','));
    }
    expect(positions.size).toBe(7);
  });

  test('the camera crosses the gate opening and returns to the same sky', () => {
    const flight = createFlight();
    const at = (q: number) => flight.pose({ ...scene, progress: artTime(q) / 7 }, q);
    at(2);
    const before = flight.camera.matrixWorld.clone();
    let passed = false;
    const { camera } = flight;
    for (let i = 0; i <= 200; i++) {
      at(i / 200);
      if (i < 200 && Math.abs(camera.position.z + gateAt) < 0.45) {
        expect(camera.position.y).toBeGreaterThan(0);
        expect(camera.position.y).toBeLessThan(6);
        expect(Math.abs(camera.position.x)).toBeLessThan(2.5);
        passed = true;
      }
    }
    expect(passed).toBe(true);
    at(2);
    expect(flight.camera.matrixWorld.equals(before)).toBe(true);
  });

  test('the camera holds the bend as the rails disperse', () => {
    const { pose, camera, field } = createFlight();
    const at = (q: number) =>
      pose({ ...scene, progress: artTime(q) / 7, time: q * 8, pointer: { x: Math.cos(q), y: -q / 2, pressure: 1 } }, q);
    at(bend.release);
    expect(field.release).toBe(0);
    at(bend.hold);
    const lastView = camera.matrixWorld.clone();
    const lens = camera.projectionMatrix.clone();
    for (const q of [bend.hold, 1.78, 1.9, bend.clear, bend.hold]) {
      at(q);
      expect(camera.matrixWorld.equals(lastView)).toBe(true);
      expect(camera.projectionMatrix.equals(lens)).toBe(true);
      if (q === bend.clear) expect(field.release).toBe(1);
      else {
        expect(field.release).toBeGreaterThan(0);
        expect(field.release).toBeLessThan(1);
      }
    }
  });

  test('the camera approaches the small eyepiece from behind and looks up the tube', () => {
    const assembly = createObservatory(true);
    let part = assembly.next();
    while (!part.done) part = assembly.next();
    const scope = part.value;
    try {
      const { camera, aperture } = scope;
      scope.update(scene, 0, 1);
      const start = camera.matrixWorld.clone();
      let radius = aperture.z;
      for (const phase of [0.48, 0.55, 0.62, 0.72]) {
        scope.update(scene, phase, 1);
        const view = camera.getWorldDirection(new Vector3());
        expect(view.x).toBeGreaterThan(0);
        expect(view.y).toBeGreaterThan(0);
        expect(camera.position.dot(view)).toBeLessThan(0);
        expect(aperture.z).toBeGreaterThan(radius);
        radius = aperture.z;
      }
      // The lens must clear all four corners before its mask is removed.
      const dx = (Math.max(aperture.x, 1 - aperture.x) * width) / height;
      const dy = Math.max(aperture.y, 1 - aperture.y);
      expect(0.9 * radius).toBeGreaterThan(Math.hypot(dx, dy));
      scope.update(scene, 0, 1);
      expect(camera.matrixWorld.equals(start)).toBe(true);
    } finally {
      scope.dispose();
    }
  });

  test('the track spans the foreground underneath both lines of type', () => {
    const { pose, camera } = createFlight();
    for (const q of linesAt) {
      const eye = pose({ ...scene, progress: artTime(q) / 7 }, q);
      const at = (s: number, side = 0) => new Vector3(trackX(s) + side, trackHeight(s), -s).project(camera);
      // Sample just above the navigation bar, in normalized device coordinates.
      let s = eye + 0.1;
      while (at(s).y < -0.72 && s < eye + 10) s += 0.01;
      expect(at(s, -halfGauge).x).toBeLessThan(-0.54);
      expect(at(s, halfGauge).x).toBeGreaterThan(0.54);
      expect(Math.abs(at(eye + 13).x)).toBeLessThan(0.035);
      expect(at(eye + 13).y).toBeLessThan(-0.074);
    }
  });
});

test('each readable railway stop has a single matching marker and a contrasting sky', () => {
  let previous = 0;
  for (let n = 0; n <= 1000; n++) {
    const progress = n / 1000;
    const t = cameraTime(progress);
    expect(t).toBeGreaterThanOrEqual(previous);
    previous = t;
    const visible = visibility(t).flatMap(({ readable }, i) => (readable ? [i] : []));
    if (!visible.length) continue;
    const current = currentStop(progress);
    expect(visible, 'at ' + t).toEqual([current]);
    expect(nightAt(artTime(t)) > 0.5, 'at ' + t).toBe(current >= 1 && current <= 5);
  }
  for (const [i, stop] of stops.entries()) {
    expect(cameraTime(stop)).toBeCloseTo(i);
    expect(currentStop(stop)).toBe(i);
    if (i < stops.length - 1) expect(visibility(cameraTime(stop))[i]).toEqual({ ink: 1, readable: true });
  }
});
