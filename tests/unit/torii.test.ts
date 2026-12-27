import { existsSync } from 'node:fs';
import { PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { kinds } from '../../src/content/kinds';
import { createFlight, crest, gateAt, trackX } from '../../src/railway/flight';
import { artTime, bend, currentStop, journeyLength, nightAt, stops, visibility } from '../../src/railway/layout';
import { chartView, landmarks } from '../../src/railway/route';
import { contrast } from '../../src/kit/color';
import { positionCamera } from '../../src/torii/camera';
import { covers, printOrigin } from '../../src/railway/spread';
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

  test('the light recedes along the railway until it reaches the Milky Way', () => {
    const flight = createFlight();
    const at = (q: number) => flight.pose({ ...scene, progress: artTime(q) / 7 }, q);
    at(2);
    const before = flight.camera.matrixWorld.clone();
    let passed = false,
      lastS = 0;
    const previous = new Vector3();
    for (let i = 0; i <= 274; i++) {
      at(i / 200);
      const { camera, field, screen } = flight;
      expect(field.s).toBeGreaterThanOrEqual(lastS - 1e-9);
      lastS = field.s;
      expect(Math.max(Math.abs(screen.x), Math.abs(screen.y), Math.abs(screen.z))).toBeLessThan(1);
      if (i) expect(Math.hypot(screen.x - previous.x, screen.y - previous.y)).toBeLessThan(0.12);
      previous.copy(screen);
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

  test('the camera holds the bend while the lamp reaches the crest, then all the rails disperse', () => {
    const { pose, camera, field, screen } = createFlight();
    const at = (q: number) =>
      pose({ ...scene, progress: artTime(q) / 7, time: q * 8, pointer: { x: Math.cos(q), y: -q / 2, pressure: 1 } }, q);
    at(bend.hold);
    const lastView = camera.matrixWorld.clone();
    const lens = camera.projectionMatrix.clone();
    expect(field.s).toBeLessThan(crest);
    for (const q of [bend.arrival, bend.gone, 1.45, 1.59, bend.clear, bend.gone]) {
      at(q);
      expect(camera.matrixWorld.equals(lastView)).toBe(true);
      expect(camera.projectionMatrix.equals(lens)).toBe(true);
      expect(field.s).toBe(crest);
      const y = (1 - screen.y) / 2;
      expect(y).toBeGreaterThan(0.28);
      expect(y).toBeLessThan(width > height ? 0.32 : 0.45);
      if (q <= bend.gone) expect(field.release).toBe(0);
      else if (q === bend.clear) expect(field.release).toBe(1);
      else {
        expect(field.release).toBeGreaterThan(0);
        expect(field.release).toBeLessThan(1);
      }
    }
  });

  test('the map follows the same route from the first to the last pin', () => {
    for (const q of [3, 3.38, 3.93]) {
      const view = chartView(q, width, height);
      for (const [i, place] of landmarks.entries()) {
        const pin = view.project({ s: place.s, x: trackX(place.s) });
        expect(pin.x).toBeCloseTo(view.pins[i]!.x, 3);
        expect(pin.y).toBeCloseTo(view.pins[i]!.y, 3);
        if ((q === 3 && i === 0) || (q === 3.93 && i === landmarks.length - 1)) {
          expect(pin.x).toBeCloseTo(view.x, 3);
          expect(pin.y).toBeCloseTo(view.y, 3);
        }
      }
    }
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
  for (let n = 0; n <= journeyLength * 100; n++) {
    const t = n / 100;
    const visible = visibility(t).flatMap(({ readable }, i) => (readable ? [i] : []));
    if ((t >= 1 && t <= 2.4) || (t >= 2.63 && t <= 5.35) || (t >= 5.68 && t <= 7)) expect(visible).toHaveLength(1);
    if (!visible.length) continue;
    const current = currentStop(t / journeyLength);
    expect(visible, 'at ' + t).toEqual([current]);
    expect(nightAt(artTime(t)) > 0.5, 'at ' + t).toBe(current >= 1 && current <= 5);
  }
  for (const [i, stop] of stops.entries()) {
    expect(currentStop(stop)).toBe(i);
    if (i < stops.length - 1) expect(visibility(stop * journeyLength)[i]).toEqual({ ink: 1, readable: true });
  }
});
