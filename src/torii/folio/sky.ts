import type { Group } from 'three';
import { Stock, type Clock } from './paper';
import { etch, path, Print, rayStar, type Point } from './print';

const radius = 4.34,
  altitude = 4.02;
const fold = (x: number) => -2.34 + Math.abs(x) * 0.156;
const stars = [
  { x: -0.8, y: 3.05, size: 0.431, foil: 0x8bceff, rim: '#95ddff', core: '#e6ffff' },
  { x: 0.97, y: 2.35, size: 0.382, foil: 0xffbc3b, rim: '#ffc65c', core: '#fff3af' },
];

function arch(side: number, increase = 0): Point[] {
  const contour: Point[] = [
    [0, -0.09],
    [side * (radius + increase), -0.09],
  ];
  for (let i = 0; i <= 92; i++) {
    const t = (i * Math.PI) / 184;
    contour.push([side * (radius + increase) * Math.cos(t), (altitude + increase) * Math.sin(t)]);
  }
  return contour;
}

function river(sky: Print) {
  const rand = etch(1918);
  const route = (x: number) => 2.65 + 0.332 * x - 0.232 * Math.cos(1.39 * x + 0.16) + 0.021 * x * x;
  const breadth = (x: number) => 0.349 + 0.075 * Math.sin(x * 1.7) + 0.024 * Math.sin(x * 3.89 + 0.18);
  for (let i = 0; i < 135; i++) {
    const x = rand() * 7 - 4.4;
    const y = route(x) + (rand() - 0.5) * 0.72;
    sky.bloom(x, y, 0.34 + 0.36 * rand(), '#438add2b');
  }
  // Long dry-brush lines, then two sinuous wakes of broken grains of light.
  for (let line = 0; line < 46; line++) {
    const offset = rand() * 2.2 - 1.12;
    const drift = (0.11 + rand() * 0.26) * Math.sign(offset);
    const x0 = rand() * 5.9 - 5.3,
      length = 1.12 + rand() * 3.4;
    const trail: Point[] = [];
    for (let i = 0; i <= 64; i++) {
      const x = x0 + (length * i) / 64;
      trail.push([x, route(x) + offset * breadth(x) + drift * Math.sin(1.78 * x + 0.28 * line)]);
    }
    sky.stroke(path(trail), line % 5 ? '#a7e9ff3d' : '#ffe9a579', line % 3 ? 0.006 : 0.017);
  }
  const color = ['#e4fffd9a', '#b1efffbe', '#4799dc', '#d4edffc2', '#ffc768cc', '#fffbde'];
  for (let i = 0; i < 6300; i++) {
    const x = rand() * 7.34 - 4.67;
    const branch = i % 3 ? -0.09 : 0.163;
    const width = breadth(x);
    const ran = (rand() + rand() + rand() - 1.5) * width;
    const y = route(x) + ran + branch * (1 + 0.53 * Math.sin(2.88 * x));
    const r = 0.0022 + rand() ** 5 * 0.016;
    const ink = color[Math.floor(rand() * (i % 6 ? 4 : 6))]!;
    sky.dot(x, y, r, ink, r * (0.42 + 0.55 * rand()));
  }
}

function heavens(print: Print) {
  const c = print.brush,
    rand = etch(1933);
  print.rect(
    -4.6,
    -0.1,
    9.2,
    4.5,
    print.wash(0.46, 4.09, '#358b9c', '#eeac51', '#57a5c2', '#1652a6', '#113183', '#091e5a', '#061334'),
  );
  river(print);
  for (let i = 0; i < 1330; i++) {
    const x = rand() * 8.9 - 4.45,
      y = rand() * 3.38 + 0.75;
    const r = 0.004 + rand() ** 4 * 0.014;
    print.dot(x, y, r, i % 8 ? '#d1e8ffb3' : '#ffce73');
  }
  for (let i = 0; i < 75; i++) {
    const x = rand() * 8.6 - 4.3,
      y = rand() * 2.68 + 1.28;
    const r = 0.018 + rand() ** 2.6 * 0.054;
    print.fill(path(rayStar(x, y, r, 4, rand() * 0.41 - 0.205), true), i % 4 ? '#ffe5a3' : '#f5fcff');
    if (r > 0.056) print.bloom(x, y, r * 2, '#d4e5fc72');
  }
  // The engraved border is divided like the limb of a planisphere.
  for (const inset of [0.027, 0.086, 0.146]) {
    const rim = new Path2D();
    rim.ellipse(0, 0, radius - inset, altitude - inset, 0, 0, Math.PI);
    print.stroke(rim, inset < 0.04 ? '#e8b563' : '#fed585ad', inset < 0.04 ? 0.024 : 0.008);
  }
  for (let i = 0; i <= 220; i++) {
    const a = (Math.PI * i) / 220;
    const from = i % 5 ? 0.11 : 0.064;
    const point = (dist: number): Point => [Math.cos(a) * (radius - dist), Math.sin(a) * (altitude - dist)];
    print.stroke(path([point(from), point(0.146)]), '#f9d688', i % 5 ? 0.006 : 0.012);
    if (i % 20 === 10) {
      const [x, y] = point(0.213);
      print.fill(path(rayStar(x, y, 0.058, 4, a), true), '#f8ce75');
    }
  }
  for (const { x, y, size, rim, core } of stars) {
    print.bloom(x, y, size * 1.75, rim + '63');
    print.bloom(x, y, size * 0.72, core + 'ef');
    c.save();
    c.translate(x, y);
    for (let i = 0; i < 36; i++) {
      const a = (Math.PI * i) / 18;
      const r = (0.7 + rand() * 0.4) * size;
      const dx = Math.cos(a),
        dy = Math.sin(a);
      print.stroke(
        path([
          [dx * 0.056, dy * 0.056],
          [dx * r, dy * r],
        ]),
        core + 'c0',
        i % 3 ? 0.005 : 0.009,
      );
    }
    for (const r of [0.29, 0.565, 0.802]) {
      const orbit = new Path2D();
      orbit.arc(0, 0, size * r, 0, Math.PI * 2);
      print.stroke(orbit, rim + 'bf', r < 0.5 ? 0.019 : 0.006);
    }
    c.restore();
  }
}

function setStars(stock: Stock, compact: boolean) {
  const aspect = compact ? 1.02 : 1.15;
  for (const { x, y, size, foil } of stars) {
    const z = fold(x) + 0.17;
    const contour = rayStar(x, y, size, 8).map(([x1, y1]): Point => [x + (x1 - x) * 0.85, y + (y1 - y) * aspect]);
    stock.cut(contour, z, 0.054, foil, 0xffedbc);
    const center = stock.point([x, y, z + 0.084], 0xffffed, 1.32);
    for (let i = 0; i < contour.length; i++) {
      const a = contour[i]!,
        b = contour[(i + 1) % contour.length]!;
      const color = i % 2 ? foil : 0xfff8d3;
      const edge = ([u, v]: Point) => stock.point([x + (u - x) * 0.95, y + (v - y) * 0.95, z + 0.005], color, 1.05);
      stock.triangle(center, edge(a), edge(b));
    }
    stock.cut(rayStar(x, y, size * 0.486, 4, 0.037), z + 0.09, 0.012, 0xfffff2, foil);
  }
}

export function celestial(group: Group, clock: Clock, compact: boolean) {
  const print = new Print(-4.4, -0.1, 4.4, 4.12, compact ? 157 : 251);
  heavens(print);
  const sky = new Stock(print),
    foil = new Stock();
  for (const side of [-1, 1]) {
    const face = arch(side);
    const rim = [...arch(side, 0.045).slice(1), ...face.slice(1).reverse()];
    sky.cut(rim, (x) => fold(x) - 0.043, 0.052, 0xffe8ac, 0xfff7dc);
    sky.cut(face, fold, 0.045, 0xffffff, 0xf7ce85, true);
  }
  setStars(foil, compact);
  return [sky.mount(group, clock, 'The celestial sphere'), foil.mount(group, clock, 'Two stars', 'STARLIGHT')];
}
