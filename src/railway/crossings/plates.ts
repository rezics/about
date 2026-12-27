import type { Ink } from '../ink';
import { lines } from '../../content/railway.en';

// Marks are one-based letters on the page, brush weights on film and
// negative values for diffraction stars. Motion drives wing beats and notes.
type Print = [x: number, y: number, z: number, density: number, pigment: number, mark: number, motion?: number];
type Track = [angle: number, pitch: number, radius: number, ring: number, density: number, pigment: number];
type Rand = () => number;
const { sin, cos, PI, sqrt, abs, floor, pow, max } = Math;
const tau = PI * 2;
const notes = [-3, 1, 2, -1, 2, 4, 1, 2, -1];
const centered = (r: Rand) => r() + r() + r() - 1.5;

// One encounter at Swan Station, redrawn at different points of a wing beat.
// The print is sampled in the unrolled film plane, before bending the film.
function swan(r: Rand, beat: number): [number, number, number, number?] {
  const part = r();
  const t = r();
  const theta = tau * r();
  const radius = sqrt(r());
  const dx = cos(theta) * radius;
  const dy = sin(theta) * radius;
  if (part < 0.14) return [0.4 + dx * 0.188, 0.48 + dy * 0.082 + 0.022 * dx, 0.79];
  if (part < 0.214) return [0.52 + 0.27 * t, 0.49 + t * 0.1 + 0.014 * sin(6 * t) + dy * (0.049 - 0.03 * t), 0.83];
  if (part < 0.239) return [0.802 + 0.043 * dx, 0.586 + 0.037 * dy, 0.94];
  if (part < 0.252) return [0.824 + t * 0.077, 0.575 - 0.018 * t + 0.019 * dy * (1 - t), 1.36];
  if (part < 0.303) return [0.285 - 0.152 * t, 0.452 - 0.029 * t + 0.041 * dy * (1 - t), 0.57];
  const far = part < 0.519;
  const s = (floor(13 * r()) + 0.18 + (0.5 + 0.5 * dy) * 0.61) / 13;
  const arch = (far ? 0.7 : 1) * beat;
  const spread = (1 - t) * (1 - t);
  const length = t * (1 - 0.56 * s * s);
  const x =
    0.541 - 0.15 * s - 0.18 * s * (1 - spread) - pow(t, 2) * (far ? -0.04 : 0.337 - 0.08 * s) + 0.033 * sin(t * PI);
  const y = 0.49 + 0.454 * length * arch + 0.041 * sin(t * PI);
  return [x, y, far ? 0.39 : 0.99 - 0.17 * s, length * arch];
}

// The notes and the five lines of the staff bend together over the film.
export const noteX = (note: number) => -0.745 + 0.193 * note + 0.049 * sin(note * 3.8);
export function staff(x: number) {
  const y = 0.142 * sin(5 * x - 0.034) - 0.52 + 0.057 * x;
  const z = 0.182 - 0.314 * x + 0.173 * cos(x * 5 + 0.88);
  return [y, z] as const;
}

function score(r: Rand): Print {
  const t = r();
  const note = floor(notes.length * t);
  const onNote = r() < 0.18;
  const x = onNote ? noteX(note) : 2.15 * t - 1.075;
  const [y, z] = staff(x);
  if (onNote) {
    const pitch = notes[note]!;
    const stem = pitch < 2 ? 1 : -1;
    const a = tau * r();
    const radius = sqrt(r());
    const head = r() < 0.52;
    const dx = head ? 0.017 * cos(a) * radius : stem * 0.016 + centered(r) * 0.002;
    const dy = head ? 0.011 * sin(a) * radius + 0.31 * dx : stem * r() * 0.084;
    return [x + dx, y + pitch * 0.0115 + dy, z, 1, 1.07, 0, -1];
  }
  const line = floor(5 * r()) - 2;
  if (r() < 0.49) {
    const amp = pow(0.5 + 0.5 * cos(25 * x + 2 * sin(x * 8)), 2) * 0.135;
    return [x, y + centered(r) * (0.035 + amp), z, 0.38 * sin(PI * t), 1.52, 0];
  }
  return [x, y + line * 0.023 + 0.002 * centered(r), z, 0.96 * sin(PI * t), 1.25, r() < 0.004 ? -1 : 0];
}

export function filmSurface(u: number, v: number) {
  const a = cos(u);
  const b = sin(u);
  const band = 0.534 + 0.232 * a;
  const twist = 0.161 * a - 0.215;
  const across = v * band;
  const x = 0.838 * b + twist * across * a;
  const y = 0.208 * u - 0.101 * b + across;
  const z = 0.417 * a - 1.28 * twist * across * b;
  return [x, y, z] as const;
}

export function film(r: Rand): Print {
  if (r() < 0.144) return score(r);
  let u = r() * 7.04 - 3.52;
  let v = 0;
  let ink = 0.8;
  let tone = 0.76;
  let sprite = 0;
  let wing = 0;
  const portion = r();
  if (portion < 0.44) {
    const side = r() < 0.5 ? -1 : 1;
    // Move points inside the perforations to their rounded edges.
    let rim = 0.356 + r() * 0.144;
    const center = Math.round(u * 5) / 5;
    const hole = max(0, abs(u - center) - 0.046) ** 2 + max(0, abs(rim - 0.428) - 0.025) ** 2 < 0.009 ** 2;
    if (hole) {
      const angle = tau * r();
      const x = cos(angle);
      const y = sin(angle);
      const radius = pow(abs(x) ** 7 + abs(y) ** 7, -1 / 7);
      u = center + x * 0.055 * radius;
      rim = 0.428 + y * 0.034 * radius;
    } else if (r() < 0.19) {
      rim = (r() < 0.5 ? 0.5 : 0.357) + centered(r) * 0.002;
    }
    v = side * rim;
    ink = 1.04;
    tone = hole ? 0.97 : r() < 0.87 ? 0.62 : 1.35;
    sprite = hole ? 0.78 : 0.37;
  } else if (portion < 0.47) {
    u = floor(u) + 0.5 + centered(r) * 0.023;
    v = (r() - 0.5) * 0.71;
    tone = 0.28;
    ink = 0.52;
  } else {
    const frame = r() < 0.48 ? 0 : floor(r() * 5) - 2;
    u = frame + (r() - 0.5) * 0.958;
    if (portion < 0.688) {
      const [x, y, color, lift] = swan(r, frame === 0 ? 1 : abs(frame) === 1 ? 0.42 : -0.65);
      u = x - 0.5 + frame;
      v = (y - 0.5) * 0.697;
      tone = color;
      wing = lift ?? 0;
      ink = 0.92;
    } else if (portion < 0.796) {
      const phi = u * 13;
      const crest = sin(phi) * 0.039 + 0.013 * cos(2.11 * phi) + 0.011 * sin(4.3 * phi) + 0.018 * cos(phi * 2.84);
      v = -0.127 + crest - 0.148 * pow(r(), 2);
      tone = 0.22;
      ink = 0.48;
    } else if (portion < 0.916) {
      const lane = floor(r() * 15);
      v = -0.215 - lane * 0.009 + centered(r) * 0.002;
      tone = 0.72 + 0.13 * cos(lane + u * 83);
      ink = 0.41 * (0.8 + 0.55 * cos(u * 48 + lane * 3));
    } else {
      v = (r() - 0.5) * 0.699;
      tone = 0.24;
      ink = 0.29;
      if (r() < 0.013 && v > 0.078) {
        sprite = -0.68 - 0.52 * r();
        ink = 0.9;
        tone = r() < 0.6 ? 0.83 : 1.37;
      }
    }
  }
  const [x, y, z] = filmSurface(u, v);
  const jitter = 0.002 + 0.048 * pow(r(), 34);
  const shade = (0.67 + 0.33 * cos(u)) * max(0.18, 1 - (abs(u) - 3.04) * 1.57);
  return [x + centered(r) * jitter, y + centered(r) * jitter, z, ink * Math.min(1, shade), tone, sprite, wing];
}

export function ring(band: number, lane: number) {
  const radius = 0.648 + 0.006 * lane + 0.283 * sin(band * 2.75);
  return [(band + 0.34) / 8, radius] as const;
}

// A pair of spiral arms and several inclined rings. Particles store their own
// coordinates instead of updating a large displacement buffer every frame.
export function orbits(r: Rand): Track {
  const kind = r();
  if (kind < 0.648) {
    const strand = floor(120 * r());
    const radius = 0.03 + r() * (0.948 + 0.098 * sin(strand * 11.4));
    const spread = 0.182 * sin(strand * 7.1);
    const theta = 7.05 * radius + 0.12 * cos(11 * radius) + (strand % 2) * PI + spread;
    const lift = 0.118 * cos(7.8 * radius + strand) + 0.008 * centered(r);
    const color = strand % 10 === 2 ? 1.38 : 0.695 + 0.271 * cos(5 * radius + strand);
    return [theta, lift, radius, 0, (1.19 - 0.48 * radius) * (0.665 + 0.316 * r()), color];
  }
  if (kind < 0.843) {
    const radius = r() ** 1.657 * 0.903;
    return [r() * tau, centered(r) * 0.412, radius, 0, 0.72 * (1 - radius * 0.85), radius > 0.1 ? 0.25 : 1.19];
  }
  const band = floor(r() * 8);
  const [pitch, radius] = ring(band, floor(r() * 4));
  return [r() * tau, pitch, radius, 1, 0.79 + 0.09 * sin(band), band % 3 === 0 ? 1.29 : 0.82];
}

export function shaft(t: number, side: number, z: number) {
  const x = -0.602 + t * (0.97 + 0.455 * t);
  const y = -0.484 + t * (1.838 - 0.684 * t);
  const dx = 0.97 + t * 0.91;
  const dy = 1.838 - 1.368 * t;
  const w = side / Math.hypot(dx, dy);
  return [x - w * dy, y + w * dx, z + 0.178 * sin(PI * t) + 0.056 * cos(2 * PI * t)] as const;
}

function spine(t: number, side: number, z: number, ink: number, pigment: number): Print {
  const [x, y, depth] = shaft(t, side, z);
  return [x, y, depth, ink, pigment, 0];
}

export function baseline(x: number, line: number) {
  return -0.513 + 0.065 * sin(4.4 * (x + 0.6) + line * 0.072) - 0.027 * sin(x * 7 + 4.2) - line * 0.039;
}

export function typeset(ink: Ink, prompt: string = lines[1]) {
  const opening = prompt.slice(0, prompt.indexOf('.') + 1);
  const points: Print[] = [];
  for (let row = 0; row < lines.length; row++) {
    const text = row ? lines[(row + 1) % lines.length]! : opening;
    let x = row ? -0.995 + 0.054 * sin(row * 1.41) : -0.6;
    for (const letter of text) {
      const type = ink.type.get(letter)!;
      const next = x + type.advance * (row === 0 ? 0.057 : 0.049);
      if (next > 1.03) break;
      if (letter !== ' ') {
        const center = (x + next) / 2;
        const strength = (1.34 - 0.092 * row) * (1 - 0.948 * abs(center) ** 3);
        points.push([
          center,
          baseline(center, row),
          0.042 + 0.029 * sin(x * 3),
          strength,
          row ? 0.64 : 1.37,
          type.id + 1,
        ]);
      }
      x = next;
    }
  }
  return points;
}

export function feather(r: Rand, i: number): Print {
  if (i % 9 === 0) {
    const x = 2.08 * r() - 1.04;
    const row = 6.69 * r();
    const y = baseline(x, row);
    const scatter = centered(r) * (0.019 + r() ** 9 * 0.157);
    return [x, y + scatter, 0.042 * sin(4 * x + row * 0.31), 0.153 * (1 - abs(x) ** 4), row < 1.3 ? 1.28 : 0.2, 0];
  }
  const q = r();
  if (q < 0.09) {
    const t = 0.136 + 0.864 * r();
    const side = (r() < 0.5 ? 1 : -1) * (0.0057 + 0.009 * r()) * (1 - t);
    return spine(t, side, 0.016, 0.92, side > 0 ? 0.88 : 1.51);
  }
  if (q < 0.17) {
    const t = r();
    const tip = t * 0.145;
    const span = t < 0.81 ? pow(t, 0.8) : 0.87 - (t - 0.81) * 2;
    const side = 0.057 * span * (0.102 + r() * 0.875) * (r() < 0.5 ? -1 : 1);
    return spine(tip, side, 0.044, 0.85, t < 0.12 || t > 0.86 ? 1.37 : 0.89);
  }
  const next = r() < 0.515 ? 1 : -1;
  const index = floor(216 * r());
  const root = 0.217 + ((index + r() * 0.32) * 0.782) / 216;
  const t = (root - 0.217) / 0.783;
  const spread = pow(sin(PI * pow(t, 0.88)), 0.9 + 0.204 * t);
  const down = 1 - Math.min(1, t * 6);
  const gap = sin(index * 0.498 + next) + 0.3 * sin(index * 7.18);
  const edge = gap > 1.12 ? 0.61 : 1 + 0.071 * gap + 0.018 * sin(7 * t);
  const v = r();
  const drift = 0.012 * (1 - v) + 0.312 * spread + 0.156 * down;
  const side = (1 - t) * 0.012 + v * edge * drift * (next < 0 ? 0.71 : 1.1);
  const length = root + v * (0.21 + next * 0.084) * (1 - root) ** 1.02 - 0.002;
  const z = 0.149 * sin(v * PI) * spread + next * 0.19 * side;
  const tone = next < 0 ? 0.46 : 0.78;
  const density = 0.52 + 0.32 * sin(index * 2.4);
  const glint = (v > 0.72 && next < 0 && index % 22 < 6) || (t > 0.79 && v > 0.93);
  const tuft = 0.0014 + 0.032 * pow(r(), 16) + down * 0.031;
  const point = spine(length, next * side, z, density, glint ? 1.45 : tone);
  point[0] += centered(r) * tuft;
  point[1] += centered(r) * tuft;
  return point;
}
