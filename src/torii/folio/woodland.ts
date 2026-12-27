import type { Group } from 'three';
import { bankDepth } from './layout';
import { Stock, type Clock } from './paper';
import { etch, path, Print, type Point } from './print';

function cedar(ink: Print, cell: number) {
  const rand = etch(911 + cell);
  const x = cell + 0.5;
  const right: Point[] = [],
    left: Point[] = [];
  ink.rect(cell, 0, 1, 2.1, ink.wash(0.17, 2.06, '#061832', '#073357', '#16536a', '#0b345a'));
  ink.fill(
    path(
      [
        [x - 0.037, 0],
        [x - 0.016, 1.97],
        [x + 0.043, 0],
      ],
      true,
    ),
    '#13172b',
  );
  for (const direction of [-1, 1]) {
    const boundary = direction > 0 ? right : left;
    for (let i = 0; i < 15; i++) {
      const t = (i + 0.36) / 15;
      const h = 2.01 - 1.61 * t + 0.048 * (rand() - 0.5);
      const w = direction * (0.036 + 0.392 * t) * (0.712 + 0.285 * rand());
      const base = x + 0.086 * Math.sin(0.36 * i + cell) * (1 - t);
      boundary.push(
        [base + 0.36 * w, h + 0.082],
        [base + w * 0.742, h + 0.014],
        [base + w, h - 0.092],
        [base + w * 0.68, h - 0.055],
        [base + w * 0.705, h - 0.132],
        [base + w * 0.49, h - 0.088],
      );
      const shadow = path(
        [
          [x, h + 0.088],
          [base + w, h - 0.14],
          [base + w * 0.53, h - 0.104],
          [x, h - 0.074],
        ],
        true,
      );
      ink.fill(shadow, '#051834b4');
      for (let j = 0; j < 8; j++) {
        const at = rand();
        const u = base + at * w,
          y = h + 0.065 - at * 0.148 + rand() * 0.023;
        const stroke: Point[] = [
          [u, y],
          [u + direction * 0.028, y - 0.032],
          [u + direction * 0.063, y - 0.04],
        ];
        ink.stroke(path(stroke), j % 5 ? '#409d9d8a' : '#e8c7769a', 0.007 + rand() * 0.006);
      }
    }
    boundary.push([x + direction * 0.034, 0.264], [x + direction * 0.048, 0]);
  }
  const contour: Point[] = [[x + 0.074 * Math.sin(cell), 2.073], ...right, ...left.reverse()];
  ink.stroke(path(contour, true), '#d9e8bd', 0.017);
  return contour;
}

function grove(group: Group, clock: Clock, compact: boolean) {
  const ink = new Print(0, -0.01, 3, 2.09, compact ? 148 : 241);
  const forest = new Stock(ink);
  const cuts = [0, 1, 2].map((cell) => cedar(ink, cell));
  // Alternating planes turn each stand into a freestanding fold-out.
  const trees = [
    [-4.18, 1.176, -0.278],
    [-3.79, 2.086, -0.078],
    [-3.41, 1.247, 0.15],
    [-3.953, 1.332, 0.33],
    [-4.192, 0.917, 0.612],
    [-3.646, 1.056, 0.733],
    [-3.248, 0.83, 0.926],
    [-2.962, 0.54, 1.049],
    [3.521, 1.541, 0.633],
    [4.05, 1.976, 0.787],
    [3.69, 1.902, 1.149],
    [4.208, 1.381, 1.317],
    [3.347, 1.165, 1.382],
    [3.788, 1.221, 1.502],
    [3.123, 0.794, 1.642],
    [2.76, 0.689, 1.78],
  ] as const;
  trees.forEach(([x, h, z], i) => {
    const cell = i % 3,
      center = cell + 0.5;
    const sx = (0.41 + 0.083 * (i % 4)) * h * (i % 2 ? 1 : -1),
      sy = 0.5 * h;
    const contour = cuts[cell]!.map(([u, v]): Point => [x + (u - center) * sx, v * sy]);
    forest.cut(
      contour,
      (u) => z + 0.28 * (u - x),
      0.024,
      i % 3 ? 0xffffff : 0xdce7fa,
      0xe9e2b6,
      (u, v) => ink.uv(center + (u - x) / sx, v / sy),
    );
  });
  return forest.mount(group, clock, 'Folded cedars');
}

function banks(group: Group, clock: Clock, compact: boolean) {
  const ink = new Print(1.26, -0.11, 4.534, 1.42, compact ? 156 : 233);
  const islands = new Stock(ink);
  const rand = etch(19);
  const cliff: Point[] = [
    [1.31, 0.04],
    [1.61, 0.196],
    [1.75, 0.169],
    [1.956, 0.241],
    [2.161, 0.284],
    [2.457, 0.459],
    [2.594, 0.428],
    [2.796, 0.54],
    [2.924, 0.531],
    [3.121, 0.832],
    [3.269, 0.847],
    [3.545, 1.024],
    [3.793, 1.223],
    [4.096, 1.253],
    [4.183, 1.178],
    [4.342, 1.008],
    [4.401, 0.857],
    [4.265, 0.576],
    [4.372, 0.46],
    [4.432, 0.204],
    [4.312, 0.013],
    [4.04, -0.086],
    [1.31, -0.086],
  ];
  ink.rect(1.24, -0.13, 3.3, 1.68, ink.wash(0.13, 1.14, '#06132e', '#0c3055', '#205768', '#308184'));
  ink.fill(
    'M1.342 .104 Q2.031 .086 2.664 .354 L2.598 .235 L3.218 .61 L3.098 .369 L3.831 .773 L3.673 .579 L4.306 .714 L4.432 .583 L4.549 .104 L3.76 .019 Z',
    '#061c3b',
  );
  for (let i = 0; i < 158; i++) {
    const x = 1.79 + rand() * 2.691,
      y = 0.14 + rand() * (0.19 + 0.38 * (x - 1.8));
    const w = 0.026 + rand() * 0.116,
      h = 0.044 + rand() * 0.098;
    ink.fill(
      path(
        [
          [x - w, y - h],
          [x - w * 0.24, y],
          [x + w * 0.42, y + 0.25 * h],
          [x + w, y - h * 0.749],
        ],
        true,
      ),
      i % 4 ? '#09183777' : '#206776aa',
    );
    ink.stroke(
      path([
        [x - w, y - h],
        [x - w * 0.24, y],
        [x + w * 0.42, y + 0.25 * h],
      ]),
      i % 6 ? '#57969f' : '#dbb469',
      0.008,
    );
  }
  for (let i = 0; i < 226; i++) {
    const x = 2.485 + rand() * 1.805,
      y = 0.237 + rand() * (0.264 + 0.483 * (x - 2.46));
    const r = 0.011 + 0.012 * rand();
    ink.dot(x, y, r, i % 4 ? '#2f856f' : '#f6ba55', 0.8 * r);
  }
  ink.stroke(path(cliff, true), '#f1dfb1', 0.032);
  for (const side of [-1, 1]) {
    for (const layer of [0, 1]) {
      const height = layer ? 0.516 : side < 0 ? 0.904 : 1;
      const reach = side < 0 ? -0.08 : 0.12;
      const point = ([x, y]: Point): Point => [side * (x + reach), y * height];
      const z = (x: number) => bankDepth(side, layer, x);
      islands.cut(cliff.map(point), z, 0.055, layer ? 0x9fbbc7 : 0xffffff, 0xe0cba4, (x, y) =>
        ink.uv(side * x - reach, y / height),
      );
    }
  }
  return islands.mount(group, clock, 'Carved river banks');
}

export function woodland(group: Group, clock: Clock, compact: boolean) {
  return [grove(group, clock, compact), banks(group, clock, compact)];
}
