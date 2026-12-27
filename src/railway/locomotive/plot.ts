import { BufferAttribute, BufferGeometry } from 'three';

export type V = [number, number, number];
export type Stroke = [ink: number, weight: number, coverage: number];
export const iron: Stroke = [0, 0.93, 0.96];
export const steel: Stroke = [1, 0.91, 0.78];
export const trim: Stroke = [1, 1.16, 1];
export const rivet: Stroke = [1, 1.49, 1];
export const shadow: Stroke = [0, 0.89, 0.54];
export const brass: Stroke = [2, 1, 1];
export const red: Stroke = [3, 1.06, 1];
export const light: Stroke = [4, 1.14, 1];
export const lamp: Stroke = [5, 1.13, 1];
export const tau = 2 * Math.PI;

// Four groups share a crank angle. The rim rotates, the coupling rod stays
// parallel to the ground, the connecting rod pitches and the piston slides.
export const rim = 1,
  coupling = 2,
  connecting = 3,
  piston = 4;

export function pointPen(compact: boolean) {
  const density = compact ? 0.4 : 1;
  // Allocate the GPU buffers directly. During first paint the character field
  // and train are built together, so keeping temporary copies is expensive.
  const capacity = compact ? 37_850 : 94_400;
  const xyz = new Float32Array(capacity * 3);
  const paint = new Float32Array(capacity * 4);
  const faces = new Int8Array(capacity * 3);
  const gears = new Float32Array(capacity * 3);
  let count = 0;
  let nx = 0,
    ny = 0,
    nz = 0,
    movement = 0,
    cx = 0,
    radius = 0;
  let seed = 98029;
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  function facing(x = 0, y = 0, z = 0) {
    nx = x;
    ny = y;
    nz = z;
  }
  function motion(type = 0, center = 0, r = 0) {
    movement = type;
    cx = center;
    radius = r;
  }
  function dot(x: number, y: number, z: number, style: Stroke = iron) {
    const i = count * 3,
      j = count * 4;
    xyz[i] = x;
    xyz[i + 1] = y;
    xyz[i + 2] = z;
    paint[j] = style[0];
    paint[j + 1] = style[1];
    paint[j + 2] = style[2];
    paint[j + 3] = rand();
    faces[i] = nx;
    faces[i + 1] = ny;
    faces[i + 2] = nz;
    gears[i] = movement;
    gears[i + 1] = cx;
    gears[i + 2] = radius;
    count++;
  }
  function stroke(from: V, to: V, style: Stroke = iron, pitch = 0.008) {
    const [x, y, z] = from;
    const dx = to[0] - x,
      dy = to[1] - y,
      dz = to[2] - z;
    const count = Math.max(1, Math.round((Math.hypot(dx, dy, dz) * density) / pitch));
    for (let j = 0; j < count; j++) {
      const k = (j + 0.28 * rand()) / count;
      dot(x + k * dx, y + k * dy, z + k * dz, style);
    }
  }
  function path(style: Stroke, ...points: V[]) {
    for (let i = 1; i < points.length; i++) stroke(points[i - 1]!, points[i]!, style);
  }
  function arc(x: number, y: number, z: number, r: number, style: Stroke, a = 0, b = tau, pitch = 0.008) {
    const count = Math.max(4, Math.round(((b - a) * r * density) / pitch));
    for (let j = 0; j < count; j++) {
      const theta = a + ((b - a) * j) / count;
      dot(x + r * Math.cos(theta), y + r * Math.sin(theta), z, style);
    }
  }
  // Distribute the ink independently of resolution. Only projected dot size changes at runtime.
  function scatter(count: number, surface: (u: number, v: number) => void) {
    const n = Math.round(count * density);
    for (let i = 0; i < n; i++) surface(rand(), rand());
  }
  function geometry() {
    if (count > capacity) throw new Error('Locomotive exceeds the point budget');
    const shape = new BufferGeometry();
    shape.setAttribute('position', new BufferAttribute(xyz.subarray(0, count * 3), 3));
    shape.setAttribute('paint', new BufferAttribute(paint.subarray(0, count * 4), 4));
    shape.setAttribute('facing', new BufferAttribute(faces.subarray(0, count * 3), 3));
    shape.setAttribute('motion', new BufferAttribute(gears.subarray(0, count * 3), 3));
    return shape;
  }
  return { dot, facing, motion, stroke, path, arc, scatter, rand, geometry };
}

export type Pen = ReturnType<typeof pointPen>;
