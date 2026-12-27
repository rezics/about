import type { Group } from 'three';
import { rail, track, train } from './layout';
import { Stock, type Clock } from './paper';
import { etch, path, Print, type Point } from './print';

export function box(
  sheet: Stock,
  x: number,
  y: number,
  w: number,
  h: number,
  z: number,
  depth: number,
  face: number,
  edge = face,
  print = false,
) {
  sheet.cut(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ],
    z,
    depth,
    face,
    edge,
    print,
  );
}

function span(sheet: Stock, print: Print, x: number, pitch: number) {
  const left = x - pitch * 0.5,
    right = x + pitch * 0.5;
  const ring = (radius: number, i: number): Point => {
    const a = Math.PI * (1 - i / 32);
    return [x + radius * Math.cos(a), -0.697 + radius * Math.sin(a)];
  };
  const opening: Point[] = Array.from({ length: 33 }, (_, i) => ring(0.452, i));
  const arch: Point[] = [
    [left, -0.08],
    [left, -1.59],
    [x - 0.408, -1.59],
    [x - 0.452, -0.697],
    ...opening.slice(1),
    [x + 0.408, -1.59],
    [right, -1.59],
    [right, -0.08],
  ];
  // Radiating voussoirs around a real cut opening. Only the two ledges and
  // keystone project in front of the blockwork.
  print.stroke(path(opening), '#16223a', 0.187);
  for (let i = 0; i < 16; i++) {
    const start = 2 * i + 0.042,
      end = 2 * i + 1.964;
    const stone = path([ring(0.452, start), ring(0.544, start), ring(0.544, end), ring(0.452, end)], true);
    print.fill(stone, i % 3 ? '#996b51' : '#76554b');
    print.stroke(stone, '#ddaa64', 0.008);
  }
  print.stroke(path(opening), '#ffe3a2', 0.026);
  sheet.cut(arch, 0.237, 0.423, 0xffffff, 0x3e3450, (u, v) =>
    print.uv(u, Math.max(v, rail.foot - rail.height - rail.grade * u)),
  );
  sheet.cut(
    [
      [x - 0.068, -0.147],
      [x + 0.068, -0.147],
      [x + 0.034, -0.263],
      [x - 0.034, -0.263],
    ],
    0.26,
    0.024,
    0xd6a05c,
    0xffd897,
  );
  for (const side of [-1, 1]) {
    const u = x + side * (pitch * 0.5 - 0.055);
    box(sheet, u - 0.055, -1.59, 0.11, 0.877, 0.252, 0.022, 0x213354, 0x986a49);
    box(sheet, u - 0.072, -0.768, 0.144, 0.057, 0.267, 0.054, 0x9a6650, 0xffd18a);
    box(sheet, u - 0.066, -0.715, 0.132, 0.022, 0.265, 0.041, 0xe7b473);
    box(sheet, u - 0.061, -1.588, 0.122, 0.652, 0.261, 0.041, 0x182944, 0x856452);
  }
}

export function viaduct(group: Group, clock: Clock, compact: boolean) {
  const brick = new Print(-3.95, -1.6, 3.95, 0.1, compact ? 135 : 205);
  const masonry = new Stock(brick, track);
  const rand = etch(1891);
  brick.rect(-4, -1.6, 8, 1.69, brick.wash(-1.29, -0.01, '#0c1a32', '#182e48', '#364365', '#513d3d'));
  for (let row = 0; row < 18; row++) {
    const y = -0.094 - 0.078 * row;
    for (let j = 0; j < 52; j++) {
      const x = j * 0.156 - 4.076 + (row % 2) * 0.078;
      brick.rect(x, y, 0.154, 0.076, rand() > 0.45 ? '#d8924b21' : '#08112b33');
      brick.rect(x, y, 0.154, 0.008, '#1017349f');
    }
  }
  const { pitch } = rail;
  const length = 7 * pitch;
  for (let i = -3; i <= 3; i++) span(masonry, brick, pitch * i, pitch);
  const beam = (y: number, h: number, z: number, d: number, color: number, edge = color) =>
    box(masonry, -length / 2, y, length, h, z, d, color, edge);
  beam(-0.143, 0.048, 0.273, 0.514, 0x3b2c2f, 0xc9965d);
  beam(-0.103, 0.023, 0.276, 0.52, 0xeeb96c, 0xf6dba2);
  beam(-0.082, 0.028, 0.255, 0.501, 0x6a4740, 0x8e6955);
  for (let i = 0; i < 66; i++) {
    const x = -0.5 * length + (i * length) / 66;
    const covered = x > -3.62 + train.coupling && x < 2.11 + train.coupling;
    box(masonry, x, -0.056, 0.059, 0.029, 0.248, 0.49, 0x613c31, covered ? 0x694336 : 0xcea35c);
  }
  for (const s of [-1, 1]) beam(-0.031, 0.036, s * 0.164, 0.031, 0x483637, 0xf1d29d);
  return masonry.mount(group, clock, 'Seven arch viaduct');
}
