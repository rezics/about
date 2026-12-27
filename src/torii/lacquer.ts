import { Group, Mesh, MeshStandardMaterial, type Scene } from 'three';
import { paintedFinishes } from './urushi';
import type { GatePart, PaintedFinish, Sculpture } from './types';

export function createPaintedGate(scene: Scene, model: GatePart[], type: PaintedFinish): Sculpture {
  const group = new Group();
  const { finishes, evening } = paintedFinishes(type);
  const washi = new MeshStandardMaterial({ color: '#eee8dc', emissive: '#52412d', roughness: .82 });
  const breeze = { value: 0 };
  washi.onBeforeCompile = shader => {
    shader.uniforms.waveTime = breeze;
    shader.vertexShader = 'uniform float waveTime;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float phase = waveTime * 2.8 + uv.x * 5.6 - uv.y;
      transformed.xz += uv.y * uv.y * vec2(sin(phase * .84) * .042, .058 * cos(phase) - .028);
    `);
  };
  const straw = new MeshStandardMaterial({ color: '#c99450', metalness: .09, roughness: .75 });
  const materials = [...Object.values(finishes), washi, straw];
  for (const { geometry, name, finish } of model) {
    const surface = name.startsWith('shide') ? washi : name.startsWith('rope') ? straw : finishes[finish];
    const mesh = new Mesh(geometry, surface);
    group.add(mesh);
  }
  scene.add(group);
  return {
    update(frame) {
      group.visible = frame.progress < .32;
      breeze.value = frame.reduced ? 0 : frame.time;
      evening.value = frame.light === 'night' ? 1 : 0;
    },
    dispose() {
      scene.remove(group);
      materials.forEach(m => m.dispose());
    },
  };
}
