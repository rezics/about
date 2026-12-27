import {
  BoxGeometry, BufferGeometry, CatmullRomCurve3, CylinderGeometry, LatheGeometry,
  TorusGeometry, TubeGeometry, Vector2, Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { plaque, postRadius, postX, roof, sweep, tie } from './architecture';
import type { GatePart } from './types';

function timber(width: number, height: number, depth: number, bevel: number, x: number, y: number, z = 0) {
  return new RoundedBoxGeometry(width, height, depth, 2, bevel).translate(x, y, z);
}

/** A bevelled rail, subdivided lengthwise so its whole face can bend into a fan. */
function curvedBeam({ half, y, height, depth }: typeof roof[number], span: number) {
  const body = new BoxGeometry(2, 2, 2, span, 7, 7);
  const p = body.getAttribute('position'), n = body.getAttribute('normal');
  const bevel = Math.min(.024, height * .29);
  const point = new Vector3(), normal = new Vector3();
  const inside = new Vector3(half - bevel, height / 2 - bevel, depth / 2 - bevel);
  const outside = inside.clone().negate();

  // Concentrate the last three subdivisions of each side on the roundover.
  const axis = (v: number, limit: number, steps: number) => {
    const t = (1 - Math.abs(v)) * steps * .5;
    const amount = t < 3 ? limit + bevel * (1 - t / 3) : limit * (1 - (t - 3) / (steps * .5 - 3));
    return Math.sign(v) * amount;
  };
  for (let i = 0; i < p.count; i++) {
    point.set(axis(p.getX(i), inside.x, span), axis(p.getY(i), inside.y, 7), axis(p.getZ(i), inside.z, 7));
    normal.copy(point);
    point.clamp(outside, inside);
    normal.sub(point).normalize();
    point.addScaledVector(normal, bevel);
    const flare = .12 * point.x / half;
    const x = point.x + flare * (point.y - height / 2);
    p.setXYZ(i, x, y + height / 2 + point.y + sweep(x), point.z);
    normal.y -= flare * normal.x;
    normal.x -= .51 * 2.55 / 3.95 * Math.sign(x) * (Math.abs(x) / 3.95) ** 1.55 * normal.y;
    normal.normalize();
    n.setXYZ(i, normal.x, normal.y, normal.z);
  }
  return body;
}

/** Turned sleeves sit on the same shallow taper as the two round pillars. */
function post(compact: boolean, side: number, low: number, high: number, offset = 0, bevel = .012) {
  const r = (y: number) => postRadius(y) + offset;
  const section = [new Vector2(0, low)];
  for (let j = 0; j <= 4; j++) {
    const a = j * Math.PI / 8;
    const y = low + bevel * (1 - Math.cos(a));
    section.push(new Vector2(r(y) - bevel * (1 - Math.sin(a)), y));
  }
  if (high - low > 2) {
    const slices = compact ? 24 : 40;
    for (let j = 1; j < slices; j++) {
      const y = low + (high - low) * j / slices;
      section.push(new Vector2(r(y), y));
    }
  }
  for (let j = 4; j >= 0; j--) {
    const a = j * Math.PI / 8;
    const y = high - bevel * (1 - Math.cos(a));
    section.push(new Vector2(r(y) - bevel * (1 - Math.sin(a)), y));
  }
  section.push(new Vector2(0, high));
  const shape = new LatheGeometry(section, compact ? 24 : 64);
  const p = shape.getAttribute('position'), n = shape.getAttribute('normal');
  const normal = new Vector3();
  for (let i = 0; i < p.count; i++) {
    p.setX(i, p.getX(i) + side * postX(p.getY(i)));
    normal.fromBufferAttribute(n, i);
    normal.y += .045 * side * normal.x;
    normal.normalize();
    n.setXYZ(i, normal.x, normal.y, normal.z);
  }
  return shape;
}

function join(parts: BufferGeometry[]) {
  return mergeGeometries(parts.map(p => p.index ? p.toNonIndexed() : p));
}

function cord(compact: boolean) {
  const strands: BufferGeometry[] = [];
  for (let strand = 0; strand < 3; strand++) {
    const points = [];
    for (let i = 0; i <= 256; i++) {
      const t = i / 128 - 1;
      const a = t * 92 + strand * Math.PI * 2 / 3;
      points.push(new Vector3(t * 2.13, 3.08 + .38 * t * t + Math.sin(a) * .014, .078 + Math.cos(a) * .014));
    }
    strands.push(new TubeGeometry(new CatmullRomCurve3(points), compact ? 148 : 328, .014, compact ? 4 : 6));
  }
  return join(strands);
}

/** A folded strip has a light and a shaded face at every bend. */
function shide(x: number, compact: boolean) {
  const paper = [];
  for (let i = 0; i < 4; i++) {
    const s = i % 2 ? 1 : -1;
    const fold = compact ? new BoxGeometry(.103, .114, .007) : timber(.103, .114, .007, .002, 0, 0);
    fold.rotateY(s * .28).rotateX(s * .46).rotateZ(-.24);
    fold.translate(x + s * .025 + .016 * i, 3.028 + .38 * (x / 2.13) ** 2 - i * .073, .087);
    paper.push(fold);
  }
  return join(paper);
}

export function createGate(compact = false): GatePart[] {
  const parts: GatePart[] = [];
  function add(name: string, finish: GatePart['finish'], geometry: BufferGeometry) {
    geometry.name = name;
    geometry.computeBoundingBox();
    parts.push({ name, finish, geometry });
  }

  for (const layer of roof) add(layer.name, layer.finish, curvedBeam(layer, compact ? 48 : 88));
  add('tie', 'red', timber(2 * tie.half, tie.height, tie.depth, .021, 0, tie.y + tie.height / 2));
  for (const side of [-1, 1]) {
    const prefix = side > 0 ? 'east-' : 'west-';
    const x = side * tie.half;
    add(prefix + 'tip', 'black', timber(.147, .365, .312, .014, x, 3.757));
    add(prefix + 'tip-band', 'gold', timber(.023, .372, .32, .005, x - side * .06, 3.757));
    add(prefix + 'key', 'red', timber(.47, .093, .208, .011, side * 2.474, 3.962));
    add(prefix + 'pillar', 'red', post(compact, side, .35, 4.86));
    add(prefix + 'foot', 'black', post(compact, side, -.12, .47, .03, .017));
    add(prefix + 'boot', 'gold', post(compact, side, .45, .515, .037, .009));
    add(prefix + 'cuff', 'gold', post(compact, side, .564, .588, .009, .005));
    add(prefix + 'collar', 'gold', post(compact, side, 4.655, 4.70, .034, .008));
    add(prefix + 'capital', 'black', post(compact, side, 4.69, 4.875, .074, .024));
    add(prefix + 'seat', 'red', post(compact, side, 4.847, 4.935, .046, .014));
  }

  const y = (plaque.top + plaque.bottom) * .5;
  add('strut', 'red', timber(plaque.width, plaque.top - plaque.bottom, plaque.depth, .021, 0, y));
  add('bezel', 'gold', timber(.456, .68, .067, .025, 0, y, .115));
  add('tablet', 'black', timber(.41, .628, .062, .023, 0, y, .139));
  add('sun', 'gold', join([
    new CylinderGeometry(.086, .086, .02, 44).rotateX(Math.PI / 2).translate(0, y, .172),
    new TorusGeometry(.13, .009, 5, 56).translate(0, y, .175),
  ]));
  add('rope-braid', 'gold', cord(compact));
  for (const x of [-1.5, -.91, -.307, .307, .91, 1.5]) add('shide-' + x, 'gold', shide(x, compact));
  return parts;
}
