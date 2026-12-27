import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  NormalBlending,
  PerspectiveCamera,
  Points,
  ShaderMaterial,
  Vector3,
} from 'three';
import { portrait as isPortrait, step } from '../torii/framing';
import { seedRandom } from './ink';
import type { Frame } from '../torii/types';

type P = [number, number, number];
const { PI, sin, cos } = Math;
const tau = 2 * PI;
const silver = 0,
  ice = 1,
  blue = 2,
  shadow = 3,
  gold = 4,
  copper = 5,
  honey = 6,
  pearl = 7;
const dialY = 7.5;
const dialZ = 15;
const spring = 8;
const halfSpan = 13.6;
const rise = 11.4;
const sides = [-1, 1];

// Surveyed in metres. Z increases along the line, from the approach to the far window.
function* survey(compact: boolean) {
  const capacity = compact ? 93000 : 231000;
  const positions = new Float32Array(capacity * 3);
  const marks = new Uint8Array(capacity * 4);
  const density = compact ? 0.369 : 1;
  let count = 0,
    part = 0;
  const random = seedRandom(80124);
  const fuzz = () => random() + random() - 1;

  // Pack each star into xyz and a four-byte mark. The first byte holds the palette index,
  // a two-bit brush (grain, bloom, flare or lantern), and its part of the scene.
  // Parts are shared ironwork (0), day and night hands (1 and 2), switches (3),
  // and lights following the right and left branches (4 and 5).
  // The remaining bytes hold light, diameter and phase.
  function point(x: number, y: number, z: number, ink: number, power: number, size: number, cut = 0) {
    const p = count * 3,
      i = count * 4;
    positions[p] = x;
    positions[p + 1] = y;
    positions[p + 2] = -z;
    marks[i] = ink + 8 * cut + 32 * part;
    marks[i + 1] = Math.min(255, power * 128);
    marks[i + 2] = Math.min(255, size * (cut ? 1 : 32));
    marks[i + 3] = random() * 256;
    count++;
  }
  function fleck(x: number, y: number, z: number, ink: number, power: number, size = 2.2, rough = 0.029) {
    point(
      x + rough * fuzz(),
      y + rough * fuzz(),
      z + rough * fuzz(),
      ink,
      power * (0.43 + random() * 0.9),
      size * (0.78 + 0.51 * random()),
    );
  }
  // Sample along the foreshortened length. Longitudinal beams take fewer grains
  // than the broadside bows. Never reseed or resample during a camera move.
  function line(a: P, b: P, ink: number, power: number, d = 1, size = 2.2, rough = 0.029) {
    const x = b[0] - a[0],
      y = b[1] - a[1],
      z = b[2] - a[2];
    const depth = Math.max(10, (a[2] + b[2]) * 0.5);
    const q = Math.min(1, 0.123 + Math.hypot(a[0] - 2, a[1] - 2.6) / depth);
    const n = Math.ceil((349 * d * density * Math.hypot(x, y, z * q)) / depth);
    for (let j = 0; j < n; j++) {
      const f = (j + random() * 0.89) / n;
      fleck(a[0] + x * f, a[1] + y * f, a[2] + z * f, ink, power, size, rough);
    }
  }
  function curve(at: (t: number) => P, n: number, ink: number, power: number, d = 1, size = 2.2, rough = 0.029) {
    let a = at(0);
    for (let k = 1; k <= n; k++) {
      const b = at(k / n);
      line(a, b, ink, power, d, size, rough);
      a = b;
    }
  }
  function hoop(x: number, y: number, z: number, r: number, ink: number, power: number, d = 1, size = 2.2) {
    curve((t) => [x + r * cos(t * tau), y + r * sin(t * tau), z], Math.ceil(12 + 32 * r), ink, power, d, size, 0.012);
  }
  function shine(x: number, y: number, z: number, ink: number, size: number, power = 1) {
    point(x, y, z, ink, 0.42 * power, size * 2.25, 1);
    point(x, y, z, ink, 1.12 * power, size, 2);
    point(x, y, z, ink === gold ? honey : silver, 1.1 * power, 3.8);
  }
  function beam(x: number, y: number, a: number, b: number, ink: number, power: number, d = 1, size = 2.2) {
    for (let z = a; z < b; z += 4) line([x, y, z], [x, y, Math.min(z + 4, b)], ink, power, d, size);
  }

  function* clockCase() {
    // Station clock in a rolled brass case. Model the drum as well as the
    // dial so that you can look up into its underside on departure.
    const cy = dialY,
      cz = dialZ;
    for (const [r, dz, ink, power] of [
      [2.2, 0.42, ice, 0.59],
      [2.23, 0.12, silver, 0.72],
      [2.2, -0.16, honey, 0.82],
      [2.14, -0.26, gold, 1.02],
      [2.07, -0.27, copper, 0.65],
      [1.99, -0.31, gold, 0.93],
      [1.95, -0.31, honey, 0.65],
      [1.63, -0.31, gold, 0.36],
    ] as const) {
      hoop(0, cy, cz + dz, r, ink, power, 1.62, 2.45);
      yield;
    }
    for (let i = 0; i < 120; i++) {
      const a = (tau * i) / 120,
        x = sin(a),
        y = cos(a);
      const dial = (r: number, t = 0, z = -0.33): P => [x * r + y * t, cy + y * r - x * t, cz + z];
      line(dial(2.21, 0, 0.4), dial(2.21, 0, -0.16), ice, 0.52, 0.98);
      point(...dial(2.1), honey, 0.86, i % 2 === 0 ? 3.8 : 2);
      if (i % 2 === 1) continue;
      point(...dial(2.05), copper, 0.12, 57, 1);
      line(dial(1.91), dial(1.81), pearl, 0.93, 1.8, 2.6, 0.012);
      point(...dial(1.28), gold, 0.72, 2.4);
      if (i % 10 !== 0) continue;
      for (const s of sides) {
        const tip = i % 30 === 0 ? 1.36 : 1.46;
        line(dial(1.88), dial(1.76, s * 0.047), honey, 1.22, 2.2, 3.1, 0.01);
        line(dial(1.76, s * 0.047), dial(tip), gold, 1.24, 2.2, 3.2, 0.01);
      }
      shine(...dial(2.19), gold, i % 30 === 0 ? 26 : 15, 0.92);
    }
    yield;
    // The same clock on both journeys, twenty minutes apart.
    for (const minutes of [0, 20]) {
      part = minutes === 0 ? 2 : 1;
      for (const hour of [true, false]) {
        const a = hour ? ((minutes - 60) * PI) / 360 : (minutes * PI) / 30;
        const hand = (r: number, t = 0): P => [r * sin(a) + t * cos(a), cy + r * cos(a) - t * sin(a), cz - 0.38];
        const end = hour ? 0.98 : 1.53;
        const pigment = hour ? gold : pearl;
        for (const s of sides) {
          const shoulder = hand(0.65 * end, s * (hour ? 0.073 : 0.035));
          line(hand(-0.18), shoulder, pigment, 1.24, 2.25, 2.9, 0.007);
          line(shoulder, hand(end), pigment, 1.21, 2.25, 2.75, 0.007);
        }
        line(hand(0), hand(end), honey, 0.98, 2, 3.1, 0.017);
        point(...hand(end * 0.6), gold, 0.32, 39, 1);
      }
    }
    part = 0;
    hoop(0, cy, cz - 0.41, 0.098, honey, 1, 1.7, 2.7);
    shine(0, cy, cz - 0.43, gold, 23);
    yield;
    for (let i = 0; i < 640 * density; i++) {
      const a = random() * tau;
      const r = 1.27 + random() * 0.62;
      const light = 0.13 + 0.14 * sin(2 * a) ** 2;
      fleck(r * sin(a), cy + r * cos(a), cz - 0.27, honey, light, 1.92);
    }
    for (const s of sides) {
      for (const x of [0.2, 1.45]) {
        for (const dx of [-0.025, 0.025])
          line([s * (x + dx), cy + 2, cz], [s * (x + dx), 18, cz], x === 0.2 ? gold : silver, 0.89, 1.44, 2.32, 0.011);
        for (const y of [cy + 2, cy + 2.14, cy + 2.69, cy + 4]) {
          line([s * (x - 0.075), y, cz], [s * (x + 0.075), y, cz], honey, 0.88, 1.5);
        }
      }
      // A pair of swept wings and little volutes tie the case to its chains.
      for (let k = 0; k < 6; k++) {
        curve(
          (t) => [
            s * (0.2 + (1.22 + k * 0.18) * t),
            cy + 2.2 + 0.085 * k + (0.26 + 0.12 * k) * t - (0.27 + 0.05 * k) * sin(t * PI),
            cz - 0.22,
          ],
          16,
          k === 5 ? pearl : honey,
          0.81,
          1.42,
          2.33,
          0.011,
        );
      }
      curve(
        (t) => {
          const a = t * tau * 1.28,
            r = 0.36 * (1 - 0.81 * t);
          return [s * (1.47 + r * sin(a)), cy + 1.92 - r * cos(a), cz - 0.18];
        },
        30,
        gold,
        0.84,
        1.4,
      );
      for (let k = 0; k < 8; k++) {
        const a = k * 0.125;
        const r = 2.28 + 0.14 * sin(a * PI);
        const ornament = (t: number): P => {
          const theta = PI * (0.21 + a * 0.12 + 0.058 * t);
          const reach = r + 0.111 * t;
          return [s * reach * sin(theta), cy + reach * cos(theta), cz - 0.193];
        };
        curve(ornament, 7, gold, 0.88, 1.45);
        point(...ornament(1), honey, 0.95, 3.4);
      }
      line([0, cy + 3.34, cz], [s * 0.19, cy + 2.82, cz], honey, 0.96, 1.5);
      line([0, cy - 2.58, cz], [s * 0.14, cy - 2.23, cz], ice, 1, 1.5);
    }
    hoop(0, cy + 2.75, cz, 0.22, gold, 0.96, 1.52);
    hoop(0, cy - 2.29, cz, 0.12, gold, 0.89, 1.5);
    shine(0, cy + 3.33, cz, gold, 38);
    shine(0, cy - 2.58, cz, gold, 22);
    yield;
  }

  function* roofGlass() {
    // The vaulted roof. Each truss is a hollow pair of bows with riveted webs between.
    const roof = (t: number, z: number, out = 0): P => [
      (halfSpan + out) * cos(t * PI),
      spring + (rise + out) * sin(t * PI),
      z,
    ];
    for (let z = 15; z <= 75; z += 12) {
      const front = z === 27;
      for (const [out, dz, ink, power] of [
        [0, 0.38, blue, 0.56],
        [0, -0.38, silver, 0.87],
        [-0.18, -0.38, ice, 0.55],
        [-1.32, 0.38, ice, 0.54],
        [-1.32, -0.38, silver, 0.95],
        [-1.48, -0.38, ice, 0.65],
      ] as const) {
        curve((t) => roof(t, z + dz, out), 86, ink, power, front ? 1.34 : 1, front ? 2.8 : 2.35);
        yield;
      }
      for (let i = 0; i < 36; i++) {
        const a = i / 36,
          b = (i + 1) / 36,
          c = (a + b) / 2;
        const inner = roof(c, z - 0.38, -1.32);
        line(roof(a, z - 0.38, -0.18), inner, ice, 0.82);
        line(inner, roof(b, z - 0.38, -0.18), ice, 0.85);
        line(roof(a, z - 0.38), roof(a, z - 0.38, -1.43), blue, 0.59);
        line(roof(a, z - 0.38, -1.34), roof(a, z + 0.38, -1.34), ice, 0.71);
        if (i % 3 === 0) {
          point(...roof(a, z - 0.38), pearl, 0.92, 4.4);
          point(...roof(a, z - 0.38, -1.42), silver, 1, 4.5);
          if (front) shine(...roof(a, z - 0.4, -1.47), ice, 22, 0.89);
        }
        const reflected = 0.5 + 0.45 * sin(i * 1.58 + z);
        point(...roof(c, z, -0.48), blue, 0.12 + 0.07 * reflected, 126, 1);
        if (i % 4 === 0) point(...roof(c, z, -0.59), blue, 0.115 + 0.06 * reflected, 217, 1);
        if (i % 9 === 8) yield;
      }
      // Smaller ribs divide each bay into four courses of leaded glass.
      for (const dz of [3, 6, 9]) {
        curve((t) => roof(t, z - dz, 0.14), 62, dz === 6 ? ice : blue, dz === 6 ? 0.73 : 0.57, 0.75);
        yield;
      }
    }
    for (let i = 0; i <= 36; i++) {
      const edge = i % 3 === 0;
      const [x, y] = roof(i / 36, 15, 0.14);
      beam(x, y, 9, 75, edge ? ice : blue, edge ? 0.79 : 0.57, edge ? 1.05 : 0.68, edge ? 2.5 : 2.1);
      if (edge) {
        const [u, v] = roof(i / 36, 15, -0.12);
        beam(u, v, 9, 75, blue, 0.57, 0.76);
      }
      if (i === 36) break;
      for (let n = 0; n < 494 * density; n++) {
        const t = random(),
          z = 11 + 61 * random() ** 1.61;
        const spread = (i + t) / 36;
        const bright = Math.max(0, cos(15 * spread - 0.082 * z)) ** 2;
        const [gx, gy] = roof(spread, z, 0.12);
        const v = (Math.floor(z / 3) + i) % 5 === 0 ? 0.86 : 0.54;
        fleck(gx, gy, z, bright > 0.73 ? ice : blue, v * (0.27 + 1.07 * bright), 2.45, 0.06);
      }
      yield;
    }
    // The high fanlight at the open end of the station.
    for (const r of [3.6, 4.1, 7.2, 7.6, 10.2, 11.1]) {
      curve((t) => roof(t, 75, r - rise), 60, ice, 0.68, 1.16);
    }
    for (let i = 0; i <= 36; i++) {
      line(roof(i / 36, 75, -7.7), roof(i / 36, 75, -1.3), i % 3 === 0 ? silver : ice, 0.67);
      if (i % 3 === 0) point(...roof(i / 36, 75, -1.78), honey, 0.89, 4);
    }
    for (const y of [7.36, 7.67, 8.05]) line([-13, y, 75], [13, y, 75], ice, 0.76, 1.4);
    yield;
  }

  function* fanlight() {
    // A breath of light at the threshold. The track keeps going after the platform ends.
    for (const s of sides) {
      for (let j = 0; j < 3; j++) {
        const x = s * (4.1 + 3.1 * j);
        for (const offset of [-0.24, 0.24]) line([x + offset, 0.67, 75], [x + offset, 7.55, 75], ice, 0.79, 1.2);
        curve((t) => [x + s * (1.57 + 1.32 * cos(t * PI)), 5.26 + 1.76 * sin(t * PI), 75], 24, ice, 0.83, 1.45);
        line([x - 0.54, 5.26, 75], [x + 0.54, 5.26, 75], silver, 0.83, 1.35);
      }
      for (let z = 75; z < 219; z += 2) {
        const u = step(75, 210, z),
          v = step(75, 210, z + 2);
        line(
          [s * 0.852 + u * 3, 0.18 + u * 2, z],
          [s * 0.852 + v * 3, 0.18 + v * 2, z + 2],
          ice,
          0.39 * (1 - u),
          1.79,
          2.44,
        );
      }
      point(2.8 * s, 4.3, 73, blue, 0.68, 252, 1);
      point(3.5 * s, 6, 71, ice, 0.43, 246, 1);
      point(2.8 * s, 1.16, 71, honey, 0.68, 211, 1);
    }
    for (let k = 0; k < 17; k++) {
      const a = (PI * k) / 16;
      const fan = (t: number): P => [5.8 * t * cos(a), 7.94 + 3.54 * t * sin(a), 74.98];
      line(fan(0.18), fan(1), ice, 0.93, 1.63);
      if (k % 2 === 0) shine(...fan(1), ice, 19, 0.87);
    }
    curve((t) => [1.43 * cos(t * PI), 7.94 + 1.11 * sin(t * PI), 75], 22, silver, 0.99, 1.74);
    for (let k = 0; k < 1650 * density; k++) {
      const a = PI * random(),
        r = 0.24 + 0.75 * random();
      fleck(12.6 * r * cos(a), 8 + 10.83 * r * sin(a), 75, ice, 0.65, 2.2);
    }
    yield;
  }

  function* gallery(s: number) {
    // Two-storey gallery, a clerestory above the station offices.
    const wall = s * halfSpan;
    for (const y of [0.72, 4.9, 5.36, 7.88, 8.1]) beam(wall, y, 4, 75, ice, 0.74);
    for (let z = 15; z <= 75; z += 12) {
      for (const x of [halfSpan, halfSpan - 0.45, halfSpan - 1.4]) {
        line([s * x, 8, z], [s * x, 0.67, z], ice, 0.78, 1.1, 2.6);
      }
      for (let j = 0; j < 4; j++) {
        const m = z - 1.5 - 3 * j;
        const glass = j % 2 === 0 ? shadow : gold;
        curve((t) => [wall, 3.6 + 1.16 * sin(t * PI), m + 1.17 * cos(t * PI)], 18, ice, 0.69);
        for (const dz of [-1.17, 0, 1.17]) {
          line([wall, 0.72, m + dz], [wall, 3.6, m + dz], ice, 0.66, 0.75);
          line([wall, 5.36, m + dz], [wall, 7.88, m + dz], ice, 0.77);
        }
        for (let k = 0; k < 151 * density; k++) {
          const h = random() * 2.8;
          fleck(wall, 0.77 + h, m + fuzz() * 1.17, glass, 0.37 + 0.43 * (1 - h / 3.5), 2.48);
        }
        point(wall, 2.8, m, glass, 0.22, 154, 1);
        if (glass === gold) {
          point(wall, 2, m, glass, 0.24, 107, 1);
          line([wall, 0.78, m - 1.17], [wall, 0.78, m + 1.17], honey, 0.68);
          line([wall, 2.86, m - 1.17], [wall, 2.86, m + 1.17], ice, 0.68);
          line([wall, 3.6, m - 1.17], [wall, 3.6, m + 1.17], ice, 0.72);
          for (let k = 1; k <= 5; k++) {
            line([wall, 3.6, m], [wall, 3.6 + 1.16 * sin((k * PI) / 6), m + 1.17 * cos((k * PI) / 6)], ice, 0.57, 0.75);
          }
        }
      }
      yield;
    }

    // The lower arcade has fluted cast iron columns with belled bases and moulded capitals.
    const post = s * 7.2;
    for (const y of [5, 5.24, 5.59]) beam(post, y, 3, 75, ice, 0.8, 1.12);
    for (let z = 15; z <= 75; z += 12) {
      for (let i = 0; i < 8; i++) {
        const a = (tau * i) / 8;
        const edge = (y: number, r: number): P => [post + cos(a) * r, y, z + sin(a) * r];
        line(edge(0.67, 0.31), edge(1.45, 0.25), ice, 0.77);
        line(edge(1.45, 0.21), edge(4.34, 0.15), i % 2 === 0 ? ice : blue, 0.79, 0.93);
        line(edge(4.34, 0.15), edge(5.02, 0.52), silver, 0.68);
      }
      for (const [y, r] of [
        [0.66, 0.39],
        [0.8, 0.36],
        [1.39, 0.31],
        [1.52, 0.27],
        [4.27, 0.25],
        [4.36, 0.26],
        [4.92, 0.58],
        [5.02, 0.58],
      ] as const) {
        curve((t) => [post + cos(t * tau) * r, y, z + sin(t * tau) * r], 13, ice, 0.82);
      }
      for (const side of sides) {
        curve(
          (t) => [post + side * (0.23 + 2.4 * (1 - cos((PI * t) / 2))), 2.78 + 2.21 * sin((PI * t) / 2), z],
          23,
          silver,
          0.84,
          1.15,
        );
        line([post + 0.24 * side, 3.36, z], [post + side * 1.72, 5, z], ice, 0.8, 0.88);
        hoop(post + side * 0.66, 4.6, z, 0.265, ice, 0.83);
        line([post, 5.27, z], [post + side * 2.86, 5.27, z], ice, 0.75);
        line([post, 5.6, z], [post + side * 2.86, 5.27, z], silver, 0.84);
      }
      if (z < 75) {
        for (const y of [4.84, 5.02]) {
          curve((t) => [post, y - 1.97 + 1.97 * sin(t * PI), z + 6 + 5.85 * cos(t * PI)], 32, ice, 0.87);
        }
        for (let j = 0; j < 12; j++) {
          line([post, 5, z + j], [post, 5.56, z + j + 0.5], blue, 0.68);
          line([post, 5.56, z + j + 0.5], [post, 5, z + j + 1], ice, 0.64);
        }
      }
      yield;
    }

    // Slatted benches catching stray lamplight.
    for (let z = 8; z < 62; z += 12) {
      const seat = s * 6.5;
      for (let i = 0; i < 7; i++) {
        const x = seat + s * (i < 3 ? 0.18 * i : 0.36 + (i - 3) * 0.04);
        const h = 1.09 + Math.max(0, i - 2) * 0.136;
        line([x, h, z], [x, h, z + 2.9], i === 6 ? honey : ice, 0.83, 1.15);
      }
      for (const dz of [0.12, 2.76]) {
        line([seat, 1.1, z + dz], [seat, 0.66, z + dz], ice, 0.82);
        line([seat + s * 0.53, 1.64, z + dz], [seat + s * 0.28, 0.66, z + dz], ice, 0.84);
        curve((t) => [seat + s * (0.22 + 0.24 * cos(t * PI)), 1.09 + 0.24 * sin(t * PI), z + dz], 14, ice, 0.87);
      }
    }
    yield;
    // Platform standards. Light is caught on the facets of glass and on wet paving.
    const x = s * 4.86;
    for (let z = 13.9; z <= 73; z += 11.6) {
      for (const side of sides) {
        const stave = (y: number, r: number): P => [x + side * r, y, z];
        line(stave(0.66, 0.128), stave(1.19, 0.083), ice, 0.89, 1.3);
        line(stave(0.8, 0.119), stave(1.65, 0.075), silver, 0.71, 1.25);
        curve(
          (t) => {
            const a = t * 1.66 * PI;
            const r = 0.153 * (1 - 0.74 * t);
            return [x + side * (0.194 - r * cos(a)), 3.37 + r * sin(a), z];
          },
          24,
          honey,
          0.87,
          1.5,
        );
        line(stave(3.32, 0.04), stave(3.75, 0.18), gold, 0.92, 1.3);
        line(stave(1.19, 0.045), stave(3.78, 0.034), silver, 0.81, 1.32);
        line(stave(3.74, 0.14), stave(4.21, 0.246), honey, 0.93, 1.48, 2.6);
        line(stave(4.21, 0.28), stave(4.44, 0), ice, 0.92, 1.6);
      }
      for (const [h, r] of [
        [0.71, 0.18],
        [1.16, 0.14],
        [3.67, 0.13],
        [3.75, 0.164],
        [4.21, 0.29],
        [4.27, 0.265],
      ] as const) {
        line([x - r, h, z], [x + r, h, z], honey, 0.92, 1.22);
      }
      line([x, 4.4, z], [x, 4.57, z], honey, 0.85);
      shine(x, 3.98, z, gold, 63, 1.13);
      point(x, 3.98, z, honey, 0.3, 36, 1);
      point(x, 3.98, z, copper, 0.16, 170, 1);
      point(x, 0.67, z, gold, 0.23, 135, 1);
      point(x, 0.77, z, gold, 0.11, 188, 1);
      point(x, 3.35, z, gold, 0.13, 181, 1);
      for (let j = 0; j < 188 * density; j++) {
        const h = random();
        fleck(x + fuzz() * (0.11 + h * 0.88), 3.77 - 3.09 * h, z + fuzz() * 0.14, gold, 0.37 * (1 - h), 2.52);
        fleck(x + fuzz() * 0.58, 0.667, z + fuzz() * 2.59, gold, 0.57, 2.66);
      }
      yield;
    }
  }

  function* rails() {
    // Stone copings, paving seams and the two exposed platform walls.
    for (const s of sides) {
      const edge = 4.12 * s;
      for (const h of [0.04, 0.46, 0.58, 0.67]) {
        beam(edge, h, -6, 75, h === 0.67 ? silver : ice, 0.83, 1.23, h === 0.67 ? 3 : 2.1);
      }
      beam(edge + 0.25 * s, 0.67, -6, 75, honey, 0.83, 1.32, 2.76);
      for (let j = 1; j <= 5; j++) beam(edge + j * s, 0.66, -6, 75, blue, 0.49, 0.55);
      yield;
      for (let i = -4; i < 46; i++) {
        const z = i * 1.6;
        line([edge, 0, z], [edge, 0.67, z], ice, 0.55, 0.69);
        line([edge, 0.67, z], [edge + 6 * s, 0.67, z], blue, 0.49, 0.48);
        for (let j = 0; j < 84 * density; j++) {
          const t = random();
          fleck(edge + 6 * s * random() ** 2, 0.665, z + 1.6 * t, ice, 0.41);
          fleck(edge, 0.09 + 0.38 * random(), z + 1.6 * t, blue, 0.48);
        }
        if (i % 8 === 0) yield;
      }
    }
    // Ballast, oak sleepers and their fastenings. The switches fork towards the viewer.
    for (let i = -8; i <= 99; i++) {
      const z = 0.65 * i;
      const d = 0.32 + 0.69 * (1 - step(6, 30, z)) - 0.21 * step(31, 67, z);
      for (const dz of [-0.107, 0.107]) line([-1.43, 0.01, z + dz], [1.43, 0.01, z + dz], ice, 0.72, d, 2.44);
      for (const s of sides) {
        line([0.71 * s, 0.04, z], [1.02 * s, 0.04, z], ice, 0.82, d, 2.68);
        point(1.01 * s, 0.037, z, silver, 0.87, 3.42);
      }
      for (let j = 0; j < 108 * density * d; j++) {
        fleck(4.12 * fuzz(), -0.055, z + 0.65 * random(), blue, 0.48, 2.32);
      }
      if (i % 8 === 0) yield;
    }
    for (const fork of [-1, 1, 0]) {
      part = fork === 0 ? 0 : 3;
      const offset = (z: number) => 2.39 * fork * (1 - step(2, 19, z) + step(29, 52, z));
      for (let j = -6; j < 75; j++) {
        if (fork !== 0 && j >= 19 && j < 29) continue;
        const x = offset(j),
          u = offset(j + 1);
        for (const s of sides) {
          const top = fork === 0 ? pearl : fork > 0 ? copper : blue;
          const a = x + s * 0.852,
            b = u + s * 0.852;
          line([a, 0.18, j], [b, 0.18, j + 1], top, 0.96, 2.08, 3.22, 0.021);
          line([a + s * 0.082, 0.18, j], [b + s * 0.082, 0.18, j + 1], silver, 0.87, 1.24, 2.31);
          line([a, 0.048, j], [b, 0.048, j + 1], ice, 0.66, 1.08, 2.24);
          if (fork === 0) {
            if (j < 38) point(a, 0.18, j, gold, 0.09, 37, 1);
            if (j % 4 === 0 && j < 39) shine(a, 0.18, j, honey, 17, 0.86);
          }
        }
        if (fork !== 0 && j < 45) {
          const amount = Math.abs(x) * 0.31;
          line([x - 1.24, 0.015, j], [x + 1.24, 0.015, j], blue, amount, 0.74);
          line([x - 1.24, 0.015, j + 0.5], [x + 1.24, 0.015, j + 0.5], blue, amount, 0.74);
        }
        if (j % 7 === 0) yield;
      }
      if (fork === 0) continue;
      part = fork === 1 ? 4 : 5;
      for (let i = 0; i < 3; i++) {
        const z = (fork === 1 ? 6.84 : 10.2) + 16 * i,
          h = 1.24 + i * 0.21;
        const ink = i === 1 ? gold : copper;
        point(0, h, z, ink, 0.47, 67, 1);
        point(0, h, z, ink, 1.32, 43, 3);
        for (let k = 0; k < 82 * density; k++) {
          fleck(0, h + fuzz() * 0.11, z + fuzz() * 0.16, k % 4 === 0 ? gold : ink, 0.74, 2.3, 0.09);
        }
      }
    }
  }

  yield* clockCase();
  yield* roofGlass();
  yield* fanlight();
  for (const side of sides) yield* gallery(side);
  yield* rails();

  if (count > capacity) throw new Error('Point budget exceeded ' + count);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions.subarray(0, count * 3), 3));
  geometry.setAttribute('mark', new BufferAttribute(marks.subarray(0, count * 4), 4));
  return geometry;
}

// sRGB values in palette-index order, from the four shades of iron to brass and enamel.
// prettier-ignore
const night=new Float32Array([
  .72,.896,1,   .333,.626,1,  .19,.396,.88, .094,.26,.61,
  1,.58,.19,   1,.32,.075, 1,.82,.5,   1,.967,.82,
]);
// prettier-ignore
const day=new Float32Array([
  .028,.099,.223, .039,.167,.38, .085,.28,.56, .23,.46,.72,
  .864,.467,.043, .84,.127,.063, .735,.282,.055, .024,.059,.143,
]);

const vertexShader = /* glsl */ `
  attribute vec4 mark;
  uniform vec3 palette[8],clock,guide;
  uniform float opacity,phase,returning,portrait,time,scale;
  varying vec4 colour;
  varying float cut;
  void main(){
    float ink=mod(mark.x,8.);
    cut=mod(floor(mark.x*.125),4.);
    float part=floor(mark.x/32.);
    float strength=mark.y/128.;
    vec3 p=position;
    if(part>3.5){
      float z=-p.z+phase*10.;
      p.x+=(part<4.5 ? 1. : -1.)*2.39*(1.-smoothstep(2.,19.,z)+smoothstep(29.,52.,z));
      p.y+=.042*sin(time*1.7-position.z);
      p.z=-z;
    }
    // The switch lights from its shared throat towards both exits.
    if(part>2.5) {
      float reach=abs(p.z+22.)*.013;
      strength*=returning*smoothstep(-.49,-.25,phase-reach);
    }
    if(part==1.) strength*=returning;
    if(part==2.) strength*=1.-returning;
    vec4 view=modelViewMatrix*vec4(p,1.);
    float d=-view.z;
    gl_Position=projectionMatrix*view;
    vec2 screen=gl_Position.xy/max(d,.01)*vec2(.5,-.5)+.5;
    // Obscure girders and windows through the dial, including on the oblique approach.
    if(p.z<clock.z-.49 && cameraPosition.z>clock.z) {
      vec3 ray=p-cameraPosition;
      vec2 contact=cameraPosition.xy+ray.xy*((clock.z-cameraPosition.z)/ray.z);
      strength*=smoothstep(2.19,2.43,length(contact-clock.xy));
    }
    float right=smoothstep(.474,.647,screen.x)*smoothstep(.05,.265,screen.y)*(1.-smoothstep(.715,.96,screen.y));
    float top=1.-smoothstep(.343,.465,screen.y);
    strength*=1.-.953*mix(right,top,portrait)*(1.-smoothstep(.30,.478,phase));
    strength*=1.-.64*smoothstep(.825,.984,screen.y);
    strength*=.975-.76*smoothstep(26.,81.,d);
    // The eastern arcade is in shade behind its lamps.
    if(ink<=3.&&p.x>2.)strength*=.68+.32*smoothstep(5.,7.,p.y);
    if(p.y<5.6 && p.z>-74.9) {
      float haze=smoothstep(8.,62.,d);
      strength*=1.-.62*haze*(1.-smoothstep(4.4,5.6,p.y));
      if(p.y<.85)strength*=1.-.71*haze;
    }
    if(p.z< -74.9&&p.y>.62)strength*=1.56;
    float f=mark.w/255.;
    float flicker=.9+.12*sin(time*(.96+f)+f*43.);
    float perspective=clamp(sqrt(19./max(d,1.)),.61,1.72);
    float size=mark.z*scale;
    if(cut<.5){
      size*=.03125*(.25+.75*perspective);
      float width=max(1.74,size);
      strength*=pow(size/width,1.47);
      gl_PointSize=width;
    } else {
      gl_PointSize=min(252.,size*perspective*(1.-.43*smoothstep(14.,66.,d)));
      if(p.z< -70.&&p.y<6.&&cut==1.)gl_PointSize=min(252.,size);
      if(returning>.5&&cut==1.)strength*=.21;
    }
    vec3 paint=palette[int(ink)];
    if(part==3.){
      float wave=abs(p.z+22.)*.013-phase;
      float light=smoothstep(.12,.25,wave)*(1.-smoothstep(.25,.41,wave));
      paint=mix(paint,palette[4],light*.69);
      strength*=1.+light*.73;
    }
    if(p.y<.5&&abs(p.x)<3.){
      float glow=(1.-smoothstep(.65,2.3,abs(p.x-guide.x)))*(1.-smoothstep(.35,2.45,abs(p.z-guide.z)));
      paint=mix(paint,mix(vec3(1.,.6,.187),vec3(.92,.21,.07),returning),glow*.76);
      strength*=1.+glow*.37;
    }
    colour=vec4(paint,strength*opacity*flicker);
    if(d<.14||strength<.006)gl_Position=vec4(2.,2.,2.,1.);
  }
`;
const fragmentShader = /* glsl */ `
  varying vec4 colour;
  varying float cut;
  void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float r=dot(p,p);
    float a=1.-smoothstep(.024,1.,r);
    if(cut>1.5){
      float ray=exp(-58.*min(p.x,p.y))*max(0.,1.-r);
      a=exp(-63.*r)+ray+.21*exp(-6.*r);
    }else if(cut>.5){
      a=exp(-6.*r)*max(0.,1.-r);
    }
    vec3 hue=colour.rgb;
    if(cut>2.5)hue=mix(hue,vec3(1.,.98,.69),exp(-289.*r));
    gl_FragColor=vec4(hue,min(1.,a*colour.a));
  }
`;

export function* createHall(compact: boolean) {
  const geometry = yield* survey(compact);
  const root = new Group();
  const camera = new PerspectiveCamera(51, 1, 0.14, 255);
  const uniforms = {
    palette: { value: night },
    clock: { value: new Vector3(0, dialY, -dialZ) },
    guide: { value: new Vector3() },
    opacity: { value: 1 },
    phase: { value: 0 },
    returning: { value: 0 },
    portrait: { value: 0 },
    time: { value: 0 },
    scale: { value: 1 },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  root.add(points);
  const guide = new Vector3();
  const clock = { x: 0, y: 0, radius: 0 };
  return {
    root,
    clock,
    camera,
    update(frame: Frame, phase: number, opacity: number, returning: boolean) {
      const { width, height, dpr, time } = frame;
      const aspect = width / height;
      const portrait = isPortrait(aspect);
      const arrive = 1 - step(-0.8, 0, phase),
        leave = step(0.1, 0.74, phase);
      const z = phase * 6.5 - 6.4 * arrive + 25 * leave;
      const x =
        (portrait ? 1.29 : Math.min(3.25, 1.657 * aspect)) * (1 + 0.46 * arrive) * (1 - step(0.09, 0.505, phase));
      const y = 2.68 - 0.46 * arrive - 0.74 * leave;
      camera.position.set(x, y, -z);
      // A shift lens keeps the iron piers vertical as we move between the platforms.
      // On the first approach the dial takes the place of the book's compass.
      const match = returning ? 0 : 1 - step(-0.55, -0.215, phase);
      const focal = (portrait ? Math.min(0.627, 1.04 * aspect) : 0.97) * (1 + 0.43 * match);
      camera.fov = (360 / PI) * Math.atan(0.5 / focal);
      const depth = Math.max(0.1, dialZ - 0.31 - z);
      const dx = (x * focal) / (depth * aspect),
        dy = ((dialY - y) * focal) / depth;
      const centreX = ((portrait ? 0.579 : 0.424) + 0.067 * leave) * (1 - match) + (0.5 + dx) * match;
      const centreY =
        ((portrait ? 0.731 : 0.655) - 0.108 * leave) * (1 - match) + ((portrait ? 0.622 : 0.416) + dy) * match;
      clock.x = centreX - dx;
      clock.y = centreY - dy;
      clock.radius = (focal * 2.2) / depth;
      camera.setViewOffset(width, height, (0.5 - centreX) * width, (0.5 - centreY) * height, width, height);
      camera.updateMatrixWorld();
      points.visible = opacity > 0;
      material.blending = returning ? NormalBlending : AdditiveBlending;
      uniforms.palette.value = returning ? day : night;
      uniforms.opacity.value = opacity;
      uniforms.time.value = time;
      uniforms.phase.value = phase;
      uniforms.returning.value = returning ? 1 : 0;
      uniforms.portrait.value = portrait ? 1 : 0;
      uniforms.scale.value = dpr * Math.sqrt((height * focal) / 895) * (compact ? 1.24 : 1.09);
      // Follow the inside edge of the nearer rail, then lift as we pass under the clock.
      uniforms.guide.value.set(0.207 * x, 0.81 + 1.42 * leave, -z - 12.5 - 4 * phase - 10 * leave);
      guide.copy(uniforms.guide.value).project(camera);
      return { x: guide.x * 0.5 + 0.5, y: 0.5 - guide.y * 0.5 };
    },
    dispose() {
      material.dispose();
      geometry.dispose();
    },
  };
}
