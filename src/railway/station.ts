import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, Points, ShaderMaterial, Vector2 } from 'three';
import type { Frame } from '../torii/types';
import { seedRandom } from './ink';

type Colour = readonly [number, number, number];
const pearl: Colour = [0.85, 0.96, 1];
const glass: Colour = [0.48, 0.76, 0.98];
const steel: Colour = [0.24, 0.46, 0.83];
const brass: Colour = [1, 0.69, 0.31];
const honey: Colour = [1, 0.45, 0.11];
const ivory: Colour = [1, 0.92, 0.68];
const { PI, cos, sin } = Math;
const dial = 68;

// An elevation from across the tracks. All the ironwork, glazing and stone
// courses use the same pen, on a plate 1,000 units wide with its origin at centre.
function* engrave(compact: boolean) {
  const random = seedRandom(92714);
  const grain = () => random() + random() - 1;
  const density = compact ? 0.269 : 0.583;
  const capacity = compact ? 24000 : 50000;
  const positions = new Float32Array(capacity * 3);
  const colours = new Float32Array(capacity * 4);
  const marks = new Float32Array(capacity * 3);
  let count = 0;

  // The third coordinate selects stationary ink, hour hand or minute hand.
  // Each pen mark stores diameter, brush (grain, glow, flare, leaf) and phase.
  let hand = 0;
  function point(x: number, y: number, ink: Colour, light: number, size: number, brush = 0) {
    if (Math.abs(x) > 498) return;
    const p = count * 3;
    const c = count * 4;
    positions[p] = x / 1000;
    positions[p + 1] = y / 1000;
    positions[p + 2] = hand;
    colours[c] = ink[0];
    colours[c + 1] = ink[1];
    colours[c + 2] = ink[2];
    colours[c + 3] = light;
    marks[p] = size;
    marks[p + 1] = brush;
    marks[p + 2] = random();
    ++count;
  }

  function stipple(x: number, y: number, ink: Colour, light: number, width: number) {
    const grit = random();
    point(x + 0.55 * grain(), y + 0.55 * grain(), ink, light * (0.53 + 0.73 * grit), width * (0.83 + 0.42 * grit));
  }
  function line(x: number, y: number, u: number, v: number, ink: Colour, light: number, width = 2, fill = 1) {
    const n = Math.ceil(Math.hypot(x - u, y - v) * density * fill);
    for (let i = 0; i < n; ++i) {
      const t = (i + random() * 0.64) / n;
      stipple(x + (u - x) * t, y + (v - y) * t, ink, light, width);
    }
  }
  function arc(
    x: number,
    y: number,
    rx: number,
    ry: number,
    ink: Colour,
    light: number,
    width = 2,
    start = 0,
    end = PI,
    fill = 1,
  ) {
    const n = Math.ceil((end - start) * (rx + ry) * 0.5 * density * fill);
    for (let i = 0; i < n; ++i) {
      const a = start + (end - start) * ((i + random() * 0.57) / n);
      stipple(x + rx * cos(a), y + ry * sin(a), ink, light, width);
    }
  }
  function ring(x: number, y: number, r: number, ink: Colour, light: number, width = 2, fill = 1) {
    arc(x, y, r, r, ink, light, width, 0, 2 * PI, fill);
  }
  function lamp(x: number, y: number, size: number) {
    point(x, y, honey, 0.34, size * 3.4, 1);
    point(x, y, brass, 0.92, size, 2);
    point(x, y, ivory, 1.3, size * 0.15);
  }

  // The clock hangs inside the glazed northern arch. Keep the dial clear
  // of roof ribs so both the hands and the minute track can be read at a glance.
  for (const r of [103, 99, 94, 90, 85]) {
    ring(0, dial, r, r === 103 ? pearl : r === 99 ? glass : brass, r === 94 ? 0.95 : 0.53, r === 94 ? 2.6 : 2.1, 1.51);
    yield;
  }
  for (let i = 0; i < 60; ++i) {
    const a = (i / 30) * PI;
    const x = sin(a);
    const y = cos(a);
    const hour = i % 5 === 0;
    line(82 * x, dial + 82 * y, 87 * x, dial + 87 * y, ivory, hour ? 1 : 0.74, hour ? 3 : 2.25, 1.7);
    if (hour) {
      const r = i % 15 === 0 ? 66 : 69;
      line(79 * x, dial + 79 * y, r * x, dial + r * y, brass, 1.18, 3.65, 1.9);
      point(77 * x, dial + 77 * y, ivory, 1, 4.5);
      point(97 * x, dial + 97 * y, ivory, 0.86, 3.2);
    }
    point(91 * x, dial + 91 * y, honey, 0.107, 41, 1);
    point(54 * x, dial + 54 * y, glass, 0.29, 1.87);
    if (i % 15 === 14) point(65 * x, dial + 65 * y, steel, 0.075, 126, 1);
  }
  yield;
  for (hand = 1; hand <= 2; ++hand) {
    const length = hand === 1 ? 43 : 59;
    const shoulder = hand === 1 ? 3.9 : 1.7;
    for (const s of [-1, 1]) {
      line(0, -7, s * shoulder, length * 0.66, hand === 1 ? honey : ivory, 0.88, 2.95, 2.2);
      line(s * shoulder, length * 0.66, 0, length, hand === 1 ? brass : ivory, 0.96, 2.65, 2);
    }
    line(0, -7, 0, length, ivory, 0.84, 2.6, 1.9);
    point(0, length * 0.68, brass, 0.18, 28, 1);
  }
  hand = 0;
  lamp(0, dial, 18);
  ring(0, dial, 4, brass, 0.86, 2.3, 1.65);
  yield;

  // Radial crown glass. Each sector has an outer truss and leaded panes
  // cut by the shadow of the clock case.
  const spring = 29;
  const offset = dial - spring;
  function spoke(a: number, r: number, b: number, t: number, ink: Colour, light: number, width = 2) {
    line(r * cos(a), spring + r * sin(a), t * cos(b), spring + t * sin(b), ink, light, width);
  }
  for (const r of [202, 198, 187, 181, 176, 152]) {
    arc(0, spring, r, r, r === 202 || r === 181 ? pearl : glass, r === 202 ? 1.02 : 0.54, r === 202 ? 2.8 : 1.95);
    yield;
  }
  for (let i = 0; i < 28; ++i) {
    const a = (i / 28) * PI;
    const b = ((i + 1) / 28) * PI;
    const m = (a + b) / 2;
    const edge = offset * sin(a) + Math.sqrt(104 ** 2 - (offset * cos(a)) ** 2);
    spoke(a, edge, a, 181, i % 2 === 0 ? pearl : glass, i % 2 === 0 ? 0.66 : 0.42);
    spoke(a, 187, m, 198, glass, 0.88);
    spoke(m, 198, b, 187, glass, 0.68);
    if (i % 2 === 0) {
      spoke(a, 181, a, 206, pearl, 0.87, 2.8);
      point(203 * cos(a), spring + 203 * sin(a), pearl, 0.9, 4.2);
      point(197 * cos(a), spring + 197 * sin(a), glass, 0.11, 77, 1);
    }
    const sunlight = Math.max(0, sin(a * 4.1 + 0.32)) ** 2;
    point(153 * cos(m), spring + 153 * sin(m), steel, 0.08 + 0.14 * sunlight, 89, 1);
    for (let k = 0; k < 155 * density; ++k) {
      const theta = a + random() * (b - a);
      const r = 176 - (176 - edge) * random() ** 1.6;
      if (Math.hypot(r * cos(theta), r * sin(theta) - offset) > 105) {
        stipple(
          r * cos(theta),
          spring + r * sin(theta),
          i % 3 === 0 ? glass : steel,
          0.2 + 0.42 * random() + 0.35 * sunlight,
          2.2,
        );
      }
    }
    if (i % 4 === 3) yield;
  }

  // Keystone and the winged finial.
  for (const s of [-1, 1]) {
    line(s * 7, 212, s * 12, 236, pearl, 0.93);
    line(s * 12, 236, 0, 236, pearl, 0.94, 2.8);
    line(s * 10, 236, 0, 252, glass, 0.91);
    for (let i = 0; i < 6; i++) {
      const n = (23 + i * 6) * density;
      for (let j = 0; j < n; ++j) {
        const t = j / n;
        const x = 5 + (16 + i * 5) * t;
        const y = 246 + i * 1.7 + (12 + i * 1.75) * t + (i - 2.5) * 2.1 * sin(PI * t);
        stipple(s * x, y, i === 5 ? ivory : pearl, 0.83, 2.3);
      }
    }
  }
  line(0, 235, 0, 289, pearl, 1, 2.7);
  ring(0, 259, 8, brass, 1);
  ring(0, 259, 5, glass, 0.75);
  line(-8, 273, 8, 273, ivory, 0.83);
  lamp(0, 290, 28);
  yield;

  for (const s of [-1, 1]) {
    // The side wings shelter the outer platforms.
    for (const rise of [0, 6, 16]) {
      line(s * 266, 34 + rise, s * 398, -10 + rise * 0.4, rise === 16 ? pearl : glass, 0.74, rise === 16 ? 3 : 2);
    }
    yield;
    for (let i = 0; i <= 22; ++i) {
      const x = 266 + i * 6;
      const roof = 34 - 44 * (i / 22);
      line(s * x, roof, s * x, roof + 16 - 9 * (i / 22), glass, 0.63);
      line(s * x, roof, s * x, -18, steel, 0.49, 1.94, 0.78);
    }
    for (const y of [-12, -17, -24]) line(s * 264, y, s * 405, y, y === -12 ? pearl : glass, 0.7);
    yield;
    // Paired hipped roofs, each with a small lantern above the ridge.
    const x = s * 235;
    for (const side of [-1, 1]) {
      line(x + side * 8, 142, x + side * 13, 139, pearl, 1.1);
      line(x + side * 13, 139, x + side * 13, 125, glass, 0.84);
      line(x + side * 9, 145, x, 155, pearl, 0.86);
      line(x + side * 13, 125, x + side * 38, 58, pearl, 0.97, 2.4);
      line(x + side * 13, 125, x + side * 14, 58, glass, 0.82, 2.3);
    }
    line(x, 152, x, 181, glass, 0.85);
    point(x, 181, ivory, 0.9, 4.1);
    arc(x, 141, 15, 10, pearl, 0.82);
    line(x - 16, 126, x + 16, 126, pearl, 1);
    lamp(x, 134, 20);
    for (let i = 0; i <= 9; ++i) {
      const y = 62 + i * 6;
      const width = 36 - i * 2.12;
      line(x - width, y, x + width, y, steel, 0.45, 2, 0.87);
    }
    yield;
    for (let i = 0; i <= 13; ++i) {
      const f = (i - 6.5) / 6.5;
      line(x + f * 12, 124, x + f * 38, 58, f < 0 ? glass : steel, 0.46, 2, 0.75);
    }
    yield;
    for (const y of [58, 53, 48, -8, -14]) {
      line(x - 39, y, x + 39, y, y === 58 || y === -8 ? pearl : glass, 0.9, y === 58 ? 3 : 2.1);
    }
    for (let i = -1; i <= 1; ++i) {
      const cx = x + 21 * i;
      arc(cx, 24, 9, 13, glass, 0.89);
      for (const dx of [-9, 0, 9]) line(cx + dx, 24, cx + dx, -6, glass, 0.7);
      line(cx - 8, 17, cx + 8, 17, glass, 0.55);
      if (i !== s) {
        point(cx, 14, brass, 0.21, 43, 1);
        for (let k = 0; k < 66 * density; ++k) {
          stipple(cx + 7 * grain(), 23 - 27 * random(), brass, 0.5, 2.4);
        }
      }
    }
    for (const side of [-1, 1]) {
      line(x + side * 34, 49, x + side * 34, -7, pearl, 0.91, 2.5);
    }
    yield;
  }

  // Clerestory and the apron on either side of the clock.
  for (const s of [-1, 1]) {
    line(s * 98, 29, s * 199, 29, pearl, 0.94, 2.55);
    line(s * 91, 23, s * 199, 23, glass, 0.56);
    line(s * 82, 0, s * 199, 0, glass, 0.68);
    line(s * 73, -6, s * 199, -6, pearl, 0.86);
    for (let x = 98; x < 201; x += 9) line(s * x, 22, s * x, 1, glass, 0.72);
    for (let x = 63; x < 201; x += 8) {
      line(s * x, -19, s * (x + 6), -8, steel, 0.61);
    }
    line(s * 58, -20, s * 272, -20, pearl, 0.79, 2.55);
    line(s * 44, -26, s * 190, -26, glass, 0.68);
    yield;
  }

  // High arched doors, light filtered by narrow sash windows.
  for (let j = -4; j <= 4; ++j) {
    const x = j * 83;
    const level = Math.abs(j) < 2 ? -98 : -84;
    const behindLamp = j !== 0 && j % 2 === 0;
    const a = (1 - 0.12 * Math.abs(j)) * (behindLamp ? 0.34 : 0.82);
    const tint = j === 0 || j === -1 || j === 3 ? brass : glass;
    const sill = -165;
    for (const dx of [-32, -27, -16, 0, 16, 27, 32]) {
      line(x + dx, level, x + dx, sill, Math.abs(dx) === 32 ? pearl : glass, a * 0.78);
    }
    for (const r of [32, 27, 17]) arc(x, level, r, r * 1.35, r === 32 ? pearl : glass, a * 0.83, 2.1);
    for (let i = 1; i < 8; ++i) {
      const angle = (i * PI) / 8;
      line(x, level, x + 27 * cos(angle), level + 36 * sin(angle), glass, a * 0.7);
    }
    for (const y of [level, level - 6, -148, sill]) line(x - 31, y, x + 31, y, glass, a * 0.77);
    for (let i = 0; i < 374 * density; ++i) {
      const u = ((i % 4) - 1.5) * 13 + grain() * 5;
      const v = random();
      const flash = i % 4 === (j < 0 ? 1 : 2) ? 1 : 0.45;
      stipple(x + u, level - 7 - (level + 140) * v, tint, a * 0.83 * (1 - v ** 2) * flash, 2.62);
    }
    point(x, level - 18, tint, a * 0.26, 122, 1);
    point(x, level, tint, a * 0.11, 95, 1);
    yield;
  }
  // Iron posts and the swept brackets of the platform canopy.
  for (let j = -5; j <= 4; ++j) {
    const x = (j + 0.5) * 83;
    const cap = -38;
    const strength = 1 - 0.0009 * Math.abs(x);
    line(x, cap + 2, x, -173, glass, 0.55 * strength, 2, 0.65);
    for (const s of [-1, 1]) {
      const dx = s * 4;
      line(x + dx, cap - 8, x + dx, -175, s === -1 ? pearl : glass, 0.93 * strength, 2.4);
      if (Math.abs(x + 35 * s) > 395) continue;
      arc(x + 42 * s, cap - 52, 38, 48, pearl, 0.7 * strength, 2, s === 1 ? PI / 2 : 0, s === 1 ? PI : PI / 2);
      line(x + dx, cap - 46, x + 30 * s, cap - 3, glass, 0.61 * strength);
      ring(x + 13 * s, cap - 13, 6, glass, 0.74 * strength);
    }
    for (const y of [cap, cap - 6, cap - 12, -152, -171, -175]) {
      line(x - 8, y, x + 8, y, pearl, 0.84 * strength, 2.2);
    }
    yield;
  }
  for (const y of [-36, -41]) {
    line(-404, y, 404, y, y === -36 ? pearl : glass, y === -36 ? 0.91 : 0.5, 2.5);
    yield;
  }
  for (const s of [-1, 1]) {
    for (let x = 175; x < 399; x += 11) {
      line(s * x, -36, s * (x + 4), -25, glass, 0.59);
      line(s * (x + 4), -25, s * (x + 11), -36, glass, 0.41);
    }
    yield;
  }

  for (const s of [-1, 1]) {
    // Slatted benches below the pendant lights.
    const seat = 166 * s;
    for (const y of [-139, -144, -149, -155, -158]) {
      line(seat - 28, y, seat + 28, y, y === -155 ? ivory : glass, y === -155 ? 0.9 : 0.6, 2.15);
    }
    for (const side of [-1, 1]) {
      line(seat + side * 23, -138, seat + side * 21, -173, pearl, 0.66);
      line(seat + side * 17, -157, seat + side * 26, -173, glass, 0.58);
      arc(seat + side * 26, -155, 5, 7, pearl, 0.72);
    }
    yield;
    // Gaslight through bevelled lantern glass, with a small fan of light on the platform.
    for (const x of [s * 166, s * 324]) {
      const post = Math.abs(x) > 250;
      const bottom = post ? -82 : -94;
      const w = post ? 10 : 7;
      if (!post) line(x, -42, x, bottom + 31, glass, 0.88);
      for (const side of [-1, 1]) {
        if (post) {
          line(x + side * 2, -175, x + side * 2, bottom, glass, 0.87, 2.4);
          line(x + side * 6, -175, x + side * 4, -146, pearl, 0.77);
        }
        line(x + side * 5, bottom, x + side * w, bottom + 20, ivory, 0.8, 2.25);
        line(x + side * (w + 2), bottom + 20, x, bottom + 30, pearl, 0.86);
      }
      line(x - w, bottom + 20, x + w, bottom + 20, ivory, 1.1);
      line(x - 6, bottom, x + 6, bottom, brass, 1.06, 2.7);
      line(x, bottom + 30, x, bottom + 36, ivory, 1.1, 2.6);
      lamp(x, bottom + 10, post ? 53 : 43);
      point(x, bottom - 13, honey, 0.13, 107, 1);
      for (let k = 0; k < 83 * density; ++k) {
        const t = random();
        stipple(x + (8 + t * 29) * grain(), bottom - (bottom + 174) * t, honey, 0.27 * (1 - t), 2.8);
      }
      for (let k = 0; k < 56 * density; k++) {
        stipple(x + 31 * grain(), -178 + 2 * grain(), brass, 0.45, 2.2);
      }
    }
    yield;
  }

  // A pair of ginkgos growing beside the sidings. The smallest branches
  // and their fans are deliberately broken up into loose pools of light.
  for (const s of [-1, 1]) {
    const x = s * 422;
    const tall = s < 0 ? 1 : 0.79;
    // The river behind the eastern tree already lights its leaves.
    const light = s < 0 ? 1 : compact ? 0.53 : 0.68;
    for (let i = 0; i < 5; ++i) {
      const dx = i * 2.3 - 5;
      line(x + dx * 1.7, -177, x + dx - s * 3, -76, i === 0 ? pearl : glass, i === 0 ? 0.8 : 0.39);
      line(x + dx - s * 3, -76, x + dx + s * 5, 18, glass, 0.41);
    }
    yield;
    for (let i = 0; i < 18; ++i) {
      const d = i / 17;
      const spread = (49 + 17 * sin(13 * i)) * Math.sqrt(1 - d);
      const u = x - s * (30 * d + spread * cos(2.47 * i + s) + 15 * sin(23 * i));
      const v = -39 + 198 * tall * d + 10 * sin(15 * i);
      const branch = -85 + d * 93;
      const mid = x + (u - x) * 0.34 + 11 * grain();
      const elbow = branch + (v - branch) * 0.58;
      line(x, branch, mid, elbow, glass, 0.49, 2.3, 0.77);
      line(mid, elbow, u, v, glass, 0.48, 1.9, 0.8);
      line(mid, elbow, u + 21 * grain(), v - 14, steel, 0.5, 1.9, 0.66);
      point(u, v, steel, 0.072, 97, 1);
      for (let j = 0; j < 146 * density; ++j) {
        const a = u + 53 * grain();
        const b = v + 39 * grain() - (a - u) ** 2 * 0.008;
        const lit = random() < (b > v ? 0.43 : 0.14);
        const ink = lit ? (s < 0 ? brass : ivory) : b < v ? steel : glass;
        point(a, b, ink, light * (0.24 + 0.51 * random()), lit ? 5.55 : 1.9 + random() * 1.93, lit ? 3 : 0);
      }
      if (i % 4 === 0) yield;
    }
    for (let j = 0; j < 70 * density; ++j) {
      const t = random();
      const u = x - s * (18 + 126 * t) + grain() * 49;
      const v = 96 * tall - 30 * t + 36 * grain() + 24 * sin(7 * t);
      point(u, v, j % 3 === 0 ? brass : glass, random() * 0.7, 2 + random() * 5, 3);
    }
    yield;
  }

  // The edge of the platform is rough-faced stone.
  for (let i = 0; i < 1160 * density; i++) {
    const x = (random() - 0.5) * 905;
    const y = -185 - 12 * random() ** 2;
    stipple(x, y, glass, 0.14 + 0.35 * random(), 2.4);
  }
  yield;
  // Light on the landing falls across the tracks in short streaks.
  for (const lampX of [-324, -166, -38, 166, 324]) {
    for (let j = 0; j < 265 * density; j++) {
      const y = 42 * random();
      const x = lampX * (1 + y * 0.003) + grain() * 40;
      const level = y < 21 ? 0.35 : 0.2;
      stipple(x, -205 - y, brass, (0.4 + random()) * level, 2.65);
    }
    point(lampX, -174, brass, 0.056, 86, 1);
    yield;
  }

  // Stone coping, ballast, sleepers and the trailing shine of two rails.
  for (const y of [-173, -180, -184, -199, -206, -210, -236, -241]) {
    const edge = y === -180 || y === -206 || y === -236;
    line(-476, y, 476, y, edge ? pearl : glass, edge ? 0.82 : 0.43, edge ? 2.9 : 1.8);
    yield;
  }
  for (let i = -13; i <= 13; ++i) {
    const x = 31 * i;
    line(x, -201, x * 1.17, -251, glass, 0.55);
    line(x + 11, -201, x * 1.17 + 15, -251, steel, 0.56, 2, 0.84);
    if (i % 2 === 0) line(x, -184, x, -199, glass, 0.6);
    for (const y of [-206, -236]) {
      const u = x * (1 + (-201 - y) * 0.0034);
      point(u + 6, y, pearl, 0.8, 4);
      line(u - 1, y - 7, u + 13, y - 7, glass, 0.76, 2.4);
    }
    for (let k = 0; k < 47 * density; ++k) {
      const v = random();
      point(x * (1 + 0.16 * v) + grain() * 28, -201 - v * 51, glass, random() * 0.39, 2 + random() * 1.7);
    }
    if (i % 5 === 0) yield;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions.subarray(0, count * 3), 3));
  geometry.setAttribute('tint', new BufferAttribute(colours.subarray(0, count * 4), 4));
  geometry.setAttribute('pen', new BufferAttribute(marks.subarray(0, count * 3), 3));
  return geometry;
}

const vertexShader = /* glsl */ `
  uniform vec2 center, span, angles;
  uniform float size, dpr, time, opacity, clockY;
  attribute vec4 tint;
  attribute vec3 pen;
  varying vec4 colour;
  varying float brush, turn;

  void main(){
    vec2 p=position.xy;
    if(position.z > .5){
      float a=position.z < 1.5 ? angles.x : angles.y;
      p=mat2(cos(a),-sin(a),sin(a),cos(a))*p + vec2(0.,clockY);
    }
    brush=pen.y;
    turn=pen.z*6.283;
    if(brush>2.5){
      float breeze=sin(.89*time+17.*p.y+5.*p.x);
      p.x+=.0018*breeze;
      turn+=.27*breeze;
    }
    gl_Position=vec4(center+span*p,0.,1.);
    float width=pen.x*size*dpr;
    float scale=1.;
    if(brush<.5){
      float aa=max(1.65,width);
      scale=pow(width/aa,1.5);
      width=aa;
    }
    gl_PointSize=width;
    float pulse=.9+.1*sin(1.8*time+pen.z*25.);
    scale*=1.-.88*smoothstep(.399,.498,abs(p.x));
    if(p.y<-.19) scale*=.74-.41*smoothstep(.375,.481,abs(p.x));
    colour=vec4(tint.rgb,tint.a*opacity*scale*pulse);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec4 colour;
  varying float brush, turn;
  void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float r=dot(p,p);
    float edge=1.-smoothstep(.12,1.,r);
    if(brush>2.5){
      vec2 leaf=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*(gl_PointCoord-.5)*2.;
      float fold=smoothstep(-.25,-.03,leaf.y+.72-abs(leaf.x));
      edge=fold*(1.-smoothstep(.6,1.,r))*(.56+.44*smoothstep(.0,.38,abs(leaf.x)));
    }else if(brush>1.5){
      float ray=exp(-45.*min(p.x,p.y))*max(0.,1.-r);
      edge=exp(-r*53.)+ray+.23*exp(-r*5.);
    }else if(brush>.5){
      edge=exp(-5.4*r)*max(0.,1.-r);
    }
    gl_FragColor=vec4(colour.rgb,min(1.,edge*colour.a));
  }
`;

// The chart locates the centre of the plate and sets its full width in CSS pixels.
export function* createStation(compact = false) {
  const root = new Group();
  const uniforms = {
    center: { value: new Vector2() },
    span: { value: new Vector2() },
    angles: { value: new Vector2() },
    clockY: { value: dial / 1000 },
    size: { value: 1 },
    dpr: { value: 1 },
    opacity: { value: 1 },
    time: { value: 0 },
  };
  const geometry = yield* engrave(compact);
  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const station = new Points(geometry, material);
  station.frustumCulled = false;
  root.add(station);
  return {
    root,
    update(frame: Frame, opacity: number, minutes: number) {
      const { width, height, dpr, time } = frame;
      const span = root.scale.x;
      station.visible = opacity > 0;
      uniforms.center.value.set((2 * root.position.x) / width - 1, 1 - (2 * root.position.y) / height);
      uniforms.span.value.set((2 * span) / width, (2 * span) / height);
      uniforms.size.value = (compact ? 1.48 : 1.12) * (span / 1000) ** 0.82;
      uniforms.dpr.value = dpr;
      uniforms.time.value = time;
      uniforms.opacity.value = compact ? opacity * 0.86 : opacity;
      // Measured clockwise from noon. At eleven the hour hand trails by 60 minutes.
      uniforms.angles.value.set(((minutes - 60) * PI) / 360, (minutes * PI) / 30);
    },
    dispose() {
      material.dispose();
      geometry.dispose();
    },
  };
}
