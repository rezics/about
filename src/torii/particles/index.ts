import {
  BufferAttribute, BufferGeometry, Color, DataTexture, Group, Mesh, Points, ShaderMaterial, Triangle, Vector3,
  type Scene,
} from 'three';
import { plateAt, plateStart } from '../mosaic';
import type { Frame, GatePart, Sculpture } from '../types';
import { coreVertex, coreFragment, sparkVertex, sparkFragment } from './shaders';

const columns = 24;
const rows = 16;
const perTile = 256;
const count = columns * rows * perTile;

/** A tiny texture shares the final pigments and the timing of each tile with the vertex shader. */
function palette(portrait: boolean) {
  const width = portrait ? 12 : columns;
  const height = portrait ? 24 : rows;
  const data = new Uint8Array(width * height * 4);
  const colour = new Color();
  for (let i = 0; i < width * height; i++) {
    const x = i % width;
    const y = Math.floor(i / width);
    colour.set(plateAt(x, y, portrait).color).multiplyScalar(255).toArray(data, i * 4);
    data[4 * i + 3] = Math.round(plateStart((x + .5) / width, (y + .5) / height) * 255);
  }
  const texture = new DataTexture(data, width, height);
  texture.needsUpdate = true;
  return texture;
}

/** Stratify by area, interleaving every part so lower budgets keep the complete gate. */
function sampleSurface(model: GatePart[]) {
  const points = new Float32Array(count * 3);
  const surface = new Int16Array(count * 4);
  const seeds = new Uint16Array(count * 4);
  const triangle = new Triangle();
  const direction = new Vector3();
  const sample = new Vector3();
  let seed = 349;
  const random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);

  function walk(areaPerPoint = Infinity) {
    let area = 0;
    let i = 0;
    for (const { geometry, finish } of model) {
      // Leave the thin gilding, paper and dark trim legible beneath the sparks.
      const coverage = finish === 'red' ? 1 : finish === 'black' ? .52 : .19;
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
        while (area > (i + .5) * areaPerPoint) {
          const r = Math.sqrt(random());
          const u = 1 - r;
          const v = r * random();
          const w = r - v;
          // A golden-ratio stride, coprime to the count, spreads every draw range over the model.
          const k = (i * 60755) % count;
          sample.copy(triangle.a).multiplyScalar(u)
            .addScaledVector(triangle.b, v).addScaledVector(triangle.c, w).toArray(points, k * 3);
          direction.fromBufferAttribute(normal, a).multiplyScalar(u)
            .addScaledVector(sample.fromBufferAttribute(normal, b), v)
            .addScaledVector(sample.fromBufferAttribute(normal, c), w)
            .normalize().multiplyScalar(32767).toArray(surface, k * 4);
          surface[k * 4 + 3] = coverage * 32767;
          // Adjacent patches of the sculpture travel together to neighbouring tiles.
          const tile = Math.floor(i / perTile);
          const row = Math.floor(tile / columns);
          const x = (tile % columns + random()) / columns;
          seeds[k * 4] = 65535 * (row % 2 ? 1 - x : x);
          seeds[k * 4 + 1] = 65535 * (row + random()) / rows;
          seeds[k * 4 + 2] = 65535 * random();
          seeds[k * 4 + 3] = 65535 * random();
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
  geometry.setAttribute('seed', new BufferAttribute(seeds, 4, true));
  return geometry;
}

export function createParticles(scene: Scene, model: GatePart[]): Sculpture {
  const root = new Group();
  const core = new Group();
  const wide = palette(false);
  const tall = palette(true);
  const uniforms = {
    clock: { value: 0 }, scroll: { value: 0 }, night: { value: 0 },
    deck: { value: wide }, aspect: { value: 1 }, pixels: { value: 1 },
  };
  const surface = (metal: number) => new ShaderMaterial({
    vertexShader: coreVertex, fragmentShader: coreFragment,
    uniforms: { ...uniforms, metal: { value: metal } },
  });
  const surfaces = { red: surface(0), black: surface(1), gold: surface(2), paper: surface(3) };
  for (const { name, geometry, finish } of model) {
    core.add(new Mesh(geometry, name.startsWith('shide-') ? surfaces.paper : surfaces[finish]));
  }
  const grains = new Points(sampleSurface(model), new ShaderMaterial({
    vertexShader: sparkVertex, fragmentShader: sparkFragment,
    transparent: true, depthWrite: false, uniforms,
  }));
  grains.frustumCulled = false;
  // Water ripples blur fine sparks. Sample fewer of them in the reflection.
  let budget = count;
  let scale = 1;
  grains.onBeforeRender = renderer => {
    const target = renderer.getRenderTarget();
    uniforms.pixels.value = (target?.height ?? renderer.domElement.height) * scale;
    grains.geometry.setDrawRange(0, Math.floor(target ? budget * .24 : budget));
  };
  root.add(core, grains);
  scene.add(root);
  return {
    update({ time, progress, light, width, height, quality, reduced }: Frame) {
      root.visible = progress < .93;
      core.visible = progress < .66;
      uniforms.clock.value = reduced ? 0 : time;
      uniforms.scroll.value = progress;
      uniforms.night.value = light === 'night' ? 1 : light === 'dusk' ? .46 : 0;
      uniforms.aspect.value = width / height;
      uniforms.deck.value = width < height ? tall : wide;
      budget = count * Math.min(1, width / 760) * quality * (.2 + .8 * quality);
      scale = 1 + .26 * (1 - quality);
    },
    dispose() {
      root.removeFromParent();
      wide.dispose();
      tall.dispose();
      grains.geometry.dispose();
      grains.material.dispose();
      for (const material of Object.values(surfaces)) material.dispose();
    },
  };
}
