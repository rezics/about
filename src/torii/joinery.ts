import {
  BoxGeometry, BufferGeometry, CatmullRomCurve3, Float32BufferAttribute,
  LatheGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3,
} from 'three';
import { postRadius, postX, sweep } from './architecture';

export const sleeveZ = 1.16;
export const stays = [.94, 2.08] as const;
export const sleeveRadius = (y: number) => .155 - .006 * y;

/** Spend subdivisions on the roundovers, leaving the planed faces flat. */
export function timber(width: number, height: number, depth: number, bevel: number, span = 3, pitch = 0) {
  const end = span > 3 ? 5 : 3;
  const cross = pitch ? end + 1 : end;
  const body = new BoxGeometry(2, 2, 2, span, end, cross);
  const p = body.getAttribute('position'), n = body.getAttribute('normal');
  const point = new Vector3(), normal = new Vector3();
  const inside = new Vector3(width / 2 - bevel, height / 2 - bevel, depth / 2 - bevel);
  const outside = inside.clone().negate();
  const axis = (v: number, limit: number, steps: number) => {
    const t = Math.round((1 - Math.abs(v)) * steps * .5);
    const edge = (end - 1) / 2;
    const amount = t < edge ? limit + bevel * (1 - t / edge) : limit * (1 - (t - edge) / (steps * .5 - edge));
    return Math.sign(v) * amount;
  };
  for (let i = 0; i < p.count; i++) {
    point.set(axis(p.getX(i), inside.x, span), axis(p.getY(i), inside.y, end), axis(p.getZ(i), inside.z, cross));
    normal.copy(point);
    point.clamp(outside, inside);
    normal.sub(point).normalize();
    point.addScaledVector(normal, bevel);
    if (pitch && point.y > 0) {
      point.y += pitch * (1 - Math.abs(point.z) * 2 / depth);
      normal.z += Math.sign(point.z) * (pitch * 2 / depth) * normal.y;
      normal.normalize();
    }
    p.setXYZ(i, point.x, point.y, point.z);
    n.setXYZ(i, normal.x, normal.y, normal.z);
  }
  return body;
}

export function curvedBeam(half: number, y: number, height: number, depth: number, compact: boolean, pitch = 0) {
  const body = timber(half * 2, height, depth, Math.min(.024, height * .29), compact ? 24 : 44, pitch);
  const p = body.getAttribute('position'), n = body.getAttribute('normal');
  const normal = new Vector3();
  for (let i = 0; i < p.count; i++) {
    const flare = .12 * p.getX(i) / half;
    const x = p.getX(i) + flare * (p.getY(i) - height / 2);
    p.setXYZ(i, x, y + height / 2 + p.getY(i) + sweep(x), p.getZ(i));
    normal.fromBufferAttribute(n, i);
    normal.y -= flare * normal.x;
    normal.x -= .51 * 2.55 / 3.95 * Math.sign(x) * (Math.abs(x) / 3.95) ** 1.55 * normal.y;
    normal.normalize();
    n.setXYZ(i, normal.x, normal.y, normal.z);
  }
  return body;
}

/** The four sleeve posts lean with the two pillars. All six meet the water at x = ±2.3. */
export function column(side: number, z: number, compact: boolean) {
  const radius = z ? sleeveRadius : postRadius;
  const segments = compact ? (z ? 16 : 24) : (z ? 28 : 48);
  return (low: number, high: number, offset = 0, bevel = .009, flare = 0) => {
    const section = [new Vector2(0, low)];
    const steps = compact ? 1 : 2;
    for (const end of [-1, 1]) {
      for (let i = 0; i <= steps; i++) {
        const a = (end < 0 ? i : steps - i) * Math.PI / (2 * steps);
        const y = (end < 0 ? low : high) - end * bevel * (1 - Math.cos(a));
        const r = radius(y) + offset + flare * (y - low) / (high - low);
        section.push(new Vector2(r - bevel * (1 - Math.sin(a)), y));
      }
    }
    section.push(new Vector2(0, high));
    const shape = new LatheGeometry(section, segments);
    const p = shape.getAttribute('position'), n = shape.getAttribute('normal');
    const normal = new Vector3();
    for (let i = 0; i < p.count; i++) {
      p.setX(i, p.getX(i) + side * postX(p.getY(i)));
      p.setZ(i, p.getZ(i) + z);
      normal.fromBufferAttribute(n, i);
      normal.y += .045 * side * normal.x;
      normal.normalize();
      n.setXYZ(i, normal.x, normal.y, normal.z);
    }
    return shape;
  };
}

/** Domed nail heads and the large gilt sun share one turned profile, facing +Z. */
export function boss(radius: number, compact: boolean) {
  return new LatheGeometry([
    new Vector2(radius, -.009), new Vector2(radius, radius * .025),
    new Vector2(radius * .84, radius * .14), new Vector2(radius * .55, radius * .22),
    new Vector2(0, radius * .26),
  ], radius > .07 ? (compact ? 20 : 32) : (compact ? 8 : 12)).rotateX(Math.PI / 2);
}

/** The western fitting narrows to two points along an open arc. */
export function crescent(compact: boolean) {
  const arc = Math.PI * 1.29;
  const form = new TorusGeometry(.086, .031, compact ? 5 : 8, compact ? 16 : 32, arc);
  const p = form.getAttribute('position'), uv = form.getAttribute('uv');
  for (let i = 0; i < p.count; i++) {
    const u = uv.getX(i);
    const taper = Math.sin(u * Math.PI);
    const radius = .086 + Math.cos(uv.getY(i) * Math.PI * 2) * .031 * taper;
    p.setXYZ(i, radius * Math.cos(u * arc), radius * Math.sin(u * arc), p.getZ(i) * .44 * taper);
  }
  return form.rotateZ(Math.PI - arc / 2);
}

const ropeZ = .255;
const sag = (x: number) => 3.09 + .365 * (x / 2.14) ** 2;

export function braid(compact: boolean) {
  const strands: BufferGeometry[] = [];
  for (let strand = 0; strand < 3; strand++) {
    const points = [];
    const steps = compact ? 136 : 256;
    for (let i = 0; i <= steps; i++) {
      const t = i * 2 / steps - 1;
      const a = t * 26 * Math.PI + strand * Math.PI * 2 / 3;
      const x = t * 2.14;
      points.push(new Vector3(x, sag(x) + Math.sin(a) * .018, ropeZ + Math.cos(a) * .018));
    }
    strands.push(new TubeGeometry(new CatmullRomCurve3(points), steps, .017, compact ? 4 : 6));
  }
  for (const side of [-1, 1]) {
    for (const y of [3.421, 3.462]) {
      const winding = new TorusGeometry(postRadius(y) + .014, .022, compact ? 4 : 6, compact ? 24 : 40);
      strands.push(winding.rotateX(Math.PI / 2).translate(side * postX(y), y, 0));
    }
    // Lash the three standing strands to both turns around the pillar.
    for (const x of [2.105, 2.124, 2.143]) {
      const binding = new TorusGeometry(.04, .011, compact ? 4 : 6, compact ? 10 : 16);
      strands.push(binding.scale(.77, 1.1, 1).rotateY(Math.PI / 2).rotateZ(.18 * side)
        .translate(side * x, 3.442, ropeZ));
    }
  }
  return strands;
}

/** One continuous strip per shide. Duplicate the back of each crease so it
 * takes the light from both sides. UV gives the wind its phase and leverage. */
export function paper() {
  const positions: number[] = [], uv: number[] = [], indices: number[] = [];
  const folds = [
    // Horizontal drift, drop from the braid, depth of fold.
    [0, 0, 0], [0, .061, .037], [-.076, .111, .012],
    [.024, .155, -.034], [-.056, .211, -.002],
    [.044, .256, .039], [-.035, .309, .01], [.057, .348, -.042], [.054, .404, -.026],
  ] as const;
  for (const x of [-1.5, -.91, -.307, .307, .91, 1.5]) {
    const phase = .5 + .5 * Math.sin(x * 9);
    const twist = .12 * Math.cos(x * 5) - .22;
    for (let i = 1; i < folds.length; i++) {
      for (const face of [1, -1]) {
        const start = positions.length / 3;
        for (const row of [i - 1, i]) {
          const [drift, drop, depth] = folds[row]!;
          for (const edge of [-1, 1]) {
            const width = edge * face * .053;
            const offset = drift + width;
            const across = width * (twist + .53 * drop);
            positions.push(x + offset + (.13 * phase - .055) * drop,
              sag(x) - drop * (.94 + .06 * phase) + across,
              ropeZ + depth + offset * (.11 + .32 * phase) + drop * .085 * Math.sin(x * 17));
            uv.push(phase, drop / .404);
          }
        }
        indices.push(start, start + 2, start + 1, start + 1, start + 2, start + 3);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
