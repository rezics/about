import { type Paper, type Point, shift, wash } from './paper';

const beam = 0x361e26;
const lacquer = 0xca4424;
const leaf = 0xffcf75;
const tile = 0x142036;

function timber(card: Paper, at: Point, w: number, h: number, d: number, ink: number) {
  const a = shift(at, -w / 2, 0, d / 2), b = shift(a, w, 0);
  const c = shift(b, 0, 0, -d), e = shift(a, 0, 0, -d);
  const up = (p: Point) => shift(p, 0, h);
  const side = wash(ink, beam, .37);
  card.quad(a, b, up(b), up(a), ink);
  card.quad(b, c, up(c), up(b), side);
  card.quad(e, a, up(a), up(e), side);
  card.quad(up(a), up(b), up(c), up(e), wash(ink, leaf, .33));
}

// Curved copper tiles at the hips, foiled bargeboards and the two ridge ends.
function roof(card: Paper, at: Point, span: number, pitch: number) {
  const half = span / 2;
  const ridge = .49 * half;
  const n = card.compact ? 12 : 22;
  for (const sign of [-1, 1]) {
    function chord(u: number, t: number): Point {
      const x = u * (half + (ridge - half) * t);
      const y = pitch * (.12 * Math.abs(u) ** 3 + .19 * u ** 6 * (1 - t) + .27 * t + .73 * t * t);
      return shift(at, x, y, sign * half * .54 * (1 - t));
    }
    for (let i = 0; i < n; i++) {
      const u = 2 * i / n - 1, v = 2 * (i + 1) / n - 1;
      const a = chord(u, 0), b = chord(v, 0);
      const ink = i % 2 ? tile : 0x1c3040;
      const middle = wash(ink, 0x528391, .35);
      card.quad(a, b, chord(v, .5), chord(u, .5), ink, ink, middle, middle);
      card.quad(chord(u, .5), chord(v, .5), chord(v, 1), chord(u, 1), middle, middle, tile, tile);
      card.quad(a, b, shift(b, 0, -.023), shift(a, 0, -.023), leaf, leaf, 0xc68237, 0xc68237);
      card.quad(shift(a, 0, -.023), shift(b, 0, -.023), shift(b, 0, -.062), shift(a, 0, -.062), beam);
    }
    const apex = chord(sign, 1);
    const side = (p: Point, f: number): Point => [p[0], p[1], at[2] + f * (p[2] - at[2])];
    const corner = shift(at, sign * half, pitch * .06);
    for (const f of [1, -1]) {
      const edge = side(chord(sign, 0), f), bend = side(chord(sign, .5), f);
      card.triangle(apex, bend, corner, tile, 0x27394a, tile);
      card.triangle(bend, edge, corner, 0x27394a, tile, tile);
      card.quad(edge, corner, shift(corner, 0, -.023), shift(edge, 0, -.023), leaf);
      card.quad(shift(edge, 0, -.023), shift(corner, 0, -.023),
        shift(corner, 0, -.062), shift(edge, 0, -.062), beam);
    }
    timber(card, shift(apex, 0, -.04), .09, .115, .106, tile);
    timber(card, shift(apex, 0, .075), .07, .025, .086, leaf);
  }
  timber(card, shift(at, 0, pitch), ridge * 2 + .09, .041, .085, tile);
  timber(card, shift(at, 0, pitch + .041), ridge * 2, .014, .092, leaf);
}

function chamber(card: Paper, origin: Point, span: number, h: number, bays: number) {
  const depth = .52 * span;
  timber(card, origin, span, h, depth, beam);
  function screens(n: number, extent: number, right: boolean) {
    const step = extent / n;
    const at = (x: number, y: number, z: number) => right
      ? shift(origin, span / 2 + z, y, x) : shift(origin, x, y, depth / 2 + z);
    for (let i = 0; i < n; i++) {
      const x = step * i - extent / 2;
      for (let j = 0; j < 3; j++) {
        const left = x + step * (.11 + j * .28);
        const end = left + step * .246;
        const ink = (i + j) % 4 === 0 ? 0xf89331 : 0xffc955;
        card.quad(at(left, .068, .008), at(end, .068, .008),
          at(end, h - .033, .008), at(left, h - .033, .008), ink, ink, 0xfff8aa, 0xffefa1);
      }
      for (const t of [.46, .77]) {
        card.quad(at(x, h * t, .014), at(x + step, h * t, .014),
          at(x + step, h * t + .01, .014), at(x, h * t + .01, .014), 0x743623);
      }
      timber(card, at(x, 0, .046), .047, h + .02, .045, lacquer);
    }
  }
  screens(bays, span, false);
  screens(3, depth, true);
  timber(card, shift(origin, span / 2, 0, depth / 2 + .046), .046, h, .047, lacquer);
  timber(card, shift(origin, 0, h - .056), span + .18, .073, depth + .19, lacquer);
  timber(card, shift(origin, 0, .02), span + .17, .018, depth + .22, leaf);
}

function hall(card: Paper) {
  const base: Point = [-4.58, 1.39, -23.12];
  for (const x of [-.89, -.44, 0, .44, .89]) {
    timber(card, shift(base, x, -1.39, .87), .073, 1.4, .072, beam);
    timber(card, shift(base, x, -1.39, .87), .123, .18, .129, 0x192336);
    timber(card, shift(base, x, -1.21, .87), .127, .023, .132, 0xb48941);
    for (const side of [-1, 1]) {
      const start = shift(base, x, -.45, .87);
      const end = shift(base, x + side * (Math.abs(x) > .72 && x * side > 0 ? .075 : .17), -.18, .87);
      card.quad(start, end, shift(end, -side * .044, 0), shift(start, 0, .058), 0x783125);
    }
    timber(card, shift(base, x, -.164, .87), .11, .115, .087, lacquer);
    timber(card, shift(base, x, .091, .84), .036, .154, .04, lacquer);
    timber(card, shift(base, x, .245, .84), .044, .021, .044, leaf);
  }
  timber(card, shift(base, 0, -.215, .87), 1.99, .06, .079, beam);
  timber(card, shift(base, 0, -.93, .87), 1.91, .045, .071, beam);
  timber(card, shift(base, 0, .193, .84), 1.84, .035, .04, lacquer);
  timber(card, shift(base, 0, -.055), 2.03, .114, 1.86, lacquer);
  timber(card, shift(base, 0, .06), 2.08, .043, 1.91, beam);
  chamber(card, shift(base, 0, .103), 1.57, .42, 5);
  roof(card, shift(base, 0, .54), 2.42, .34);
  chamber(card, shift(base, 0, .804), .99, .31, 3);
  roof(card, shift(base, 0, 1.14), 1.86, .46);
}

// A low arched crossing leads to the solitary pine on the other bank.
function bridge(card: Paper) {
  const n = 18;
  const point = (i: number, y: number, z: number): Point => {
    const t = i / n;
    return [3.43 + 2.63 * t, .33 + .08 * t + .35 * (1 - (2 * t - 1) ** 2) + y, -23.34 + z + .11 * t];
  };
  for (const i of [0, n]) {
    const a = point(i, -.14, 0);
    timber(card, [a[0], 0, a[2]], .22, a[1], .41, 0x233042);
    timber(card, a, .27, .081, .43, 0x394352);
    timber(card, shift(a, 0, .081), .32, .053, .46, 0x8e7650);
  }
  for (const z of [-.16, .16]) {
    for (let i = 0; i <= n; i++) {
      const end = i === 0 || i === n;
      if (i % 2 === 0) {
        timber(card, point(i, 0, z), .029, .208, .031, lacquer);
        timber(card, point(i, .208, z), .041, end ? .057 : .024, .045, leaf);
      }
      if (i === n) continue;
      if (z < 0) card.quad(point(i, 0, z), point(i + 1, 0, z), point(i + 1, 0, -z), point(i, 0, -z), beam);
      const arch = (a: number, b: number, c: number) => card.quad(point(i, a, z), point(i + 1, a, z),
        point(i + 1, b, z), point(i, b, z), c);
      arch(-.13, -.065, beam);
      arch(-.065, .012, lacquer);
      arch(.012, .031, leaf);
      arch(.141, .184, lacquer);
      arch(.184, .203, leaf);
    }
  }
}

export function sanctuary(card: Paper) {
  hall(card);
  bridge(card);
}
