import { along, type Paper, type Point, seeded, shift, wash } from './paper';

type Face = [shade: number, light: number, base: number, line: number];

/** Fold along the authored crags. Finer teeth between folds carry the ink washes
 * downhill, fanning away from the summit. Each sheet has a real gilded cut edge. */
function ridge(card: Paper, peaks: Point[], palette: Face, summit: number, snow = false) {
  const random = seeded(127 + Math.round(1400 * summit));
  const [shade, light, base, line] = palette;
  const steps: Point[] = [];
  const stains: number[] = [];
  for (let i = 1; i < peaks.length; ++i) {
    const a = peaks[i - 1]!, b = peaks[i]!;
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * (card.compact ? 4 : 7));
    const fold = Math.atan2(b[2] - a[2], b[0] - a[0]);
    const sun = .42 + .26 * Math.sin(fold) * Math.sign(summit)
      + .18 * Math.sign((b[1] - a[1]) * summit) + .2 * (random() - .5);
    for (let j = 0; j < n; j++) {
      const p = along(a, b, j / n);
      if (j) p[1] += (random() - .47) * Math.min(.085, p[1] * .2);
      steps.push(p);
      stains.push(sun + .12 * (random() - .5));
    }
  }
  steps.push(peaks[peaks.length - 1]!);

  function column(p: Point) {
    const [x, y, z] = p;
    const slope = Math.tanh((x - summit) * .88);
    const flare = (snow ? .68 : .41) * y * (1 - (Math.abs(x) / 12.4) ** 3);
    const bank: Point = [x + slope * flare, 0, z + .09];
    const shoulder = along(p, bank, .34);
    const collar = along(p, bank, .63);
    const snowline = snow && x > -7.25 && x < -.4 ? Math.max(0, y - 4.19) : 0;
    const drop = snowline * (.59 + .33 * random() + .15 * Math.cos(13 * x));
    const cap = along(p, bank, drop / Math.max(.01, y));
    return { bank, shoulder, collar, cap, drop };
  }
  let left = column(steps[0]!);
  for (let i = 1; i < steps.length; i++) {
    const a = steps[i - 1]!, b = steps[i]!;
    const right = column(b);
    const density = Math.min(1, Math.max(0, stains[i - 1]!));
    const ink = wash(shade, light, density);
    const mid = wash(ink, base, .2);
    const foot = wash(ink, base, .63);
    card.quad(left.cap, right.cap, right.shoulder, left.shoulder, ink, ink, mid, mid);
    card.quad(left.shoulder, right.shoulder, right.collar, left.collar, mid, mid, foot, foot);
    card.quad(left.collar, right.collar, right.bank, left.bank, foot, foot, base, base);

    if (left.drop + right.drop > 0) {
      const snow = wash(0x9fb3cd, 0xffebbc, density);
      const tip = wash(ink, snow, .76);
      card.quad(a, b, right.cap, left.cap, snow, snow, tip, tip);
      const spur = shift(along(a, left.cap, random() * .6), 0, 0, .025);
      card.triangle(spur, shift(left.cap, 0, 0, .025),
        shift(along(left.cap, right.cap, random() * .77), 0, 0, .025), snow, ink, ink);
    }
    // One side of a fold catches gold leaf, the other the colour of the sky.
    const foil = wash(ink, line, .46 + .48 * density);
    const w = .011 + .021 * density;
    card.quad(a, b, shift(b, 0, 0, -.06), shift(a, 0, 0, -.06), line, line, foil, foil);
    card.quad(shift(a, 0, 0, .021), shift(b, 0, 0, .021),
      shift(b, 0, -Math.min(b[1], w), .021), shift(a, 0, -Math.min(a[1], w), .021), foil);
    if (a[1] > 1 && random() < .24 && !left.drop) {
      const brush = random() < .3 ? foil : wash(ink, shade, .65);
      const start = .02 + random() * .32;
      const length = .04 + random() * .26;
      const p = along(a, left.bank, start);
      const q = along(b, right.bank, start);
      const end = along(a, left.bank, start + length);
      card.triangle(shift(p, 0, 0, .009), shift(along(p, q, .1 + .26 * random()), 0, 0, .009),
        shift(end, 0, 0, .009), brush, brush, mid);
    }
    left = right;
  }
}

export function ranges(card: Paper) {
  // Back sheet. Keep the saddle under the moon open even from the right bank.
  ridge(card, [
    [-11.9, 0, -28.9], [-11.57, .72, -29.03], [-11.32, .88, -29.19],
    [-10.83, 2.04, -29.27], [-10.48, 2.21, -29.23], [-9.7, 3.52, -29.54],
    [-9.32, 3.6, -29.3], [-8.85, 4.4, -29.44], [-8, 3.4, -29.5],
    [-7.2, 3.54, -29.32], [-5.1, 4.72, -29.46], [-4.25, 5.43, -29.36],
    [-3.95, 5.8, -29.49], [-3.6, 5.75, -29.57], [-3.36, 5.84, -29.44],
    [-2.98, 5.8, -29.41], [-2.55, 5.17, -29.53], [-1.72, 4.38, -29.25],
    [-1.31, 3.95, -29.41], [-.39, 3.18, -29.24], [.3, 2.78, -29.34],
    [1.26, 2.4, -29.21], [1.9, 2.55, -29.35], [2.33, 2.36, -29.32],
    [3.4, 2.96, -29.5], [3.84, 3.47, -29.46], [4.26, 3.27, -29.47],
    [5.6, 4.62, -29.16], [6.46, 4.15, -29.57], [7.85, 5.6, -29.47],
    [8.73, 4.82, -29.24], [9.4, 3.1, -29.11], [9.77, 3.22, -29.24],
    [10.22, 2.07, -29.06], [10.9, 1.51, -29.09], [11.2, .57, -29.42],
    [11.66, .32, -29.3], [11.98, 0, -29.11],
  ], [0x47587e, 0x8499b2, 0xd6c8a7, 0xffebbd], -3.45, true);

  ridge(card, [
    [-12.25, 0, -27.11], [-11.62, .56, -27.36], [-11.24, .99, -27.32],
    [-10.74, 1.17, -27.65], [-10.46, 1.95, -27.59], [-10.01, 2.3, -27.85],
    [-9.64, 3.18, -27.83], [-9.3, 3.44, -27.72], [-9.14, 3.33, -27.8],
    [-8.75, 4.49, -27.97], [-8.59, 4.94, -27.93], [-8.22, 4.86, -27.72],
    [-7.56, 6.26, -28.11], [-7.22, 6.45, -27.54], [-6.86, 7.05, -27.83],
    [-6.54, 6.74, -28], [-6.35, 5.97, -27.96], [-5.86, 5.69, -27.6],
    [-5.57, 4.67, -27.89], [-5.14, 4.36, -27.8], [-4.54, 3.19, -28.23],
    [-4.06, 3.06, -28.47], [-3.6, 3.34, -28.61], [-2.46, 2.46, -28.54],
    [-2.03, 2.56, -28.68], [-1.47, 2.09, -28.4], [.5, 1.26, -28.57],
    [1.46, 1.7, -28.46], [2.18, 1.82, -28.66], [3.51, 1.27, -28.78], [5.2, 0, -28.85],
  ], [0x152743, 0x547689, 0x98b8b3, 0xffce7f], -6.9);

  ridge(card, [
    [-.34, 0, -27.7], [1.64, .93, -27.38], [2.1, .86, -27.69], [3.1, 1.66, -27.8],
    [3.62, 1.71, -27.62], [4.5, 2.92, -27.58], [4.72, 3.46, -27.43],
    [5.24, 3.38, -27.57], [5.6, 3.85, -27.75], [6.39, 4.15, -27.52],
    [6.75, 5.2, -27.7], [7.28, 5.49, -27.44], [7.7, 4.71, -27.16],
    [7.98, 4.14, -27.74], [8.35, 4.68, -27.58], [8.86, 6.1, -27.48],
    [9.1, 6.41, -27.21], [9.49, 5.84, -27.44], [9.93, 4.4, -27.75],
    [10.25, 4.19, -27.56], [10.63, 2.78, -27.74], [11.1, 2.11, -27.6],
    [11.29, 1.5, -27.42], [11.72, 1.28, -27.28], [12.15, 0, -27.34],
  ], [0x1b3356, 0x558998, 0xa3b1a3, 0xffcc86], 8.7);

  ridge(card, [
    [-12.07, 0, -24.33], [-11.44, .82, -24.57], [-11.13, 1.98, -24.41],
    [-10.77, 2.07, -24.93], [-10.32, 3.03, -24.86], [-10.03, 3.21, -25.02],
    [-9.58, 4.46, -25.21], [-9.14, 4.96, -25.12], [-8.92, 4.58, -24.93],
    [-8.4, 3.37, -25.21], [-8.1, 2.93, -25.73],
    [-7.47, 3.5, -25.66], [-6.95, 3.38, -25.81], [-6.45, 3.74, -26.37],
    [-5.16, 2.64, -26.29], [-4.84, 2.87, -26.63], [-3.85, 2.07, -26.84],
    [-3.16, 1.94, -26.57], [-2.25, 1.16, -26.85], [-1.5, 1.25, -26.51],
    [-.52, .46, -26.3], [.22, .38, -26.49], [1.17, 0, -26.79],
  ], [0x0a233c, 0x246565, 0x66988f, 0xe8b867], -8);

  ridge(card, [
    [1.78, 0, -26.17], [2.87, .6, -26.1], [3.54, .71, -26.22], [4.42, 1.81, -26.12],
    [5.12, 1.62, -26.43], [6.03, 2.7, -26.51], [6.41, 2.59, -26.24],
    [7, 3.72, -26.06], [7.32, 3.31, -25.64], [7.97, 2.9, -25.42],
    [8.84, 2.65, -25.37], [9.42, 3.19, -25.59], [9.84, 3.54, -25.3],
    [10.43, 3.29, -25.67], [10.8, 2.41, -25.12], [11.27, 1.87, -25.36],
    [11.53, .94, -25.21], [11.86, .74, -25], [12.11, 0, -24.9],
  ], [0x0b2746, 0x2e676a, 0x659689, 0xeab676], 8);
}
