import { along, type Paper, type Point, seeded, shift, wash } from './paper';

type Foliage = [umbra: number, jade: number, light: number, gilt: number];
const pineInk: Foliage = [0x060e1c, 0x103f40, 0x34715b, 0xdcb563];
const pineJade: Foliage = [0x081d2b, 0x1b5351, 0x518165, 0xffd47c];
const pineMist: Foliage = [0x103343, 0x28605b, 0x769066, 0xe3ca80];
const laurel: Foliage = [0x13352f, 0x516139, 0xb68834, 0xffda67];
const maple: Foliage = [0x43192a, 0xa63925, 0xe75928, 0xffb45b];

/** Saw-toothed needle pads on separate planes. Several pads overlap at
 * the tip of each branch with pinholes of sky between the lower twigs. */
function foliage(card: Paper, at: Point, w: number, h: number, tone: Foliage, random: () => number, shrub = false) {
  const [dark, middle, light, gold] = tone;
  const n = Math.ceil((shrub ? 10 : Math.min(30, 4 + w * 22)) * (card.compact ? .57 : 1));
  const phase = random() * 8;
  const tilt = .28 * (random() - .5);
  const green = wash(middle, light, random() * .88);
  const z = w * (.18 * random() - .09);
  const edge = wash(green, gold, .21 + random() * .67);
  let last: Point | undefined;
  card.strip(n, (i, put) => {
    const t = i / n;
    const u = 2 * t - 1;
    const curve = Math.sqrt(1 - u * u);
    const scallop = .12 * Math.sin(phase + t * 19) + .086 * Math.cos(phase + t * 34);
    const lift = tilt * u + .1 * u * u;
    const x = u * w * .5;
    const top = shift(at, x, h * (lift + curve * (.76 + scallop + random() * .17)), z * u);
    const bottom = shift(at, x, h * (lift - curve * (.1 + random() * .18)), z * u + .018 * curve);
    if (last && w > .42 && i % 4 < 2 && !shrub) {
      const a = shift(last, 0, 0, .007), b = shift(top, 0, 0, .007);
      card.triangle(a, b, shift(along(a, b, .56), -.028 * w, -.22 * h), edge, edge, middle);
    }
    put(top, bottom, i % 4 === 0 ? wash(green, edge, .26) : green, dark);
    last = top;
  });
}

type Stem = [x: number, y: number, width: number];
type Pad = [x: number, y: number, width: number];

/** Wind off the water makes a long elbow in each trunk. Vary the silhouette
 * between an upright pine and a recumbent one hanging over the channel. */
function pine(card: Paper, root: Point, height: number, reach: number, tone: Foliage, lean: number) {
  const random = seeded(Math.round(root[0] * 9132));
  const large = height > 1.2;
  const yaw = random() * .28 - .16;
  const bend = random() * .16 - .08;
  const splay = .5 - random();
  function place(x: number, y: number, z = 0): Point {
    const turn = bend * Math.sin(y * 7.4);
    const rise = splay * x * Math.sin(y * 5.8) * .35;
    return shift(root, (x + lean * y + turn) * reach, (y + rise) * height, height * (z + x * yaw));
  }
  function branch(path: Stem[], depth: number) {
    if (large && path.length > 3) {
      const smooth = [path[0]!];
      for (let i = 1; i < path.length; ++i) {
        smooth.push(along(path[i - 1]!, path[i]!, .16), along(path[i - 1]!, path[i]!, .84));
      }
      smooth.push(path[path.length - 1]!);
      path = smooth;
    }
    let a: Point | undefined;
    card.strip(path.length - 1, (i, put) => {
      const [x, y, width] = path[i]!;
      const p = path[Math.max(0, i - 1)]!, q = path[Math.min(path.length - 1, i + 1)]!;
      const dir = Math.atan2((q[1] - p[1]) * height, (q[0] - p[0]) * reach);
      const radius = width * height / 2;
      const centre = place(x, y, depth);
      const dx = Math.sin(dir) * radius, dy = -Math.cos(dir) * radius;
      const b = shift(centre, dx, dy);
      if (a && large && width > .02) {
        card.triangle(shift(a, 0, 0, .009), shift(b, 0, 0, .009), shift(b, -dx * .32, -dy * .32, .009),
          0x46282b, 0xd29e54, 0x613536);
      }
      put(b, shift(centre, -dx, -dy), 0x443039, 0x0a0d1d);
      a = b;
    });
  }
  function spray(path: Stem[], pads: Pad[], z: number) {
    branch(path, z);
    const [x, y] = path[path.length - 2]!;
    for (const [px, py, scale] of pads) {
      const width = Math.abs(reach) * scale * (.83 + .39 * random());
      const point = place(px, py, z + .018 + .016 * random());
      branch([[x, y, .011], [px + .04, py - .045, .008], [px, py, 0]], z);
      if (large) {
        const tail = shift(point, -Math.sign(reach) * width * .3, .036 * height, -.021);
        foliage(card, tail, width * .66, width * .14, tone, random);
      }
      foliage(card, point, width, width * (.21 + .04 * random()), tone, random);
    }
  }
  branch([[0, -.028, .087], [.038, .089, .057], [.031, .17, .052], [.14, .3, .045],
    [.114, .41, .039], [.06, .49, .035], [.068, .55, .029], [.16, .632, .023],
    [.17, .722, .021], [.11, .81, .016], [.17, .92, .01], [.21, .953, 0]], 0);
  spray([[.11, .41, .026], [.29, .47, .021], [.36, .444, .017], [.52, .45, .011], [.6, .52, 0]],
    [[.55, .483, .29], [.39, .535, .24], [.68, .52, .28]], .008);
  spray([[.075, .54, .022], [-.04, .558, .018], [-.15, .51, .014], [-.28, .525, .009], [-.34, .574, 0]],
    [[-.293, .555, .37], [-.135, .61, .27]], -.006);
  spray([[.154, .626, .02], [.29, .654, .014], [.392, .724, .008], [.46, .74, 0]],
    [[.432, .69, .37], [.29, .748, .29]], .015);
  spray([[.126, .81, .014], [-.047, .735, .01], [-.128, .81, 0]],
    [[-.084, .755, .29], [.022, .836, .27]], .004);
  spray([[.14, .885, .012], [.24, .928, .007], [.33, .91, 0]],
    [[.284, .89, .39], [.158, .952, .305]], .025);
  if (large) {
    branch([[.132, .308, .029], [.062, .32, .02], [-.01, .28, .011], [-.105, .32, 0]], .006);
    branch([[.29, .47, .015], [.34, .394, .007], [.44, .37, 0]], .011);
    branch([[.033, .063, .044], [-.053, .03, .021], [-.19, 0, 0]], .008);
    branch([[.033, .063, .035], [.11, .014, .014], [.2, -.024, 0]], .014);
  }
}

export function pines(card: Paper) {
  pine(card, [-5.86, 1.42, -16.29], 3.48, 3.01, pineInk, .24);
  pine(card, [-7.57, 1.72, -16.22], 1.82, -1.73, pineInk, .1);
  pine(card, [-4.04, .39, -16.55], .91, 1.17, pineJade, .23);
  pine(card, [8.06, 1.39, -16.27], 1.23, -2.04, pineInk, -.11);
  pine(card, [8.91, .98, -16.36], .85, 1.17, pineJade, .19);
  pine(card, [7.21, 1.58, -20.04], 3.16, -3.04, pineInk, -.095);
  pine(card, [5.26, .56, -20.13], .91, -1.42, pineJade, .21);
  pine(card, [8.65, 2.52, -20.34], 1.94, 1.86, pineJade, -.07);
  pine(card, [-9.04, 3.16, -19.87], 2.33, 2.4, pineInk, .21);
  pine(card, [-7.24, 1.41, -19.91], 2.12, 1.68, pineJade, -.08);
  pine(card, [-5.57, .7, -19.85], 1.32, 1.64, pineJade, .27);
  pine(card, [-6.05, 1.77, -23.71], 1.77, 1.42, pineJade, -.12);
  pine(card, [-3.38, 1.08, -23.54], .68, .68, pineJade, .14);
  pine(card, [3.16, .25, -23.4], .7, -.61, pineJade, .11);
  pine(card, [7.65, 1.73, -23.27], 1.57, -1.56, pineJade, .16);
  pine(card, [-1.05, .58, -25.35], .61, .73, pineMist, .19);
  pine(card, [-1.58, .38, -25.47], .48, -.45, pineMist, .15);
  pine(card, [3.54, .64, -25.42], .72, -.64, pineMist, .25);
}

/** Banks of brush tie the trees and their roots to the lip of each fold. */
export function brush(card: Paper, crest: Point[]) {
  const random = seeded(Math.round(25241 * crest[0]![0]));
  for (let i = 1; i < crest.length; ++i) {
    const a = crest[i - 1]!, b = crest[i]!;
    const span = b[0] - a[0];
    if (span < .22 || Math.abs(b[1] - a[1]) > span * 1.1) continue;
    const near = a[2] > -21;
    const n = Math.ceil(span / (near ? .43 : .3));
    for (let j = 0; j < n; ++j) {
      const at = along(a, b, (j + .24 + .45 * random()) / n);
      if (at[1] < .17 || random() < .16) continue;
      const h = (near ? .38 : .25) * (.35 + .74 * random());
      const size = .39 + h;
      const tone = random() < .25 ? laurel : near ? pineInk : pineJade;
      foliage(card, shift(at, 0, -.028, .06), size, h, tone, random, true);
      if (random() < .67) {
        foliage(card, shift(at, -.12, -.033, .14), size * .67, h * .66, pineJade, random, true);
      }
    }
  }
}

export function autumn(card: Paper) {
  const random = seeded(231);
  const copse = (at: Point, r: number, tone: Foliage) => {
    for (let i = 0; i < 6; ++i) {
      const u = random() - .5;
      const p = shift(at, r * u, r * (.24 - .37 * Math.abs(u)) * random(), i * .036);
      foliage(card, p, r * (.32 + .31 * random()), r * (.17 + .22 * random()), tone, random);
    }
  };
  copse([-3.68, 1.11, -23.44], .65, maple);
  copse([-5.84, 1.29, -23.55], .98, maple);
  copse([-6.21, 1.46, -23.52], .89, laurel);
  copse([6.52, .46, -23.46], .74, maple);
  copse([3.66, .24, -23.6], .41, laurel);
  copse([-1.97, .31, -25.45], .55, laurel);
}
