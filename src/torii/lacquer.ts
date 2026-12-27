import { Group, Mesh, MeshStandardMaterial, type Scene, type Texture } from 'three';
import { createFan } from './fan';
import { paintedFinishes } from './urushi';
import type { GatePart, PaintedFinish, Sculpture } from './types';

export function createPaintedGate(scene: Scene, model: GatePart[], type: PaintedFinish, koi: Texture): Sculpture {
  const group = new Group();
  const gate = new Group();
  const fan = createFan(group, model, type, koi);
  const { finishes, release, evening } = paintedFinishes(type);
  const washi = new MeshStandardMaterial({ color: '#fbf7ed', emissive: '#756659', roughness: .82 });
  const straw = new MeshStandardMaterial({ color: '#c99450', metalness: .09, roughness: .75 });
  const materials = [...Object.values(finishes), washi, straw];
  materials.forEach(fan.bind);
  for (const { geometry, name, finish } of model) {
    const surface = name.startsWith('shide') ? washi : name.startsWith('rope') ? straw : finishes[finish];
    const mesh = new Mesh(geometry, surface);
    mesh.frustumCulled = false;
    gate.add(mesh);
  }
  group.add(gate);
  scene.add(group);
  return {
    update(frame) {
      group.visible = frame.progress < .934;
      gate.visible = frame.progress < .732;
      release.value = fan.update(frame);
      evening.value = frame.light === 'night' ? 1 : 0;
    },
    dispose() {
      scene.remove(group);
      materials.forEach(m => m.dispose());
      fan.dispose();
    },
  };
}
