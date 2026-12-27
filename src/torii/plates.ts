import {
  BoxGeometry, Color, InstancedMesh, MathUtils, MeshBasicMaterial, Object3D, type Scene, type Texture,
} from 'three';
import { printInk } from './ink';
import { plateAt, plateStart } from './mosaic';
import type { Frame, Sculpture } from './types';

/** The last 3D surface has the exact proportions and ground colours of the links above it. */
export function createPlates(scene: Scene, paper: Texture): Sculpture {
  const box = new BoxGeometry(1, 1, 1);
  const clay = new Color(0x815238);
  const edge = new MeshBasicMaterial({ color: clay });
  const face = new MeshBasicMaterial();
  const ink = printInk(paper, face);
  const plates = new InstancedMesh(box, [edge, edge, face, edge, edge, edge], 24 * 16);
  plates.frustumCulled = false;
  scene.add(plates);
  const transform = new Object3D();
  const color = new Color();
  let aspect = 0, last = -1;
  return {
    update({ width, height, progress }: Frame) {
      plates.visible = progress >= .74;
      const portrait = width < height;
      const [columns, rows] = portrait ? [12, 24] : [24, 16];
      if (!plates.visible || (aspect === width / height && last === progress)) return;
      aspect = width / height;
      ink(aspect, columns, rows);
      last = progress;
      const w = aspect * 10 / columns, h = 10 / rows;
      const seal = MathUtils.smoothstep(progress, .84, .922);
      edge.color.copy(clay).lerp(face.color, seal);
      // Make the meeting edges cover one screen pixel at the end of the tilt.
      const bleed = seal * 10 / height;
      plates.count = columns * rows;
      for (let k = 0; k < plates.count; k++) {
        const x = k % columns, y = Math.floor(k / columns);
        const u = (x + .5) / columns, v = (y + .5) / rows;
        const start = plateStart(u, v);
        const rise = MathUtils.smoothstep(progress, start, start + .115);
        const pivot = 1 - rise;
        transform.position.set((u - .5) * aspect * 10, .31 * rise, (v - .5) * 10);
        transform.rotation.set(-.91 * pivot, pivot * .16, pivot * (u - .5) * .4);
        transform.scale.set((w + bleed) * rise, .14 * rise, (h + bleed) * rise);
        transform.updateMatrix();
        plates.setMatrixAt(k, transform.matrix);
        color.set(plateAt(x, y, portrait).color);
        plates.setColorAt(k, color.multiplyScalar(.43 + .57 * rise));
      }
      plates.instanceMatrix.needsUpdate = true;
      plates.instanceColor!.needsUpdate = true;
    },
    dispose() {
      scene.remove(plates);
      plates.dispose();
      box.dispose();
      edge.dispose();
      face.dispose();
    },
  };
}
