import { Group, type Scene } from 'three';
import { bind } from './binding';
import { celestial } from './sky';
import { viaduct } from './bridge';
import { railroad } from './railway';
import { steam } from './steam';
import { horizon } from './hills';
import { woodland } from './woodland';
import { fibres } from './print';

export function createFolio(scene: Scene, compact: boolean) {
  const root = new Group();
  root.name = 'Night on the Galactic Railroad';
  scene.add(root);
  const grain = fibres();
  const clock = { open: { value: 1 }, time: { value: 0 }, grain: { value: grain } };
  const release = [
    ...bind(root, clock, compact),
    ...celestial(root, clock, compact),
    ...horizon(root, clock, compact),
    viaduct(root, clock, compact),
    railroad(root, clock, compact),
    steam(root, clock, compact),
    ...woodland(root, clock, compact),
  ];
  return {
    root,
    update(open: number, time: number) {
      clock.open.value = open;
      clock.time.value = time;
    },
    dispose() {
      if (!release.length) return;
      root.removeFromParent();
      for (const dispose of release) dispose();
      release.length = 0;
      grain.dispose();
    },
  };
}
