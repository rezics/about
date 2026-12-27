import type { Group } from 'three';
import { box } from './bridge';
import { train, track, type XYZ } from './layout';
import { Stock, type Clock } from './paper';
import { etch, path, Print, rayStar, type Point } from './print';

const brass = 0xe8a64a,
  gilt = 0xffde8b,
  steel = 0x32425d;
const iron = 0x121b2e,
  coal = 0x091128,
  red = 0xb82c1d;

/** The boiler, castings and funnel are rolled card, faceted to catch a strip of sky. */
function tube(
  sheet: Stock,
  axis: 'x' | 'y',
  x: number,
  y: number,
  z: number,
  length: number,
  from: number,
  to: number,
  color: number,
  cap = color,
) {
  const at = (a: number, radius: number, travel: number): XYZ => {
    const vertical = Math.cos(a) * radius,
      sideways = Math.sin(a) * radius;
    return axis === 'x' ? [x + travel, y + vertical, z + sideways] : [x + vertical, y + travel, z + sideways];
  };
  const center = sheet.point(at(0, 0, length), cap, 0.88);
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI) / 9,
      b = a + Math.PI / 9;
    const light = Math.max(0, Math.cos(0.5 * (a + b) - (axis === 'x' ? -0.03 : 2.5)));
    const edge = 1.05 * light ** 6;
    const va = at(a, to, length),
      vb = at(b, to, length);
    sheet.quad(at(a, from, 0), at(b, from, 0), vb, va, color, 0.53 + 0.35 * light + edge);
    sheet.triangle(center, sheet.point(va, cap), sheet.point(vb, cap));
  }
}

function wheel(sheet: Stock, x: number, radius: number, deep: boolean) {
  const z = deep ? 0.206 : 0.186;
  const y = radius + 0.008;
  const at = (i: number, r: number): Point => [
    x + r * Math.cos((i * Math.PI) / 10),
    y + r * Math.sin((i * Math.PI) / 10),
  ];
  const face = Array.from({ length: 20 }, (_, i) => at(i, radius));
  sheet.cut(face, z, 0.089, coal, steel);
  const edge = (i: number, r: number, offset: number): XYZ => [...at(i, r * radius), z + offset];
  for (let i = 0; i < 20; ++i) {
    const gain = 0.8 + 0.24 * Math.sin((i * Math.PI) / 10);
    sheet.quad(
      edge(i, 1, 0.004),
      edge(i + 1, 1, 0.004),
      edge(i + 1, 0.88, 0.004),
      edge(i, 0.88, 0.004),
      deep ? 0xaf7542 : 0x6d7890,
      gain,
    );
    if (i % 2) continue;
    sheet.quad(
      edge(i - 0.5, 0.2, 0.006),
      edge(i + 0.5, 0.2, 0.006),
      edge(i + 0.22, 0.88, 0.006),
      edge(i - 0.22, 0.88, 0.006),
      deep ? red : steel,
      1.1 * gain,
    );
  }
  sheet.cut(
    Array.from({ length: 10 }, (_, i) => at(i * 2, radius * 0.248)),
    z + 0.02,
    0.022,
    deep ? gilt : 0xc4934a,
    brass,
  );
}

function lamp(print: Print, x: number, y: number, width: number, height: number) {
  const arch = new Path2D();
  arch.moveTo(x, y);
  arch.lineTo(x + width, y);
  arch.lineTo(x + width, y + height * 0.88);
  arch.quadraticCurveTo(x + width * 0.5, y + height * 1.11, x, y + height * 0.88);
  arch.closePath();
  print.stroke(arch, '#f5b855', 0.035);
  print.stroke(arch, '#54291c', 0.021);
  print.fill(arch, print.wash(y, y + height, '#de691f', '#ffca55', '#fff0ae', '#ffb446'));
  print.rect(x, y + 0.72 * height, width, 0.011, '#a44f22');
  print.bloom(x + width / 2, y + height * 0.6, height * 0.76, '#ffdc7384');
}

function carriage(sheet: Stock, print: Print, x: number) {
  const y = 0.198,
    width = 1.207;
  box(sheet, x + 0.084, 0.143, width - 0.17, 0.118, 0.171, 0.332, coal, brass);
  for (const dx of [0.142, 0.348, 0.856, 1.062]) wheel(sheet, x + dx, 0.097, false);
  print.rect(x, y, width, 0.522, print.wash(y, y + 0.5, '#1b1d35', '#7d3022', '#962d1e', '#702824'));
  for (const h of [0.038, 0.097, 0.163, 0.411, 0.45]) {
    print.rect(x, y + h, width, 0.012, '#efaf54');
  }
  for (let i = 0; i < 6; ++i) {
    const left = x + 0.06 + 0.184 * i;
    lamp(print, left, y + 0.186, 0.145, 0.209);
    const curtain = 0.024 + 0.014 * (1 + Math.sin(19 * left));
    print.rect(left, y + 0.188, curtain, 0.177, '#9136196b');
    print.rect(left + 0.132, y + 0.188, 0.011, 0.176, '#862f1d58');
    print.rect(left, y + 0.27, 0.145, 0.006, '#ca713750');
    print.rect(left - 0.022, y + 0.046, 0.007, 0.361, '#faca6e');
    print.rect(left - 0.016, y + 0.054, 0.01, 0.342, '#552129');
    print.rect(left, y + 0.108, 0.144, 0.039, '#542126');
  }
  for (const dx of [0.023, 1.17]) print.rect(x + dx, y + 0.049, 0.014, 0.379, '#ffbc60');
  box(sheet, x, y, width, 0.47, 0.199, 0.399, 0xffffff, 0x502630, true);
  box(sheet, x - 0.025, y + 0.448, width + 0.05, 0.046, 0.224, 0.446, 0x131e36, 0x4e6074);
  box(sheet, x + 0.014, y + 0.493, width - 0.028, 0.055, 0.179, 0.352, 0x233047, 0x58768a);
  box(sheet, x + 0.118, y + 0.55, width - 0.236, 0.028, 0.109, 0.223, steel, 0xa58865);
  for (const dx of [0.28, 0.58, 0.88]) {
    box(sheet, x + dx, y + 0.557, 0.054, 0.053, 0.044, 0.086, iron, 0x7d8294);
  }
  box(sheet, x + width, 0.282, 0.105, 0.284, 0.17, 0.332, coal, steel);
  box(sheet, x - 0.022, 0.208, width + 0.044, 0.034, 0.213, 0.431, iron, brass);
}

function tender(sheet: Stock, print: Print) {
  for (const x of [-0.882, -0.698, -0.487, -0.303]) wheel(sheet, x, 0.09, false);
  box(sheet, -0.979, 0.163, 0.813, 0.083, 0.181, 0.372, iron, steel);
  box(sheet, -0.963, 0.231, 0.77, 0.321, 0.189, 0.388, 0xffffff, 0x233957, true);
  print.rect(-0.97, 0.226, 0.802, 0.342, print.wash(0.238, 0.544, '#101d34', '#223550', '#123142'));
  print.stroke('M-.917 .266 H-.24 V.514 H-.917 Z', '#d59645', 0.012);
  print.fill(path(rayStar(-0.573, 0.386, 0.101, 8), true), '#ffda78');
  for (const x of [-0.842, -0.415]) print.rect(x, 0.38, 0.114, 0.012, '#e9ac57');
  box(sheet, -0.982, 0.545, 0.798, 0.04, 0.205, 0.401, steel, brass);
  const rand = etch(1922);
  for (let i = 0; i < 24; i++) {
    const x = -0.916 + rand() * 0.621,
      y = 0.535 + rand() * 0.041;
    const r = 0.032 + rand() * 0.052;
    sheet.cut(
      [
        [x, y],
        [x + 0.34 * r, y + 1.05 * r],
        [x + 0.79 * r, y + 1.19 * r],
        [x + 1.32 * r, y + 0.93 * r],
        [x + 1.47 * r, y],
      ],
      0.119 + 0.03 * rand(),
      0.221,
      coal,
      steel,
    );
  }
}

function smokebox(sheet: Stock) {
  // Barrel, cladding bands and outside pipework.
  tube(sheet, 'x', 0.455, 0.514, 0, 1.4, 0.213, 0.224, 0x25324a);
  for (const x of [0.521, 0.852, 1.281, 1.704, 1.821]) {
    tube(sheet, 'x', x, 0.514, 0, 0.035, 0.228, 0.228, brass);
  }
  tube(sheet, 'x', 1.854, 0.514, 0, 0.081, 0.221, 0.211, iron, iron);
  tube(sheet, 'x', 1.931, 0.514, 0, 0.031, 0.181, 0.17, brass, iron);
  tube(sheet, 'x', 1.958, 0.514, 0, 0.044, 0.054, 0.048, brass, gilt);
  box(sheet, 0.468, 0.5, 1.382, 0.024, 0.239, 0.036, brass, gilt);
  for (const x of [0.682, 1.265, 1.731]) {
    box(sheet, x, 0.486, 0.023, 0.073, 0.247, 0.031, brass, gilt);
  }
  // Steam dome, whistle and flared chimney.
  for (const x of [0.816, 1.193]) {
    const r = x < 1 ? 0.125 : 0.092;
    tube(sheet, 'y', x, 0.68, 0, 0.088, r, r, steel, iron);
    tube(sheet, 'y', x, 0.755, 0, 0.027, r * 1.04, r * 1.06, brass);
    tube(sheet, 'y', x, 0.782, 0, 0.085, r, r * 0.72, 0x364360);
    tube(sheet, 'y', x, 0.862, 0, 0.018, r * 0.73, r * 0.43, brass);
  }
  tube(sheet, 'y', 0.594, 0.698, 0.02, 0.157, 0.031, 0.028, brass);
  tube(sheet, 'y', train.chimney, 0.674, 0, 0.082, 0.147, 0.094, brass);
  tube(sheet, 'y', train.chimney, 0.74, 0, 0.245, 0.087, 0.116, iron);
  tube(sheet, 'y', train.chimney, 0.951, 0, 0.069, 0.118, 0.168, steel);
  tube(sheet, 'y', train.chimney, 1.02, 0, 0.03, 0.167, 0.151, brass, coal);
  tube(sheet, 'y', train.chimney, 1.047, 0, 0.031, 0.121, 0.127, iron, coal);
  // A lit headlamp above the smokebox door.
  tube(sheet, 'x', 1.812, 0.743, 0, 0.159, 0.081, 0.08, brass, gilt);
  tube(sheet, 'x', 1.964, 0.743, 0, 0.041, 0.068, 0.051, 0xffdc69, 0xfff9c1);
}

function engine(sheet: Stock, print: Print) {
  box(sheet, -0.19, 0.202, 2.126, 0.124, 0.148, 0.304, coal, steel);
  box(sheet, -0.215, 0.309, 2.205, 0.053, 0.23, 0.462, red, 0xec8e33);
  box(sheet, -0.224, 0.357, 2.232, 0.028, 0.239, 0.478, iron, brass);
  for (const x of [0.093, 0.515, 0.937]) wheel(sheet, x, 0.204, true);
  for (const x of [1.321, 1.695]) wheel(sheet, x, 0.137, true);
  // Coupling rods, crank pins and cylinder.
  box(sheet, 0.032, 0.164, 0.907, 0.036, 0.256, 0.024, 0xbcc9c1, 0xe5d09e);
  sheet.cut(
    [
      [0.507, 0.163],
      [0.51, 0.201],
      [1.39, 0.312],
      [1.411, 0.263],
    ],
    0.275,
    0.027,
    0xb76d3b,
    gilt,
  );
  for (const x of [0.062, 0.486, 0.904]) {
    const bolt = Array.from({ length: 6 }, (_, i): Point => {
      const theta = (i * Math.PI) / 3;
      return [x + 0.03 * Math.cos(theta), 0.186 + 0.03 * Math.sin(theta)];
    });
    sheet.cut(bolt, 0.289, 0.019, gilt, steel);
  }
  tube(sheet, 'x', 1.266, 0.282, 0.205, 0.281, 0.088, 0.09, iron, brass);
  tube(sheet, 'x', 1.223, 0.282, 0.205, 0.054, 0.079, 0.079, brass);
  // Cab and arched windows.
  print.rect(-0.169, 0.379, 0.691, 0.535, print.wash(0.391, 0.914, '#11212d', '#285068', '#102837'));
  print.rect(-0.105, 0.439, 0.534, 0.025, '#e39438');
  lamp(print, -0.098, 0.509, 0.229, 0.274);
  lamp(print, 0.207, 0.509, 0.211, 0.274);
  print.rect(0.271, 0.518, 0.013, 0.254, '#85532c');
  for (const x of [-0.147, 0.159, 0.448]) print.rect(x, 0.391, 0.018, 0.471, '#ffbf58');
  box(sheet, -0.166, 0.382, 0.648, 0.451, 0.212, 0.422, 0xffffff, 0x172544, true);
  box(sheet, -0.236, 0.826, 0.78, 0.049, 0.266, 0.529, coal, 0xa57046);
  box(sheet, -0.213, 0.868, 0.751, 0.053, 0.225, 0.45, 0x1c2b45, steel);
  box(sheet, -0.126, 0.918, 0.576, 0.049, 0.156, 0.303, steel, 0x79524c);
  box(sheet, -0.125, 0.961, 0.574, 0.025, 0.161, 0.31, 0x19243a, 0xaf854d);
  smokebox(sheet);
  // Slotted pilot and red buffer beam.
  box(sheet, 1.952, 0.221, 0.117, 0.114, 0.225, 0.45, red, brass);
  for (let i = -4; i <= 4; ++i) {
    const tip = 2.272 - 0.028 * Math.abs(i);
    sheet.cut(
      [
        [1.978, 0.25],
        [tip, 0.065],
        [tip - 0.046, 0.06],
        [1.952, 0.213],
      ],
      i * 0.053 + 0.01,
      0.027,
      i % 2 ? 0x5d2a2b : red,
      0xe6944d,
    );
  }
}

export function railroad(group: Group, clock: Clock, compact: boolean) {
  const print = new Print(-3.64, 0.089, 0.565, 1, compact ? 188 : 329);
  const parts = new Stock(print, (x, y, z) => track(x + train.coupling, y, z));
  carriage(parts, print, -3.563);
  carriage(parts, print, -2.276);
  tender(parts, print);
  engine(parts, print);
  return parts.mount(group, clock, 'Night train');
}
