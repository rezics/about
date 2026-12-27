import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  ShaderMaterial,
  Sphere,
  Vector3,
  Vector4,
} from 'three';
import { portrait as isPortrait } from '../torii/framing';
import { seedRandom } from './ink';
import type { Frame } from '../torii/types';

const { sin, cos, PI } = Math;
const ice = 0xe2f4ff;
const silver = 0x91c8ff;
const glass = 0x498dee;
const indigo = 0x265cbb;
const pearl = 0xffe6a6;
const gold = 0xff9439;
const copper = 0xff681f;

// Build straight bays in arc length, then wrap the marks onto the inner face
// of the rotunda. The book itself is drawn in its own Cartesian coordinates.
function stipples(compact: boolean, budget: number, radius = 0, centre = 0, slope = 0) {
  const density = compact ? 0.322 : 1;
  const capacity = Math.ceil(budget * density);
  const positions = new Float32Array(capacity * 3);
  const colours = new Uint8Array(capacity * 4);
  const stroke = new Uint8Array(capacity * 4);
  const random = seedRandom(54273);
  const noise = () => random() + random() - 1;
  let count = 0;

  // Occlude the shelves behind each spine and its top page with two
  // depth-only quads. Both use the same arc mapping as the marks below.
  const boards: number[] = [];
  function depthBlock(
    left: number,
    right: number,
    bottom: number,
    top: number,
    lean: number,
    front: number,
    back: number,
  ) {
    const put = (x: number, y: number, z: number) => {
      boards.push((radius - z) * sin(x / radius), y + x * slope, centre - (radius - z) * cos(x / radius));
    };
    put(left, bottom, front);
    put(right, bottom, front);
    put(left + lean, top, front);
    put(right, bottom, front);
    put(right + lean, top, front);
    put(left + lean, top, front);
    put(left + lean, top, front);
    put(right + lean, top, front);
    put(right + lean, top, back);
    put(left + lean, top, front);
    put(right + lean, top, back);
    put(left + lean, top, back);
  }
  function blockers() {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(boards), 3));
    return geometry;
  }

  // Store diameter, brush, twinkle phase and ribbon weight in four bytes.
  // Large flares and halos use whole pixels, ink and dust use 1/32 px.
  function point(x: number, y: number, z: number, ink: number, light: number, size: number, brush = 0, swing = 0) {
    if (radius) {
      const edge = ease((Math.abs(x / radius) - 1.039) / 0.34);
      if (edge > 0.99) return;
      const scatter = edge * edge * 113;
      if (scatter > 0) {
        x += scatter * noise();
        y += scatter * noise();
        z += scatter * noise();
      }
      light *= 1 - 0.94 * edge;
    }
    const i = count * 3;
    const j = count * 4;
    positions[i] = radius ? (radius - z) * sin(x / radius) : x;
    positions[i + 1] = y + slope * x;
    positions[i + 2] = radius ? centre - (radius - z) * cos(x / radius) : z;
    colours[j] = ink >> 16;
    colours[j + 1] = ink >> 8;
    colours[j + 2] = ink;
    colours[j + 3] = Math.min(255, light * 140);
    stroke[j] = size * (brush === 0 || brush === 3 ? 32 : 1);
    stroke[j + 1] = brush;
    stroke[j + 2] = random() * 256;
    stroke[j + 3] = swing * 255;
    count++;
  }

  function dot(x: number, y: number, z: number, ink: number, light: number, size = 2.1, swing = 0) {
    const grit = random();
    const jitter = radius ? 1.13 : 0.69;
    point(
      x + jitter * noise(),
      y + jitter * noise(),
      z + jitter * noise(),
      ink,
      light * (0.36 + 0.98 * grit),
      size * (0.81 + 0.43 * grit),
      0,
      swing,
    );
  }

  function line(
    x: number,
    y: number,
    z: number,
    u: number,
    v: number,
    w: number,
    ink: number,
    light: number,
    fill = 0.61,
    size = 2.2,
  ) {
    const n = Math.ceil(Math.hypot(u - x, v - y, w - z) * fill * density);
    for (let i = 0; i < n; i++) {
      const t = (i + random() * 0.78) / n;
      dot(x + (u - x) * t, y + (v - y) * t, z + (w - z) * t, ink, light, size);
    }
  }

  function star(x: number, y: number, z: number, size: number, tint = gold) {
    point(x, y, z, tint, 0.27, size * 3, 1);
    point(x, y, z, tint, 1.38, size, 2);
    point(x, y, z, tint === gold ? pearl : ice, 1.2, 3.2);
  }

  function geometry() {
    const result = new BufferGeometry();
    if (count > capacity) throw new Error(`Library needs ${count} marks`);
    result.setAttribute('position', new BufferAttribute(positions.subarray(0, count * 3), 3));
    result.setAttribute('ink', new BufferAttribute(colours.subarray(0, count * 4), 4, true));
    result.setAttribute('stroke', new BufferAttribute(stroke.subarray(0, count * 4), 4));
    // The maximum height, rib depth and scatter fit inside 780 units of
    // each ring. Avoid a full scan of this cloud on its first visible frame.
    result.boundingSphere = new Sphere(new Vector3(0, 0, centre), radius + 780);
    return result;
  }
  return { density, random, noise, line, dot, point, star, geometry, depthBlock, blockers };
}

type Pen = ReturnType<typeof stipples>;

// Spines face the central well. Expose the paper along the head of the
// foreground volumes, and round the gilded bands over each leather back.
function* row(
  pen: Pen,
  seed: number,
  start: number,
  end: number,
  y: number,
  height: number,
  width: number,
  light: number,
  near = false,
) {
  const { dot, line, point, density, random, noise } = pen;
  const pick = seedRandom(seed);
  const fill = near ? 0.61 : 0.202;
  let x = start;
  while (x < end - width * 0.4) {
    const w = Math.min(end - x, width * (0.54 + pick() * 1.04));
    const h = height * (0.61 + 0.39 * pick());
    const z = (near ? 16 : 7) * pick();
    const slip = pick() > 0.84 ? -0.27 * h * pick() : 0;
    const l = x - slip;
    const r = l + w - (near ? 2 : 1.4);
    const top = y + h;
    const tone = 0.29 + 0.8 * pick();
    const a = light * tone;
    const tint = pick() < 0.21 ? silver : pick() < 0.62 ? glass : indigo;
    const edge = pick() > 0.73 ? ice : silver;
    const foil = pick() > (near ? 0.74 : 0.9) ? gold : edge;
    const bands = pick() < 0.4 ? [0.07, 0.22, 0.78, 0.94] : [0.09, 0.88];
    line(l, y, z, l + slip, top, z, edge, a * 1.08, fill, 2.38);
    line(r, y, z, r + slip, top, z, tint, a * 0.9, fill);
    line(l + slip, top, z, r + slip, top, z, ice, a * 1.18, fill, 2.5);
    for (const v of bands) {
      const n = Math.ceil(w * fill * density);
      for (let j = 0; j < n; j++) {
        const u = (j + 0.74 * random()) / n;
        dot(l + (r - l) * u + slip * v, y + h * v, z + (near ? 5 : 2) * sin(PI * u), foil, a * (1.5 - 0.6 * u), 2.35);
      }
    }
    const grains = (near ? 0.074 : 0.0125) * w * h * density;
    for (let j = 0; j < grains; j++) {
      const u = random();
      const v = random();
      dot(l + (r - l) * u + slip * v, y + v * h, z + 3 * sin(PI * u), tint, a * (0.22 + 0.59 * (1 - u)), 2.46);
    }
    if (near) {
      const depth = 0.5 * h;
      pen.depthBlock(l, r, y, top - 2, slip, z - 3, z - depth);
      for (const side of [l + slip, r + slip]) {
        line(side, top, z, side, top, z - depth, edge, a * 0.74, fill);
      }
      line(l + slip, top, z - depth, r + slip, top, z - depth, tint, a * 0.67, fill);
      for (let j = 0; j < w * depth * 0.064 * density; j++) {
        dot(l + slip + (r - l) * random(), top + noise(), z - depth * random(), edge, a * 0.48);
      }
      if (w > 24) {
        const centre = (l + r + slip) * 0.5;
        const mid = y + h * 0.5;
        for (const s of [-1, 1]) {
          for (const t of [-1, 1]) {
            line(centre + s * w * 0.22, mid, z + 4, centre, mid + t * w * 0.4, z + 4, foil, a, 0.53);
          }
        }
        point(centre, mid, z + 5, foil, a * 1.2, 3.5);
      }
      point(l, top, z + 1, glass, a * 0.154, 93, 1);
      if (tone > 0.82 && w > 22) pen.star(l + slip, top, z + 2, 17, foil);
      yield;
    }
    x = r + (near ? 2 : 1.4);
  }
}

function* rotunda(compact: boolean) {
  const pen = stipples(compact, 123000, 720, 26, -0.095);
  const { density, line, point, dot, star, random } = pen;
  const span = 181;
  yield;
  for (let i = -5; i <= 5; i++) {
    const x = i * span;
    const l = x - 90.5;
    const r = x + 90.5;
    // A dimmer ring of stacks beyond the pillars.
    for (let j = -1; j < 5; j++) {
      const base = -471 + 91 * j;
      yield* row(pen, 3605 + i * 57 + j, l + 8, r - 8, base, 83, 21, 0.79);
      line(l, base - 2, 17, r, base - 2, 17, silver, 0.56, 0.58);
      line(l, base - 8, 17, r, base - 8, 17, glass, 0.52, 0.48);
      yield;
    }
    for (let j = 0; j < 3; j++) {
      const base = 38 + 78 * j;
      yield* row(pen, 8955 + i * 57 + j, l + 8, r - 8, base, 71, 18, 0.7);
      line(l, base - 3, 17, r, base - 3, 17, silver, 0.51, 0.52);
      yield;
    }
    // Ribbed arches and carved capitals around an open clerestory.
    for (const radius of [77, 84, 90, 29]) {
      const n = Math.ceil((radius === 29 ? 102 : 297) * density);
      for (let j = 0; j < n; j++) {
        const a = PI * ((j + random() * 0.7) / n);
        dot(
          x + radius * cos(a),
          274 + radius * 1.53 * sin(a),
          radius === 29 ? 9 : radius - 49,
          radius === 84 ? glass : ice,
          radius === 90 ? 0.93 : 0.67,
          2.4,
        );
      }
    }
    // Narrow panes radiate out from each lantern.
    for (let j = 1; j < 10; j++) {
      const a = (PI * j) / 10;
      const u = cos(a);
      const v = sin(a);
      line(x + u * 30, 274 + 40 * v, 9, x + u * 77, 274 + 117 * v, 9, glass, 0.59, 0.45);
      point(x + u * 77, 274 + 117 * v, 9, ice, 0.77, 2.9);
    }
    for (const offset of [-7, 0, 7]) {
      line(l + offset, 32, 34, l + offset, 274, 34, offset ? silver : ice, 0.84);
      line(l + offset, -480, 24, l + offset, -23, 24, glass, 0.73, 0.37);
    }
    for (const y of [27, 34, 52, 256, 265, 274]) {
      line(l - 14, y, 39, l + 14, y, 39, ice, 0.84);
    }
    yield;
    for (const y of [-21, -13, 3, 8, 16, 56, 63]) {
      line(l, y, 117, r, y, 117, y === 8 ? ice : silver, 0.8, 0.61, y === 8 ? 2.8 : 2);
    }
    for (let j = 0; j < 12; j++) {
      const u = l + (span * j) / 12;
      line(u, 16, 117, u, 56, 117, silver, 0.72, 0.46);
      point(u, 58, 117, ice, 0.77, 3.4);
    }
    line(l, -474, 24, r, -474, 24, silver, 0.65);
    line(l, -478, 38, r, -478, 38, silver, 0.54);
    for (let j = 0; j < 8; j++) {
      const u = l + (j * span) / 8;
      line(u, 9, 113, u, 9, 16, glass, 0.44, 0.4);
    }
    for (const s of [-1, 1]) {
      line(l + s * 6, -21, 117, l + s * 37, -80, 42, silver, 0.64);
    }
    // A pendant lamp descends from the crown of every other arch.
    if (i % 2 === 0) {
      line(x, 395, 27, x, 334, 27, silver, 0.68);
      for (const s of [-1, 1]) {
        line(x, 334, 27, x + s * 12, 322, 27, pearl, 1.1);
        line(x + s * 12, 322, 27, x + s * 8, 297, 27, pearl, 1.1);
        line(x + s * 8, 297, 27, x, 288, 27, gold, 1);
      }
      star(x, 310, 27, 49);
      point(x, 300, 24, copper, 0.21, 187, 1);
      for (let k = 0; k < 298 * density; k++) {
        const u = random();
        const dx = (random() - 0.5) * (14 + u * 79);
        dot(x + dx, 309 - u * 205, 28, k % 3 ? gold : pearl, (1 - u) * 0.61, 2.45);
      }
    }
    point(l, 274, 35, glass, 0.21, 158, 1);
    point(x, 126, 35, glass, 0.156, 227, 1);
    point(l, 9, 118, glass, 0.22, 162, 1);
    point(x, -107, 32, glass, 0.15, 220, 1);
    point(l, -211, 32, glass, 0.15, 230, 1);
    point(x, -399, 32, indigo, 0.2, 250, 1);
    if (i % 2) star(l, 58, 117, 33, silver);
    for (let j = 0; j < 529 * density; j++) {
      const z = 41 + random() * 101;
      const y = -128 + 264 * (random() + random() - 1);
      const u = l + span * random();
      dot(u, y, z, j % 13 ? silver : pearl, random() * 0.34, 2.31);
    }
    yield;
  }
  // The rolling ladder reaches from the lower walkway to the gallery.
  for (const side of [-1, 1]) {
    for (const dx of [-4, 4]) {
      const start = 505 + side * 57 + dx;
      const end = 544 + side * 41 + dx;
      line(start, -492, 222, end, 72, 113, dx === -4 ? ice : glass, 0.89, 0.68);
    }
    point(544 + side * 41, 72, 113, gold, 0.97, 4);
    point(505 + side * 57, -492, 222, silver, 1.1, 5.1);
  }
  for (let j = 0; j < 14; j++) {
    const t = (j + 0.5) / 14;
    const x = 505 + t * 39;
    const w = 57 - t * 16;
    const y = -492 + t * 564;
    const z = 222 - t * 109;
    line(x - w, y, z, x + w, y, z, ice, 0.98, 0.75);
    line(x - w, y - 5, z, x + w, y - 5, z, silver, 0.65, 0.52);
  }
  return pen.geometry();
}

function* shelves(compact: boolean) {
  const pen = stipples(compact, 46000, 465, 339, 0.091);
  const { line, point, dot, density, noise, random } = pen;
  for (let i = -3; i < 3; i++) {
    const x = i * 197;
    // Leave the last slot on the left clear for the moving volume.
    const end = i === -1 ? -33 : x + 197;
    yield* row(pen, 39 + i * 511, x, end, -405, 188, 34, 0.85, true);
    for (const y of [-405, -411, -422, -437, -443]) {
      line(x, y, 38, x + 197, y, 38, y === -411 ? ice : silver, 0.87, 0.84, y === -411 ? 3.2 : 2.35);
    }
    for (let j = 0; j < 12; j++) {
      const u = x + (j * 197) / 12;
      line(u, -422, 38, u + 8, -437, 38, glass, 0.69, 0.6);
      point(u, -411, 39, ice, 1.18, 3);
    }
    if (i % 2) pen.star(x + 90, -411, 39, 36, silver);
    point(x + 89, -372, 44, glass, 0.124, 208, 1);
    for (let j = 0; j < 907 * density; j++) {
      const u = x + random() * 197;
      const y = -410 + noise() * 39;
      dot(u, y, 21 + noise() * 21, silver, 0.29, 2.6);
    }
    yield;
  }
  return { spines: pen.geometry(), pages: pen.blockers() };
}

// The two boards, paper block and rounded backing share a single hinge.
function* binding(compact: boolean) {
  const pen = stipples(compact, 47400);
  const { point, dot, density, star, line, random, noise } = pen;
  for (const z of [-32, 32]) {
    for (const s of [-1, 1]) {
      const y = 168 * s;
      line(-103, y, z, 122, y, z, pearl, 1.16, 1.08, 2.54);
      line(-103, y, z * 0.86, 122, y, z * 0.86, gold, 0.74, 0.91, 2);
      line(122, y, z, 122, y, z * 0.86, pearl, 1.11);
    }
    line(-103, -168, z, -103, 168, z, gold, 1.15, 1.13, 2.5);
    line(122, -168, z, 122, 168, z, pearl, 1.08, 1.09, 2.46);
    for (let i = 0; i < 4; i++) {
      point(-82 + 62 * i, -158, z, copper, 0.14, 130, 1);
    }
    yield;
  }

  // The bright cut edge breaks up into sections of slightly uneven leaves.
  for (let j = 0; j < 21; j++) {
    const z = -25 + j * 2.5;
    const light = (j % 4 ? 0.42 : 0.93) * (0.66 + 0.36 * random());
    for (const s of [-1, 1]) {
      const y = s * (161 + noise());
      line(-103, y, z, 114, y, z, j % 4 ? pearl : gold, light, 0.55, 1.84);
    }
    if (j % 7 === 0) yield;
  }

  for (let j = 0; j < 6900 * density; j++) {
    const t = PI * (random() - 0.5);
    const y = 336 * (random() - 0.5);
    const glow = 0.17 + 0.39 * cos(t - 0.77) ** 6;
    dot(-103 - 21 * cos(t), y, 32 * sin(t), j % 4 === 0 ? silver : glass, glow, 2.32);
    if (j % 2048 === 0) yield;
  }
  for (const y of [-166, -148, -109, -55, 54, 111, 145, 166]) {
    for (const s of [-1, 1]) {
      const n = Math.ceil(86 * density);
      for (let j = 0; j < n; j++) {
        const t = PI * ((j + random()) / n - 0.5);
        dot(-103 - 23 * cos(t), y + s * 2.6, 33 * sin(t), s < 0 ? gold : pearl, 1.02, 2.5);
      }
    }
    point(-123, y, 14, gold, 0.14, 78, 1);
  }
  line(-123, -168, 3, -123, 168, 3, gold, 0.87, 0.94);
  for (const y of [-130, -81, 0, 81, 129]) {
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) {
        line(-123, y + s * (y ? 12 : 32), 11, -122, y, 11 + t * 10, gold, 0.99, 0.78);
      }
    }
    point(-124, y, 11, pearl, 1.2, 3.4);
  }
  yield;

  // Broken ultramarine stippling leaves room for the gold tooling.
  for (let j = 0; j < 13500 * density; j++) {
    const x = -103 + 225 * random();
    const y = -168 + 336 * random();
    const sheen = (0.5 + 0.47 * cos((x - y * 0.38) * 0.032)) ** 3;
    const rim = Math.max(Math.abs(y) / 168, Math.abs(x - 9) / 113) ** 6;
    dot(x, y, 32, j % 7 ? glass : silver, 0.098 + 0.24 * sheen + rim * 0.39, 2.36);
    if (j % 2048 === 0) yield;
  }
  const cx = 13;
  for (const side of [-1, 1]) {
    yield;
    for (const d of [0, 5, 15]) {
      const x = cx + side * (99 - d);
      const y = side * (157 - d);
      const tint = d === 5 ? gold : pearl;
      const a = d === 0 ? 1.04 : 0.67;
      line(x, d - 157, 33, x, 157 - d, 33, tint, a, 0.94);
      line(cx - 99 + d, y, 33, cx + 99 - d, y, 33, tint, a, 0.94);
    }
    for (const top of [-1, 1]) {
      const x = cx + side * 84;
      const y = top * 142;
      star(x, y, 34, side === top ? 23 : 37);
      for (const distance of [33, 43, 54]) {
        const u = x - side * distance * 0.69;
        const v = y - top * distance * 0.69;
        const n = Math.ceil(27 * density);
        for (let j = 0; j < n; j++) {
          const t = (PI * 2 * (j + random())) / n;
          dot(u + side * (cos(t) * 4 + sin(t) * 6), v + top * (cos(t) * 4 - sin(t) * 6), 34, gold, 0.9);
        }
      }
      for (const radius of [19, 33]) {
        const n = Math.ceil(82 * density);
        for (let j = 0; j < n; j++) {
          const angle = (PI * 0.5 * (j + random() * 0.84)) / n;
          dot(x - side * radius * cos(angle), y - top * radius * sin(angle), 33, gold, 0.94);
        }
      }
      for (let j = 0; j < 26; j++) {
        point(x + side * 5, top * j * 5.35, 33, gold, 0.87, 2);
      }
    }
  }
  yield;

  // A compass rose set into an eccentric orbit. The four long points reach
  // past the gilded rim and the smaller ones alternate with engraved rays.
  for (const r of [55, 61, 66]) {
    const n = Math.ceil(PI * 2 * r * density);
    for (let j = 0; j < n; j++) {
      const t = (2 * PI * (j + random() * 0.62)) / n;
      dot(cx + r * cos(t), r * sin(t), 34, r === 61 ? gold : pearl, r === 61 ? 1.04 : 0.74);
    }
  }
  for (let j = 0; j < 64; j++) {
    const a = (PI * j) / 32;
    const u = cos(a);
    const v = sin(a);
    if (j % 8) {
      const reach = j % 4 ? 52 : 68;
      line(cx + u * (reach - 7), v * (reach - 7), 34, cx + u * reach, v * reach, 34, gold, 0.84, 0.83);
      continue;
    }
    const length = j % 16 ? 42 : j % 32 ? 106 : 76;
    for (const s of [-1, 1]) {
      const x = cx + u * 16 + s * v * 7;
      const y = v * 16 - s * u * 7;
      line(x, y, 34, cx + u * length, v * length, 34, pearl, 1.13, 1.09, 2.28);
      line(cx, 0, 34, x, y, 34, gold, 1.04, 1.03);
    }
    for (let k = 0; k < length * 2 * density; k++) {
      const t = random();
      const w = (1 - t) * 6 * random();
      dot(cx + u * length * t - w * v, v * length * t + w * u, 34, gold, 0.94, 2.45);
    }
    point(cx + length * u, length * v, 34, pearl, 1.31, 3.4);
  }
  for (let j = 0; j < 521 * density; j++) {
    const t = (j / (521 * density)) * 2 * PI;
    const x = 81 * cos(t);
    dot(cx + x, x * 0.41 + 23 * sin(t), 34, pearl, 0.94);
  }
  star(cx, 0, 35, 71);
  star(-103, 165, 32, 44, ice);
  star(119, -163, 32, 43, gold);
  star(cx + 80, 32, 35, 22);
  for (const s of [-1, 1]) {
    star(cx, s * 119, 34, 21);
    point(cx, s * 57, 34, gold, 0.11, 178, 1);
    point(cx + 62 * s, 0, 34, indigo, 0.16, 191, 1);
  }
  yield;

  // A fork cut at the free end of a silk ribbon. The motion is zero at
  // the bound edge and strongest where the travelling light meets the tip.
  for (let j = 0; j < 1640 * density; j++) {
    const u = j % 6 === 0 ? 1 : j % 6 === 1 ? -1 : random() * 2 - 1;
    const t = random() * (1 - (1 - Math.abs(u)) * 0.19);
    const x = 64 - t * 33 + 12 * u + 11 * sin(t * 6.28);
    const y = -160 - t * 97;
    const z = 7 + 21 * t + 5 * sin(t * 7) - 4 * u * sin(t * 4);
    dot(x, y, z, Math.abs(u) === 1 ? gold : 0xff440a, Math.abs(u) === 1 ? 0.96 : 0.43, 2.37, t);
  }
  yield;

  // Specks of leaf come away from the binding as the volume lifts.
  for (let j = 0; j < 5200 * density; j++) {
    const t = random();
    const a = t * PI * 2.45 - 1.4;
    const r = 172 + noise() * (25 + 95 * random());
    const x = cos(a) * r;
    const y = t * 457 - 231 + noise() * 94;
    const z = sin(a) * r;
    const a0 = (0.12 + random() ** 2 * 0.67) * sin(PI * t);
    point(x, y, z, j % 5 ? gold : ice, a0, 1.4 + random() * 1.8, 3);
    if (j % 97 === 0) point(x, y, z, gold, a0 * 0.23, 122, 1);
    if (j % 461 === 0) star(x, y, z, 18);
    if (j % 1536 === 0) yield;
  }
  return pen.geometry();
}

const vertexShader = /* glsl */ `
  attribute vec4 ink;
  attribute vec4 stroke;
  uniform float opacity, time, widthScale, portrait, sway, heat, bind;
  uniform vec4 aperture;
  uniform vec2 focus;
  varying vec4 tint;
  varying float brush;
  void main() {
    vec3 p = position;
    brush = stroke.y;
    float seed = stroke.z * .02464;
    #ifdef BOOK
      float swing = stroke.w / 255.;
      p.x += swing * swing * sway;
      if (brush > 2.5) {
        p.x += 9. * sin(time * .6 + seed);
        p.y += 16. * cos(time * .38 + seed);
        brush = 0.;
      }
    #endif
    // The gilding stays in focus while the rest of the cover lifts into the vault.
    #ifdef BOOK
      float outer=smoothstep(62.,121.,length(p.xy-vec2(13.,0.)));
      float peel=smoothstep(.46,.995,bind+.065*cos(seed)) * outer;
      p+=peel * vec3(31.*sin(seed*6.),81.*cos(seed*3.)+65.,54.*sin(seed*2.));
    #endif
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    vec2 uv = gl_Position.xy / gl_Position.w * vec2(.5, -.5) + .5;
    float mask = portrait > .5
      ? smoothstep(.37, .50, uv.y)
      : smoothstep(.349, .543, uv.x) * smoothstep(.048, .207, uv.y);
    mask *= 1. - smoothstep(.778, .923, uv.y);
    float depth = clamp(762. / max(1., -mv.z), .46, 2.15);
    float size = stroke.x;
    float scale = widthScale;
    float pulse = .89 + .11 * sin(1.18*time + seed);
    vec3 hue = ink.rgb;
    if(aperture.z>0.) {
      vec2 lens=(uv-aperture.xy)*vec2(aperture.w,1.);
      mask *= 1.-smoothstep(.77,1.11,length(lens)/aperture.z);
    }
    #ifdef BOOK
      mask = mix(mask,1.,bind)*(1.-peel*.995);
      scale *= .88 * (.27 + .73 * heat);
      mask *= .6 + .4 * heat;
      if (hue.r > hue.b) {
        hue = mix(vec3(.5, .76, 1.), hue * vec3(1., .86, .8), smoothstep(.06, .72, heat));
      }
    #else
      vec2 distanceToBook = (uv - focus) * vec2(1., portrait > .5 ? 2.1 : .9);
      mask *= (.2 + .8 * smoothstep(.09, .241, length(distanceToBook)))*(1.-smoothstep(.07,.86,bind));
      mask *= 1. - smoothstep(.932, 1.08, uv.x) * .55;
    #endif
    if (brush < .5) {
      size = size / 32. * scale * (.56 + depth * .44);
      float aa = max(1.86, size);
      mask *= pow(size / aa, 1.42);
      size = aa;
    } else {
      size *= scale * depth;
    }
    gl_PointSize = size;
    tint = vec4(hue, 1.82 * ink.a * mask * opacity * pulse);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec4 tint;
  varying float brush;
  void main() {
    vec2 p = abs(gl_PointCoord * 2. - 1.);
    float r = dot(p, p);
    float a = 1. - smoothstep(.085, 1., r);
    if (brush > 1.5) {
      a = exp(-r*65.) + exp(-48.*min(p.x, p.y)-r*2.6) + .14*exp(-r*5.);
    } else if (brush > .5) {
      a = exp(-r*6.5) * max(0., 1.-r);
    }
    gl_FragColor = vec4(tint.rgb, min(1., a*tint.a));
  }
`;

function ease(t: number) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
}

export function* createStacks(compact: boolean) {
  const room = yield* rotunda(compact);
  yield;
  const { spines, pages } = yield* shelves(compact);
  yield;
  const cover = yield* binding(compact);
  yield;
  const camera = new PerspectiveCamera(61, 1, 10, 5000);
  const root = new Group();
  const volume = new Group();
  const anchor = new Vector3();
  const marker = new Vector3(),
    compass = new Vector3();
  const uniforms = {
    bind: { value: 0 },
    aperture: { value: new Vector4() },
    opacity: { value: 1 },
    time: { value: 0 },
    portrait: { value: 0 },
    widthScale: { value: 1 },
    sway: { value: 0 },
    heat: { value: 1 },
    focus: { value: { x: 0.7, y: 0.45 } },
  };
  const options = {
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  };
  const background = new ShaderMaterial(options);
  const gilding = new ShaderMaterial({ ...options, defines: { BOOK: 1 } });
  // The invisible paper block keeps the far stacks from showing through
  // the sparse points on the face of the book.
  const block = new BoxGeometry(215, 311, 47);
  const depth = new MeshBasicMaterial({ colorWrite: false });
  const paper = new Mesh(block, depth);
  paper.position.x = 5;
  volume.add(paper, new Points(cover, gilding));
  root.add(new Points(room, background), new Points(spines, background), new Mesh(pages, depth), volume);
  return {
    root,
    camera,
    update(
      frame: Frame,
      phase: number,
      opacity: number,
      aperture?: Vector4,
      clock?: { x: number; y: number; radius: number },
    ) {
      root.visible = opacity > 0;
      const { width, height, dpr, time } = frame;
      const aspect = width / height;
      const portrait = isPortrait(aspect);
      const zoom = portrait ? Math.min(0.576, aspect * 1.045) : Math.min(1, aspect * 0.698);
      const cx = portrait ? 0.5 : 0.7;
      const cy = portrait ? 0.629 : 0.471;
      const approach = 1 - ease((phase + 0.71) / 0.63);
      const departure = ease((phase - 0.1) / 0.65);
      const lift = 1 - ease((phase + 0.64) / 0.52);
      const look = sin(time * 0.27);
      if (camera.zoom !== zoom || camera.aspect !== aspect) {
        camera.zoom = zoom;
        camera.setViewOffset(width, height, width * (0.5 - cx), height * (0.5 - cy), width, height);
      }
      camera.position.set(
        57 - 671 * approach + 291 * departure + phase * 134 + 5 * look,
        188 + approach * 321 - 78 * departure,
        711 + approach * 518 - departure * 332,
      );
      camera.lookAt(-128 * approach, -157 * approach, 0);
      camera.updateMatrixWorld();

      // Pull the spine past the shelf lip before turning the cover.
      const pull = 1 - ease((phase + 0.668) / 0.248);
      volume.position.set(-18 * lift, 14 - 353 * lift + (1 - lift) * 4.4 * sin(time * 0.75), -154 * pull);
      volume.rotation.set(
        -0.722 + 0.722 * lift,
        0.51 + 1.095 * lift - 0.21 * departure + 0.025 * look,
        -0.101 + lift * 0.101 + 0.021 * cos(time * 0.43),
        'ZXY',
      );
      volume.scale.setScalar(0.965 - lift * 0.56);
      const bind = clock ? ease((phase - 0.1) / 0.352) : 0;
      uniforms.bind.value = bind;
      if (aperture) uniforms.aperture.value.copy(aperture);
      else uniforms.aperture.value.z = 0;
      if (clock && bind > 0) {
        // Align the projected 66 mm ring with the incoming clock, including
        // the displacement of the camera's optical centre on narrow screens.
        const focal = camera.projectionMatrix.elements[5]! * 0.5;
        const distance = (focal * volume.scale.x * 66) / clock.radius;
        marker
          .set(((clock.x - cx) * aspect * distance) / focal, ((cy - clock.y) * distance) / focal, -distance)
          .applyMatrix4(camera.matrixWorld);
        volume.quaternion.slerp(camera.quaternion, bind);
        compass.set(13, 0, 34).multiplyScalar(volume.scale.x).applyQuaternion(volume.quaternion);
        volume.position.lerp(marker.sub(compass), bind);
      }
      volume.updateMatrixWorld();
      uniforms.focus.value.x = cx;
      uniforms.focus.value.y = cy;
      uniforms.widthScale.value = ((height * zoom) / 900) ** 0.77 * dpr * (compact ? 1.44 : 1.03);
      uniforms.portrait.value = portrait ? 1 : 0;
      uniforms.sway.value = sin(time * 1.42) * 8;
      uniforms.heat.value = 1 - lift;
      uniforms.opacity.value = opacity;
      uniforms.time.value = time;
      anchor
        .set(31 + uniforms.sway.value, -257, 31)
        .lerp(compass.set(13, 0, 34), ease((phase - 0.17) / 0.286))
        .applyMatrix4(volume.matrixWorld)
        .project(camera);
      return { x: (anchor.x + 1) * 0.5, y: (1 - anchor.y) * 0.5 };
    },
    dispose() {
      room.dispose();
      pages.dispose();
      spines.dispose();
      cover.dispose();
      block.dispose();
      depth.dispose();
      background.dispose();
      gilding.dispose();
    },
  };
}
