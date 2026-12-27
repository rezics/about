import type { Group } from 'three';
import { Stock, type Clock } from './paper';
import { etch, path, Print, type Point } from './print';

function ridge(sheet: Stock, line: Point[], z: (x: number) => number, color = 0xffffff) {
  const left = line[0]![0],
    right = line[line.length - 1]![0];
  sheet.cut([[left, -0.12], ...line, [right, -0.12]], z, 0.038, color, 0xfceac8, true);
}

function range(group: Group, clock: Clock, compact: boolean) {
  const ink = new Print(-4.48, -0.15, 4.48, 2.31, compact ? 109 : 185);
  const rocks = new Stock(ink);
  const crest: Point[] = [
    [-4.34, 0.87],
    [-3.88, 1.36],
    [-3.65, 1.421],
    [-3.432, 1.673],
    [-3.374, 1.636],
    [-3.183, 1.822],
    [-3.067, 1.705],
    [-3.011, 1.719],
    [-2.735, 1.484],
    [-2.644, 1.541],
    [-2.21, 1.166],
    [-2.05, 1.131],
    [-1.64, 1.386],
    [-1.56, 1.385],
    [-1.154, 1.121],
    [-0.923, 1.048],
    [-0.662, 1.176],
    [-0.46, 1.046],
    [-0.351, 1.082],
    [0, 0.945],
    [0.436, 1.132],
    [0.693, 1.341],
    [0.953, 1.179],
    [1.024, 1.21],
    [1.474, 1.105],
    [1.712, 1.286],
    [2.048, 1.53],
    [2.27, 1.696],
    [2.42, 1.862],
    [2.513, 1.941],
    [2.642, 2.131],
    [2.698, 2.062],
    [2.772, 2.098],
    [2.836, 1.977],
    [2.923, 1.936],
    [3.03, 1.804],
    [3.259, 1.659],
    [3.354, 1.503],
    [3.611, 1.452],
    [3.885, 1.206],
    [4.116, 1.322],
    [4.314, 1.129],
  ];
  ink.rect(-4.5, -0.13, 9, 2.6, ink.wash(0.44, 2.17, '#ace2d8', '#659fc1', '#2c60a5', '#143566'));
  ink.fill(
    'M2.654 2.138 L2.197 1.431 L2.482 1.72 L2.297 1.263 L2.814 1.792 L2.77 1.535 L3.12 1.175 L2.951 1.577 L3.557 1.329 L3.054 2.44 Z',
    '#102e6d84',
  );
  ink.fill(
    'M-3.18 1.857 L-3.516 1.203 L-3.246 1.435 L-3.334 1.193 L-2.995 1.543 L-2.351 1.032 L-2.721 1.663 Z',
    '#153e737c',
  );
  ink.fill(
    'M1.914 1.339 L2.291 1.727 L2.17 1.606 L2.503 1.965 L2.664 2.21 L3.078 1.946 L3.233 1.68 L2.914 1.867 L2.953 1.732 L2.778 1.941 L2.749 1.809 L2.651 2.04 L2.47 1.69 L2.503 1.871 L2.31 1.631 L2.327 1.7 Z',
    '#e5edd5',
  );
  ink.fill(
    'M-3.578 1.516 L-3.319 1.94 L-2.901 1.876 L-2.72 1.5 L-2.99 1.675 L-2.93 1.522 L-3.077 1.72 L-3.1 1.614 L-3.184 1.77 L-3.311 1.542 L-3.267 1.709 Z',
    '#c3dfd9',
  );
  const rand = etch(1914);
  for (let i = 0; i < 270; i++) {
    const x = rand() > 0.475 ? 2.72 : -3.13;
    const side = rand() > 0.45 ? 1 : -1;
    const distance = rand() * 0.87;
    const u = x + side * distance;
    const y = (x > 0 ? 2.022 : 1.729) - 0.8 * distance - rand() * 0.488;
    const len = 0.037 + 0.273 * rand();
    ink.stroke(
      path([
        [u, y],
        [u + side * 0.32 * len, y - 0.58 * len],
        [u + side * 0.87 * len, y - len],
      ]),
      side < 0 ? '#adedea5c' : '#0a357649',
      0.006 + rand() * 0.016,
    );
  }
  ink.stroke(path(crest), '#fff4ce', 0.024);
  for (let i = 0; i < 54; i++) {
    const x = 8.79 * rand() - 4.4,
      y = 0.78 + rand() * 0.623;
    ink.dot(x, y, 0.1 + rand() * 0.961, '#c4ece946', 0.003 + rand() * 0.008);
  }
  const depth = (x: number) => -1.58 + 0.066 * Math.abs(x);
  const fold = crest.findIndex((p) => p[0] === 0);
  ridge(rocks, crest.slice(0, fold + 1), depth);
  ridge(rocks, crest.slice(fold), depth);
  return rocks.mount(group, clock, 'Snow and foothills');
}

function foothills(group: Group, clock: Clock, compact: boolean) {
  const ink = new Print(-4.52, -0.15, 4.52, 1.68, compact ? 97 : 161);
  const land = new Stock(ink);
  const rand = etch(1904);
  const bank = (x: number) =>
    0.676 +
    0.815 * (Math.abs(x) / 4.58) ** 2.4 +
    0.092 * Math.cos(3.5 * x) -
    0.096 * Math.cos(2.28 * x + 0.08) +
    0.041 * Math.sin(5.37 * x);
  ink.rect(-4.54, -0.15, 9.08, 1.92, ink.wash(0.1, 1.47, '#669eb0', '#265888', '#153768', '#10224e'));
  for (let i = 0; i < 250; ++i) {
    const x = rand() * 9 - 4.5,
      y = bank(x);
    const h = 0.084 + 0.216 * rand();
    ink.fill(
      path(
        [
          [x - 0.052, y - h],
          [x, y],
          [x + 0.061, y - h],
        ],
        true,
      ),
      i % 3 ? '#23688481' : '#09285a88',
    );
  }
  for (let i = 0; i < 3; i++) {
    const line: Point[] = [];
    for (let j = 0; j <= 96; ++j) {
      const x = (j / 96) * 9 - 4.5;
      line.push([x, bank(x) - 0.24 - 0.1 * i + 0.13 * Math.sin(3.36 * x + i)]);
    }
    const border = path([[-4.5, -0.2], ...line, [4.5, -0.2]], true);
    ink.fill(border, i % 2 ? '#122f5899' : '#297386b3');
    ink.stroke(path(line), '#619594', 0.017);
  }
  // Shuttered houses give the view through the arches its own small scale.
  for (let i = 0; i < 126; i++) {
    const x = rand() * 8.6 - 4.3;
    const y = Math.min(bank(x) - 0.204, 0.246 + rand() * 0.161 + 0.147 * Math.sin(2.017 * x) ** 2);
    const size = 0.035 + rand() * 0.044;
    ink.rect(x, y, 0.82 * size, size, '#0a2552');
    ink.fill(
      path(
        [
          [x - 0.012, y + size],
          [x + 0.35 * size, y + 1.49 * size],
          [x + size, y + size],
        ],
        true,
      ),
      '#16233f',
    );
    if (i % 4) {
      ink.rect(x + 0.012, y + 0.018, 0.32 * size, 0.43 * size, '#ffd983');
      ink.bloom(x + 0.021, y + 0.029, 0.079, '#e8a95a77');
    }
  }
  for (const direction of [-1, 1]) {
    const line: Point[] = [];
    for (let i = 0; i <= 136; i++) {
      const x = ((direction * i) / 136) * 4.409;
      const shore = Math.max(0, (Math.abs(x) - 3.815) / 0.62);
      line.push([x, (bank(x) + 0.042 * rand()) * (1 - shore ** 1.6)]);
    }
    ink.stroke(path(line), '#c1e1ce', 0.027);
    ridge(land, line, (x) => -0.979 + 0.035 * Math.abs(x));
  }
  return land.mount(group, clock, 'Hillside village');
}

export function horizon(group: Group, clock: Clock, compact: boolean) {
  return [range(group, clock, compact), foothills(group, clock, compact)];
}
