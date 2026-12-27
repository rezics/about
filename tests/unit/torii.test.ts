import { existsSync } from 'node:fs';
import { PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { kinds } from '../../src/content/kinds';
import { createFlight, gateAt, mileposts, trackX } from '../../src/railway/flight';
import { currentStop, nightAt, printArea, stationAt, stations, stops, visibility } from '../../src/railway/layout';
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

  test('the lens passes under the gate and keeps the light in frame through the climb', () => {
    const flight = createFlight();
    const at = (t: number) => flight.pose({ ...scene, progress: t / 7 });
    at(2);
    const before = flight.camera.matrixWorld.clone();
    let passed = false,
      lastS = 0;
    const previous = new Vector3();
    for (let i = 0; i <= 660; i++) {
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

  test('the same track runs through each station label after flattening', () => {
    const flight = createFlight();
    const { x, y, span } = printArea(width, height);
    flight.pose({ ...scene, progress: 3 / 7 });
    expect(flight.field.flatten).toBe(1);
    for (const [i, { s }] of mileposts.entries()) {
      const pin = new Vector3(trackX(s), 0, -s).project(flight.camera);
      const [east, north] = stations[i]!;
      expect(((1 + pin.x) * width) / 2).toBeCloseTo(x + (span * east) / 2, 3);
      expect(((1 - pin.y) * height) / 2).toBeCloseTo(y - (span * north) / 2, 3);
      if (i === 3) expect(flight.screen.distanceTo(pin)).toBeLessThan(1e-6);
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
