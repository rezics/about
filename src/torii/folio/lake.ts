import { bankDepth, bankSkew, rail } from './layout';
import { etch, path, Print, rayStar, type Point } from './print';

/** Store contact shadows in the spare alpha channel. They deepen as the
 * viaduct and banks stand upright, following the grade of the track. */
function shadows(lake: Print) {
  const c = lake.brush,
    rand = etch(1916);
  const shade = (x: number, y: number, w: number, h: number, ink: string) => {
    c.save();
    c.translate(x, y);
    c.scale(w, h);
    lake.bloom(0, 0, 1, ink);
    c.restore();
  };
  c.save();
  c.globalCompositeOperation = 'destination-out';
  c.globalAlpha = 0.86;
  c.save();
  c.transform(1, -rail.skew, 0, 1, 0, -rail.z);
  lake.rect(-4.31, -0.54, 8.62, 1.85, lake.wash(-0.54, 1.31, '#020c2100', '#06122d9f', '#01062900'));
  for (let i = -4; i < 4; i++) {
    const x = rail.pitch * (i + 0.5);
    shade(x + 0.21, 0.22, 0.66, 0.74, '#040b27be');
    shade(x, 0.06, 0.42, 0.63, '#000928db');
    for (let edge = 0; edge < 9; ++edge) {
      const pad = 0.012 * edge;
      lake.rect(x - 0.116 - pad, -0.224 - pad, 0.245 + 2 * pad, 0.456 + 2 * pad, '#010b2531');
    }
    c.save();
    c.globalCompositeOperation = 'source-over';
    for (let j = 0; j < 11; j++) {
      const v = 0.16 + 0.62 * rand();
      const u = x + (rand() - 0.5) * 0.286;
      lake.dot(u, -v, 0.076 + rand() * 0.152, '#030d2766', 0.009 + rand() * 0.034);
      lake.dot(u - 0.071, -v - 0.018, 0.05 + rand() * 0.148, '#73c7d890', 0.007);
    }
    for (let j = 0; j < 13; j++) {
      const v = 0.16 + 0.92 * rand();
      const u = x + rail.pitch * 0.5 + (rand() - 0.5) * 0.534;
      lake.dot(u, -v, 0.059 + rand() * 0.121, '#ffc2578f', 0.009 + rand() * 0.018);
    }
    c.restore();
  }
  c.restore();
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    for (const layer of [0, 1]) {
      c.save();
      c.transform(1, bankSkew, 0, 1, 0, -bankDepth(side, layer, 0));
      shade(3.09, 0.19, 1.65, 0.63, '#010927db');
      shade(3.06, 0, 1.45, 0.19, '#01051cf7');
      shade(3.76, 0, 0.775, 0.214, '#020718e1');
      c.restore();
    }
    c.restore();
  }
  c.restore();
}

export function endpapers(compact: boolean) {
  const lake = new Print(-4.9, -3, 4.9, 3, compact ? 103 : 164);
  const c = lake.brush;
  const rand = etch(1924);
  lake.rect(-5, -3, 10, 6, lake.wash(-3, 2, '#fff4d8', '#f7e5bf', '#f6dca9'));
  c.save();
  const margin = new Path2D();
  margin.rect(-4.43, -2.56, 8.86, 5.12);
  c.clip(margin);
  lake.rect(-4.5, -2.6, 9, 5.2, lake.wash(-2.6, 0.38, '#0e2144', '#114577', '#338fb5', '#75bec8'));
  lake.bloom(1.06, -0.34, 2.19, '#ffe393ac');
  // Slender lines break the two glints into slivers with alternating light and dark edges.
  for (let i = 0; i < 480; i++) {
    const x = rand() * 9 - 4.5,
      y = 1 - rand() * 3.8;
    const width = 0.05 + rand() * 0.56,
      h = 0.005 + rand() * 0.018;
    lake.dot(x, y, width, h > 0.019 ? '#06174233' : '#c0f6ff34', h);
  }
  for (let i = 0; i < 135; i++) {
    const x = i % 3 ? 1.01 : -0.66;
    const y = -0.3 - rand() * 2.38;
    const drift = (rand() - 0.5) * (0.32 - 0.35 * y);
    const width = (0.038 + rand() * 0.19) * (1.15 + y * 0.17);
    lake.dot(x + drift, y, width, x > 0 ? '#ffe593cc' : '#d4f8ffbb', 0.008 + rand() * 0.017);
  }
  for (let i = 0; i < 19; i++) {
    const tide: Point[] = [];
    const y0 = -0.56 - 0.135 * i;
    for (let sample = 0; sample <= 116; ++sample) {
      const x = sample / 12 - 4.9;
      const wave =
        0.13 * Math.sin(2.45 * x - 0.31 * i) + 0.076 * Math.cos(3.3 * x + 0.5 * i) - 0.04 * Math.sin(x * 6 + i * 0.2);
      tide.push([x, y0 + wave]);
    }
    lake.stroke(path(tide), i % 4 ? '#0f295881' : '#0c3154aa', 0.036);
    lake.stroke(path(tide.map(([x, y]) => [x, y + 0.019])), i % 3 ? '#8ee7ec7c' : '#ffe1a5aa', 0.011);
  }
  // The printed banks run into the raised layers along either fore-edge.
  for (const direction of [-1, 1]) {
    c.save();
    c.scale(direction, 1);
    if (direction === 1) c.translate(0.92, 0.32);
    lake.fill(
      'M5 -3 V.45 L3.97 .13 Q3.21 -.03 2.47 -.71 Q3.04 -.57 3.76 -.82 Q3.31 -1.14 2.66 -1.36 L3.39 -1.34 Q2.63 -1.77 1.88 -1.91 Q2.96 -1.8 3.67 -2.29 L3.92 -3 Z',
      '#0f355b',
    );
    lake.fill(
      'M5 -3 V-.11 Q3.83 -.48 3.35 -.84 L4.17 -.92 Q3.64 -1.34 3.14 -1.61 L3.85 -1.51 Q3.33 -1.89 2.76 -2.26 Q3.21 -2.54 3.38 -3 Z',
      '#081e43',
    );
    for (let i = 0; i < 85; i++) {
      const x = 2.57 + 2.28 * rand(),
        y = -0.71 - 1.84 * rand();
      const r = 0.044 + rand() * 0.132;
      lake.dot(x, y, r, '#072449', r * 0.36);
      lake.dot(x - 0.015, y + r * 0.17, r * 0.76, i % 6 ? '#347387' : '#e4b865', r * 0.087);
    }
    c.restore();
  }
  shadows(lake);
  c.restore();
  lake.stroke(margin, '#c28d46', 0.019);
  for (let i = 0; i < 2; i++) {
    const inset = i * 0.051;
    const frame = new Path2D();
    frame.rect(-4.32 + inset, -2.45 + inset, 8.64 - 2 * inset, 4.9 - 2 * inset);
    lake.stroke(frame, '#efcd8d', i ? 0.008 : 0.018);
  }
  for (const x of [-4.27, 4.27]) {
    for (const y of [-2.4, 2.4]) lake.fill(path(rayStar(x, y, 0.14, 8), true), '#fbd896');
  }
  lake.stroke('M-4.51 -2.65 H4.51 V2.65 H-4.51 Z', '#bd9459', 0.012);
  return lake;
}
