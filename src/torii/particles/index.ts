import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  Mesh,
  Points,
  ShaderMaterial,
  Triangle,
  Vector3,
  type Scene,
} from 'three';
import type { TypeUniforms } from '../characters';
import type { GatePart, Sculpture } from '../types';
import { coreVertex, coreFragment, sparkVertex, sparkFragment } from './shaders';

const count = 98_304;

/** Stratify by area, interleaving every part so lower budgets keep the complete gate. */
function sampleSurface(model: GatePart[]) {
  const points = new Float32Array(count * 3);
  const surface = new Int16Array(count * 4);
  const seeds = new Uint16Array(count * 2);
  const triangle = new Triangle();
  const direction = new Vector3();
  const sample = new Vector3();
  let seed = 349;
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;

  function walk(areaPerPoint = Infinity) {
    let area = 0;
    let i = 0;
    for (const { geometry, finish } of model) {
      // Leave the thin gilding, paper and dark trim legible beneath the sparks.
      const coverage = finish === 'red' ? 1 : finish === 'black' ? 0.52 : 0.19;
      const position = geometry.getAttribute('position');
      const normal = geometry.getAttribute('normal');
      const index = geometry.index;
      const length = index?.count ?? position.count;
      for (let j = 0; j < length; j += 3) {
        const a = index ? index.getX(j) : j;
        const b = index ? index.getX(j + 1) : j + 1;
        const c = index ? index.getX(j + 2) : j + 2;
        triangle.a.fromBufferAttribute(position, a);
        triangle.b.fromBufferAttribute(position, b);
        triangle.c.fromBufferAttribute(position, c);
        area += triangle.getArea();
        while (area > (i + 0.5) * areaPerPoint) {
          const r = Math.sqrt(random());
          const u = 1 - r;
          const v = r * random();
          const w = r - v;
          // A golden-ratio stride, coprime to the count, spreads every draw range over the model.
          const k = (i * 60755) % count;
          sample
            .copy(triangle.a)
            .multiplyScalar(u)
            .addScaledVector(triangle.b, v)
            .addScaledVector(triangle.c, w)
            .toArray(points, k * 3);
          direction
            .fromBufferAttribute(normal, a)
            .multiplyScalar(u)
            .addScaledVector(sample.fromBufferAttribute(normal, b), v)
            .addScaledVector(sample.fromBufferAttribute(normal, c), w)
            .normalize()
            .multiplyScalar(32767)
            .toArray(surface, k * 4);
          surface[k * 4 + 3] = coverage * 32767;
          seeds[k * 2] = 65535 * random();
          seeds[k * 2 + 1] = 65535 * random();
          i++;
        }
      }
    }
    return area;
  }
  const totalArea = walk();
  walk(totalArea / count);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(points, 3));
  geometry.setAttribute('surface', new BufferAttribute(surface, 4, true));
  geometry.setAttribute('seed', new BufferAttribute(seeds, 2, true));
  return geometry;
}

export function createParticles(scene: Scene, model: GatePart[], uniforms: TypeUniforms, compact: boolean): Sculpture {
  const root = new Group();
  const core = new Group();
  const surface = (metal: number) =>
    new ShaderMaterial({
      vertexShader: coreVertex,
      fragmentShader: coreFragment,
      uniforms: { ...uniforms, metal: { value: metal } },
    });
  const surfaces = { red: surface(0), black: surface(1), gold: surface(2), paper: surface(3) };
  for (const { name, geometry, finish } of model) {
    core.add(new Mesh(geometry, name.startsWith('shide-') ? surfaces.paper : surfaces[finish]));
  }
  const grains = new Points(
    sampleSurface(model),
    new ShaderMaterial({
      vertexShader: sparkVertex,
      fragmentShader: sparkFragment,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      uniforms,
    }),
  );
  grains.frustumCulled = false;
  grains.renderOrder = -4;
  root.add(core, grains);
  scene.add(root);
  return {
    update({ progress, width, quality }) {
      root.visible = progress < 0.265;
      const budget = count * Math.min(1, width / 960) * quality;
      grains.geometry.setDrawRange(0, Math.floor(budget * (compact ? 0.59 : 1)));
    },
    dispose() {
      root.removeFromParent();
      grains.geometry.dispose();
      grains.material.dispose();
      for (const material of Object.values(surfaces)) material.dispose();
    },
  };
}
