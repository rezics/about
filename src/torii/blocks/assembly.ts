import { Color, Float32BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry } from 'three';
import { plaque, postRadius, postX, roof, sweep, tie } from '../architecture';
import { plateAt, plateStart } from '../mosaic';
import type { GatePart } from '../types';

type Point = [number, number];
type Profile = (u: number) => Point;
type Finish = GatePart['finish'];

interface Course {
  top: Profile;
  bottom: Profile;
  depth: number;
  finish: Finish;
  count: number;
  round?: boolean;
  z?: number;
}

// 768 blocks in each of three interlocked layers. This divides evenly
// into both mosaics (six pieces per landscape tile, eight per portrait tile).
const faceCount = 768;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function courses() {
  const rows: Course[] = [];
  function band(x0: number, x1: number, y0: number, y1: number, depth: number,
    finish: Finish, columns: number, levels: number, z = 0) {
    const line = (y: number): Profile => u => [mix(x0, x1, u), y];
    for (let i = 0; i < levels; i++) {
      const bottom = line(mix(y0, y1, i / levels)), top = line(mix(y0, y1, (i + 1) / levels));
      rows.push({ top, bottom, depth, count: columns, finish, z });
    }
  }

  // The outer faces of each 4 x 3 section wrap around the shaft. Keep
  // the radius of a collar constant and taper the shaft between collars.
  for (const sign of [-1, 1]) {
    function post(low: number, high: number, levels: number, finish: Finish, radius?: number) {
      const ring = (y: number): Profile => u => [sign * postX(y) + (radius ?? postRadius(y)) * (2 * u - 1), y];
      for (let i = 0; i < levels; i++) {
        const a = mix(low, high, i / levels), b = mix(low, high, (i + 1) / levels);
        const depth = 2 * (radius ?? postRadius((a + b) * .5));
        rows.push({ top: ring(b), bottom: ring(a), depth, count: 4, finish, round: true });
      }
    }
    post(0, .5, 3, 'black', .312);
    post(.5, .55, 1, 'gold', .315);
    post(.55, .75, 2, 'red', .294);
    post(.75, .78, 1, 'gold', .298);
    post(.78, 4.66, 28, 'red');
    post(4.66, 4.705, 1, 'gold', .307);
    post(4.705, 4.785, 1, 'black', .325);
    post(4.785, 4.90, 1, 'red', .31);
  }

  // Seat the tie in the two posts, with projecting, capped tenons.
  const y0 = tie.y, y1 = y0 + tie.height;
  const x = postX(y0 + tie.height / 2), r = postRadius(y0 + tie.height / 2) * .78;
  band(r - x, x - r, y0, y1, tie.depth, 'red', 25, 3);
  for (const sign of [-1, 1]) {
    function end(a: number, b: number, width: number, finish: Finish, count: number) {
      const left = sign > 0 ? a : -b;
      band(left, left + b - a, y0, y1, width, finish, count, 3);
    }
    end(x + r, tie.half - .16, tie.depth, 'red', 5);
    end(tie.half - .16, tie.half - .12, tie.depth + .03, 'gold', 1);
    end(tie.half - .12, tie.half + .055, tie.depth + .042, 'black', 1);
    const key = sign * (x + .37);
    band(key - .195, key + .195, y1, y1 + .08, .209, 'red', 4, 1);
  }

  // A narrow bronze bezel frames the joint between strut and tablet.
  const half = plaque.width * .407, inset = half - .025, z = plaque.depth * .5 + .045;
  const center = (plaque.bottom + plaque.top) * .5;
  const bottom = center - .342, top = center + .342;
  band(-plaque.width / 2, plaque.width / 2, y1, roof[0].y, plaque.depth, 'red', 4, 7);
  band(-inset, inset, bottom + .026, top - .026, .079, 'black', 1, 1, z);
  for (const left of [-half, inset]) {
    band(left, left + .025, bottom + .026, top - .026, .09, 'gold', 1, 4, z);
  }
  for (const y of [bottom, top - .026]) {
    band(-half, half, y, y + .026, .09, 'gold', 4, 1, z);
  }

  // Allocate the remaining blocks along the swept eaves. Make the
  // brass fillets longer than the red blocks they join.
  const used = rows.reduce((sum, row) => sum + row.count, 0);
  const weights = { lintel: [1, 1.1, 1], fillet: [.72], eaves: [1.1], rim: [.75], cap: [1] };
  const total = roof.flatMap(({ name }) => weights[name]).reduce((sum, n) => sum + n, 0);
  let weight = 0;
  for (const part of roof) {
    const line = (y: number): Profile => u => {
      const x = part.half * (2 * u - 1);
      return [x, y + sweep(x)];
    };
    const levels = weights[part.name];
    for (const [i, n] of levels.entries()) {
      const previous = Math.round(weight);
      weight += n * (faceCount - used) / total;
      const count = Math.round(weight) - previous;
      const bottom = line(part.y + part.height * i / levels.length);
      const top = line(part.y + part.height * (i + 1) / levels.length);
      rows.push({ top, bottom, depth: part.depth, finish: part.finish, count });
    }
  }
  return rows;
}

interface Block {
  x: number;
  y: number;
  layer: number;
  index: number;
}

// Recursive spatial partitioning keeps adjacent blocks together in transit.
function destinations(blocks: Block[], portrait: boolean) {
  const columns = portrait ? 24 : 72;
  const rows = portrait ? 96 : 32;
  const result = new Float32Array(blocks.length * 3);
  const colors = new Float32Array(blocks.length * 3);
  const color = new Color();
  function assign(start: number, x: number, y: number, w: number, h: number) {
    if (w * h === 1) {
      const index = blocks[start]!.index * 3;
      const col = Math.floor(x / (portrait ? 2 : 3));
      const row = Math.floor(y / (portrait ? 4 : 2));
      const plate = plateAt(col, row, portrait);
      color.set(plate.color).toArray(colors, index);
      result[index + 2] = plateStart((col + .5) / (portrait ? 12 : 24), (row + .5) / (portrait ? 24 : 16));
      result[index] = (x + .5) / columns;
      result[index + 1] = (y + .5) / rows;
      return;
    }
    const horizontal = w > h;
    const first = Math.floor((horizontal ? w : h) / 2);
    const next = blocks.slice(start, start + w * h);
    next.sort(horizontal ? (a, b) => a.x - b.x : (a, b) => b.y - a.y);
    for (let i = 0; i < next.length; i++) blocks[start + i] = next[i]!;
    if (horizontal) {
      assign(start, x, y, first, h);
      assign(start + first * h, x + first, y, w - first, h);
    } else {
      assign(start, x, y, w, first);
      assign(start + w * first, x, y + first, w, h - first);
    }
  }
  blocks.sort((a, b) => a.layer - b.layer);
  for (let i = 0; i < 3; i++) {
    if (portrait) assign(i * faceCount, 0, i * rows / 3, columns, rows / 3);
    else assign(i * faceCount, i * columns / 3, 0, columns / 3, rows);
  }
  return { grid: new InstancedBufferAttribute(result, 3), color: new InstancedBufferAttribute(colors, 3) };
}

// Each corner has one vertex per face. The vertex shader insets these by
// a fixed physical bevel width. Bridge adjacent faces and cap the corners.
function chamferedBox() {
  const geometry = new InstancedBufferGeometry();
  const position: number[] = [], normal: number[] = [], index: number[] = [];
  const quad = (a: number, b: number, c: number, d: number, sign: number) => {
    if (sign > 0) index.push(a, b, c, a, c, d);
    else index.push(a, c, b, a, d, c);
  };
  for (let corner = 0; corner < 8; corner++) {
    const sign = (k: number) => corner & (1 << k) ? 1 : -1;
    const first = corner * 3;
    if (sign(0) * sign(1) * sign(2) > 0) index.push(first, first + 1, first + 2);
    else index.push(first, first + 2, first + 1);
    for (let k = 0; k < 3; k++) {
      position.push(sign(0), sign(1), sign(2));
      normal.push(k === 0 ? sign(0) : 0, k === 1 ? sign(1) : 0, k === 2 ? sign(2) : 0);
      const a = (k + 1) % 3, b = (k + 2) % 3;
      if (sign(a) < 0 && sign(b) < 0) {
        const da = 3 << a, db = 3 << b, p = first + k;
        if (k !== 2) quad(p, p + da, p + da + db, p + db, sign(k));
        else {
          // Four cut facets meet on the front and back of each block.
          const apex = sign(k) > 0 ? 25 : 24;
          const loop = [p, p + da, p + da + db, p + db, p];
          if (sign(k) < 0) loop.reverse();
          for (let i = 0; i < 4; i++) index.push(loop[i]!, loop[i + 1]!, apex);
        }
      }
      if (sign(k) < 0) {
        const next = first + (3 << k);
        quad(first + a, first + b, next + b, next + a, sign(a) * sign(b));
      }
    }
  }
  position.push(0, 0, -1, 0, 0, 1);
  normal.push(0, 0, -1, 0, 0, 1);
  geometry.setAttribute('position', new Float32BufferAttribute(position, 3));
  geometry.setAttribute('normal', new Float32BufferAttribute(normal, 3));
  geometry.setIndex(index);
  return geometry;
}

export function assembly() {
  const rows = courses();
  const top: number[] = [], bottom: number[] = [], body: number[] = [], blocks: Block[] = [];
  let seed = 1937;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const section: number[] = [];
  for (const row of rows) {
    const { count } = row;
    for (let layer = -1; layer <= 1; layer++) {
      let u = 0;
      for (let i = 0; i < count; i++) {
        const offset = row.round ? 0 : .39 * (random() - .5);
        const v = i + 1 === count ? 1 : (i + 1 + offset) / count;
        const a = row.top(u), b = row.top(v);
        const c = row.bottom(u), d = row.bottom(v);
        top.push(...a, ...b);
        bottom.push(...c, ...d);
        const depth = row.depth / 3;
        const finish = row.finish === 'black' ? 1 : row.finish === 'gold' ? 2 : 0;
        body.push(depth, layer, finish, random());
        section.push(u * 2 - 1, v * 2 - 1, row.z ?? 0, row.round ? 1 : 0);
        blocks.push({
          x: (a[0] + b[0] + c[0] + d[0]) * .25,
          y: (a[1] + b[1] + c[1] + d[1]) * .25,
          layer,
          index: blocks.length,
        });
        u = v;
      }
    }
  }

  const geometry = chamferedBox();
  geometry.instanceCount = blocks.length;
  geometry.setAttribute('aTop', new InstancedBufferAttribute(new Float32Array(top), 4));
  geometry.setAttribute('aBottom', new InstancedBufferAttribute(new Float32Array(bottom), 4));
  geometry.setAttribute('aSection', new InstancedBufferAttribute(new Float32Array(section), 4));
  geometry.setAttribute('aBody', new InstancedBufferAttribute(new Float32Array(body), 4));
  const wide = destinations(blocks, false), tall = destinations(blocks, true);
  geometry.setAttribute('aWide', wide.grid);
  geometry.setAttribute('aTall', tall.grid);
  geometry.setAttribute('aWideColor', wide.color);
  geometry.setAttribute('aTallColor', tall.color);
  return geometry;
}
