import { BufferAttribute, BufferGeometry, Group, Points, ShaderMaterial, Vector2 } from 'three';
import { railway } from '../content/railway.en';
import { seedRandom, type Ink } from './ink';
import { film, feather, orbits, typeset } from './crossings/plates';
import { vertexShader, fragmentShader } from './crossings/shaders';

interface CrossingState {
  phase: number;
  coast?: boolean;
  time: number;
  night: number;
  opacity: number;
  height: number;
  width: number;
  dpr: number;
  pointerX: number;
  pointerY: number;
}

function* register(count: number, ink: Ink) {
  // All three prints are sampled once, in the same order on every visit.
  const random = seedRandom(4777);
  const swan = typeset(ink, railway.studio.swan);
  const coast = typeset(ink, railway.studio.coast);
  // Posters cannot change with a choice. Use the site's opening line there.
  const still = typeset(ink);
  const capacity = Math.max(swan.length, coast.length, still.length);
  const blank = [0, 0, 0, 0, 0, 0] as const;
  const geometry = new BufferGeometry();
  function field(name: string, stride: number) {
    const attr = new BufferAttribute(new Float32Array(count * stride), stride);
    geometry.setAttribute(name, attr);
    return attr;
  }
  const position = field('position', 3);
  const printInk = field('printInk', 4);
  const orbit = field('orbit', 4);
  const stream = field('stream', 2);
  const quill = field('quill', 3);
  const nib = field('nib', 3);
  const seedAttr = field('seed', 4);
  for (let i = 0; i < count; i++) {
    if (i % 768 === 0) yield;
    const f = film(random);
    const c = orbits(random);
    const q = i < capacity ? (swan[i] ?? blank) : feather(random, i);
    position.setXYZ(i, f[0], f[1], f[2]);
    printInk.setXYZW(i, f[3], f[4], f[5], f[6] ?? 0);
    orbit.setXYZW(i, c[0], c[1], c[2], c[3]);
    stream.setXY(i, c[4], c[5]);
    quill.setXYZ(i, q[0], q[1], q[2]);
    nib.setXYZ(i, q[3], q[4], q[5]);
    seedAttr.setXYZW(i, random(), random(), random(), random());
  }
  // Only the short run of text at the nib changes. Keep the feather and
  // film in exactly the same places on the return trip.
  let active = swan;
  function write(atCoast?: boolean) {
    const next = atCoast === undefined ? still : atCoast ? coast : swan;
    if (active === next) return;
    active = next;
    for (let i = 0; i < capacity; i++) {
      const q = next[i] ?? blank;
      quill.setXYZ(i, q[0], q[1], q[2]);
      nib.setXYZ(i, q[3], q[4], q[5]);
    }
    for (const attr of [quill, nib]) {
      attr.addUpdateRange(0, capacity * 3);
      attr.needsUpdate = true;
    }
  }
  return { geometry, write };
}

export function* createCrossings(compact: boolean, ink: Ink) {
  const root = new Group();
  const { geometry, write } = yield* register(compact ? 36_000 : 80_000, ink);
  const uniforms = {
    letters: ink.uniforms.glyphs,
    phase: { value: 0 },
    night: { value: 1 },
    opacity: { value: 1 },
    clock: { value: 0 },
    pointer: { value: new Vector2() },
    pixelRatio: { value: 1 },
    height: { value: 1 },
    compact: { value: Number(compact) },
  };
  const material = new ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader,
    fragmentShader,
    uniforms,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  root.add(points);
  return {
    root,
    update(state: CrossingState) {
      write(state.coast);
      uniforms.phase.value = state.phase;
      uniforms.night.value = state.night;
      uniforms.opacity.value = state.opacity;
      uniforms.clock.value = state.time;
      uniforms.pointer.value.set(state.pointerX, state.pointerY);
      uniforms.pixelRatio.value = state.dpr;
      uniforms.height.value = state.height;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
