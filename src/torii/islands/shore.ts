import { along, type Paper, type Point, seeded, shift, wash } from './paper';
import { brush } from './pines';

type Palette = [rock: number, face: number, turf: number, moss: number, rim: number];
const mist: Palette = [0x193755, 0x236666, 0x458170, 0x7d9a72, 0xd4b06b];
const jade: Palette = [0x091e34, 0x1e5c60, 0x236a5e, 0x79935f, 0xe8b663];
const ink: Palette = [0x080f21, 0x143c49, 0x0e4949, 0x567346, 0xc19654];

/** Stacked chips at the foot of a bluff, with a fine line of gold on the wet edge. */
function skerry(card: Paper, p: Point, w: number, h: number, palette: Palette, random: () => number) {
  const [rock, face, turf, , rim] = palette;
  const cap = shift(p, -.13 * w, h, -.09 * w);
  const outline: Point[] = [];
  for (let i = 0; i < 7; ++i) {
    const angle = i * 2 * Math.PI / 7;
    const r = w * (.74 + .26 * random());
    outline.push(shift(p, r * Math.cos(angle), 0, .47 * r * Math.sin(angle)));
  }
  let prev = outline[6]!, lip = along(prev, cap, .46);
  for (let i = 0; i < outline.length; ++i) {
    const q = outline[i]!, next = i === 6 ? along(q, cap, .46) : along(q, cap, .23 + random() * .5);
    const shade = wash(rock, face, random());
    card.quad(prev, q, next, lip, rock, rock, shade, shade);
    card.triangle(lip, next, cap, shade, turf, i === 1 ? rim : face);
    prev = q;
    lip = next;
  }
}

/** The shore is a concertina with three bends. The small offset from the last
 * fold to the lake gives it a dark, uneven waterline seen from the boat. */
function cliff(card: Paper, crest: Point[], palette: Palette, depth: number) {
  const [rock, face, turf, moss, rim] = palette;
  const random = seeded(Math.round(crest[0]![2] * -1875));
  const chips = seeded(Math.round(crest[0]![0] * -1103));
  function slab(p: Point) {
    const h = p[1];
    const rise = Math.min(h, 1);
    const back = shift(p, 0, -.11 * rise, -.45 * depth * rise);
    const lip = shift(p, 0, -.17 * h * random(), depth * rise * (.18 + .18 * random()));
    const edge = shift(lip, .08 * rise, -.07 * h, .065 * depth * rise);
    const toe = shift(p, .23 * rise, -.95 * h, (.66 + .28 * random()) * depth * rise);
    const knee = shift(along(edge, toe, .28 + random() * .33), -.13 * rise, 0, .1 * rise);
    const bank: Point = [toe[0], 0, toe[2] + .08 * rise];
    return { back, lip, edge, knee, toe, bank };
  }
  brush(card, crest);
  let a = slab(crest[0]!);
  for (let i = 1; i < crest.length; i++) {
    const p = crest[i - 1]!, q = crest[i]!, b = slab(q);
    const dx = q[0] - p[0];
    const variance = Math.atan2(b.lip[2] - a.lip[2], dx) * Math.sign(p[0]);
    const sun = .45 + .18 * random() + .36 * Math.sin(variance);
    const hue = wash(rock, face, sun);
    const mid = wash(rock, hue, .55);
    const dark = wash(0x060d21, rock, .64);
    const grass = wash(turf, moss, sun * .6);
    const foil = wash(moss, rim, .28 + .71 * random());
    card.quad(a.back, b.back, q, p, rock, rock, turf, turf);
    card.quad(p, q, b.lip, a.lip, grass, grass, moss, grass);
    card.quad(a.lip, b.lip, b.edge, a.edge, foil, grass, turf, turf);
    card.quad(a.edge, b.edge, b.knee, a.knee, hue, hue, mid, mid);
    card.quad(a.knee, b.knee, b.toe, a.toe, mid, mid, rock, dark);
    card.quad(a.toe, b.toe, b.bank, a.bank, dark);

    // Shattered little bands of ochre below the moss and along the slate.
    const steps = Math.min(10, Math.ceil(dx * (card.compact ? 4 : 7)));
    for (let j = 0; j < steps; j++) {
      const t = (j + .18 * random()) / steps;
      const u = Math.min(1, t + (.78 + .11 * random()) / steps);
      const v = (t + u) * .5;
      const left = along(a.lip, b.lip, t);
      const right = along(a.lip, b.lip, u);
      const scale = Math.min(.17, left[1] * .17);
      const chip = shift(along(a.lip, b.lip, v), scale * .18, -scale * (.28 + random()), scale * .73);
      card.triangle(shift(left, 0, 0, .012), shift(right, 0, 0, .012), chip, foil, moss, turf);
      if (random() > .4 || left[1] < .14) continue;
      const fissure = shift(along(a.edge, b.edge, t), 0, 0, .019);
      const corner = shift(along(a.knee, b.knee, v), 0, 0, .021);
      const end = along(corner, shift(along(a.toe, b.toe, u), 0, 0, .016), .16 + random() * .77);
      const c = random() < .14 ? foil : turf;
      const stria = shift(corner, .14 * scale, 0);
      card.quad(fissure, shift(fissure, .38 * scale, 0), stria, corner, c, c, mid, hue);
      card.triangle(corner, stria, end, hue, mid, rock);
    }
    const [x, , z] = a.bank;
    if (Math.abs(x) > 3.31 && Math.abs(x) < 11.52 && z < -15.38 && p[1] > .44 && chips() < .57) {
      const r = .23 + chips() * .32;
      skerry(card, shift(a.bank, .08, 0, .14), r, r * (.21 + .48 * chips()), palette, chips);
      skerry(card, shift(a.bank, -.24, 0, .31), r * .54, r * .24, palette, chips);
    }
    if (p[1] > .16) {
      // Stray pieces of gold leaf run parallel to the page at the foot of the rocks.
      for (let j = 0; j < (card.compact ? 2 : 3); ++j) {
        const centre = along(a.bank, b.bank, random());
        const half = Math.min(.52, .065 + dx * random() * .86);
        const z = Math.min(-14.32, centre[2] + (.04 + random() * .39) * depth);
        const clear = z > -24.03 ? 2.55 + half : 0;
        const x = Math.sign(centre[0]) * Math.max(clear, Math.min(12.44 - half, Math.abs(centre[0])));
        const c = j === 0 ? wash(face, rim, .85) : wash(turf, 0x97d1bf, .33);
        card.quad([x - half, .014, z], [x, .014, z - .021], [x + half, .014, z],
          [x + half * .4, .014, z + .021], face, c, face, c);
      }
    }
    a = b;
  }
}

export function shore(card: Paper) {
  cliff(card, [
    [-12.24, 0, -24.12], [-11.86, 1, -24.55], [-10.19, 1.91, -24.16],
    [-9.2, 1.7, -24.39], [-7.16, 2.48, -24.82], [-6.8, 2.13, -24.98],
    [-5.2, 1.78, -25.23], [-4.46, 1.1, -25.6], [-3.62, 1.22, -25.42],
    [-3.16, .85, -25.6], [-2.61, .41, -25.29], [-1.64, .43, -25.58],
    [-1.02, .66, -25.47], [-.58, .32, -25.54], [.12, .22, -25.37], [.46, 0, -25.3],
  ], mist, .74);
  cliff(card, [
    [1.63, 0, -25.36], [2.1, .21, -25.47], [2.77, .35, -25.38],
    [3.3, .74, -25.51], [3.65, .59, -25.58], [4.02, .66, -25.31],
    [4.5, .95, -25.59], [5.31, .92, -25.46], [5.79, 1.33, -25.39],
    [7.18, 1.41, -25.03], [8.1, 1.49, -25.08], [9.17, 1.76, -24.91],
    [9.85, 2.13, -24.76], [11.71, 1.2, -24.68], [12.13, 0, -24.46],
  ], mist, .8);

  // High bank, with a long level step cut for the hall.
  cliff(card, [
    [-10.49, 0, -22.75], [-9.64, 1.47, -23.05], [-8.69, 2.32, -22.74],
    [-8.03, 2.68, -23], [-7.66, 2.23, -23.18], [-7.1, 2.16, -22.89],
    [-6.57, 1.63, -23.58], [-6.08, 1.83, -23.76], [-5.64, 1.36, -23.45],
    [-4.9, 1.38, -23.7], [-4.55, 1.31, -23.34], [-3.69, 1.36, -23.62],
    [-3.32, 1.15, -23.64], [-3.29, .7, -23.44], [-3.08, .52, -23.28],
    [-2.88, .17, -23.4], [-2.64, 0, -23.4],
  ], jade, 1);
  cliff(card, [
    [2.73, 0, -23.35], [3.1, .25, -23.52], [3.25, .39, -23.51], [3.68, .36, -23.49],
    [3.83, .12, -23.56], [4.2, 0, -23.5],
  ], jade, 1);
  cliff(card, [
    [5.35, 0, -23.37], [5.74, .37, -23.51], [6.46, .57, -23.48],
    [6.69, .92, -23.6], [7.19, 1.15, -23.39], [7.56, 1.79, -23.44],
    [8.13, 1.87, -23.01], [8.55, 1.71, -23.38], [9.84, 2.55, -23.37],
    [10.22, 2.58, -23.2], [11.03, 1.67, -23.48], [11.89, .84, -23.05], [12.06, 0, -23.37],
  ], jade, 1);

  cliff(card, [
    [-11.77, 0, -20.38], [-11.27, 2.77, -20.73], [-10.1, 3.46, -20.42],
    [-9.61, 3.96, -20.84], [-9.29, 3.37, -20.05], [-8.91, 3.18, -19.9],
    [-8.07, 1.99, -20.22], [-7.34, 1.72, -20.04], [-7.14, 1.12, -19.55],
    [-6.52, .65, -19.87], [-5.37, .79, -19.98], [-4.99, .27, -19.85], [-4.21, 0, -20],
  ], jade, 1.37);
  cliff(card, [
    [4.01, 0, -20.39], [4.46, .27, -20.2], [4.88, .55, -20.28],
    [5.47, .68, -20.47], [5.94, .58, -20.18], [6.01, 1.44, -20.07],
    [6.53, 1.69, -20.29], [7.13, 1.56, -20.07], [7.5, 2.11, -20.48],
    [7.85, 2.17, -20.66], [8.61, 2.46, -20.43], [8.89, 3.01, -20.91],
    [9.53, 3.59, -20.49], [9.87, 3.44, -20.11], [10.87, 2.51, -20.62],
    [11.41, .78, -20.55], [11.76, 0, -20.63],
  ], ink, 1.44);

  cliff(card, [
    [-11.65, 0, -16.86], [-10.77, 1.12, -16.68], [-9.7, 1.79, -16.6],
    [-9.37, 2.18, -16.76], [-8.5, 2.48, -16.54], [-7.97, 2.2, -16.6],
    [-7.52, 1.76, -16.33], [-6.85, 1.6, -16.58], [-6.02, 1.41, -16.33],
    [-5.4, 1.6, -16.64], [-4.76, 1.38, -16.34], [-4.49, 1.03, -16.65],
    [-4.51, .62, -16.54], [-4.07, .44, -16.68], [-3.82, .07, -16.43],
    [-3.24, 0, -16.81],
  ], ink, 1.44);
  cliff(card, [
    [3.51, 0, -16.28], [4.07, .2, -16.3], [4.46, .48, -16.48],
    [5.31, .51, -16.28], [5.7, 1.08, -16.27], [6.04, 1.01, -16.57],
    [6.38, 1.34, -16.43], [7.29, 1.6, -16.58], [8.07, 1.45, -16.33],
    [8.64, 1.05, -16.61], [9.01, 1.07, -16.32], [10.62, .19, -16.41], [11.1, 0, -16.5],
  ], ink, 1.41);
}
