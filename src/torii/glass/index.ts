import { Group, Mesh, MeshStandardMaterial, type Scene } from 'three';
import { roof, tie } from '../architecture';
import { GLASS_REFLECTION, GLASS_SURFACE, type GatePart, type Sculpture } from '../types';
import { createFacets } from './facets';
import { makeOptics } from './optics';

export function createGlass(scene: Scene, model: GatePart[]): Sculpture {
  const root = new Group();
  const { cast, gold, uniforms } = makeOptics();
  const pillar = cast(0, 1, 0);
  const smoked = cast(0, 1, 0, true);
  const tieBar = cast(tie.y, tie.height, 1);
  const beams = new Map<string, typeof pillar>();
  for (const beam of roof) {
    if (beam.finish !== 'gold') beams.set(beam.name, cast(beam.y, beam.height, 2, beam.finish === 'black'));
  }
  const turquoise = new MeshStandardMaterial({ color: '#2a99a9', metalness: .68, roughness: .17 });
  const ink = new MeshStandardMaterial({ color: '#163759', metalness: .61, roughness: .14 });

  for (const part of model) {
    if (part.finish === 'gold') {
      root.add(new Mesh(part.geometry, gold));
    } else {
      const dark = part.finish === 'black';
      const glass = beams.get(part.name) ?? (part.name === 'tie' ? tieBar : dark ? smoked : pillar);
      const surface = new Mesh(part.geometry, glass);
      const reverse = new Mesh(part.geometry, dark ? ink : turquoise);
      surface.layers.set(GLASS_SURFACE);
      reverse.layers.set(GLASS_REFLECTION);
      root.add(surface, reverse);
    }
  }
  scene.add(root);
  const facets = createFacets(scene);
  return {
    update(frame) {
      facets.update(frame);
      root.visible = frame.progress < .61;
      uniforms.clock.value = frame.reduced ? 0 : frame.time;
      uniforms.progress.value = frame.progress;
      uniforms.night.value = frame.light === 'night' ? 1 : 0;
    },
    dispose() {
      facets.dispose();
      root.removeFromParent();
      [pillar, smoked, tieBar, gold, ...beams.values(), turquoise, ink].forEach(m => m.dispose());
    },
  };
}
