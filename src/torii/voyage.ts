import { Group, MathUtils, type Scene } from 'three';
import { createBinding } from './book';
import { endView, indexZ } from './camera';
import { ease } from './course';
import { createFoldedGate } from './folded-gate';
import { createIslands } from './islands';
import { createLanterns } from './lanterns';
import { createMoon } from './moon';
import { frameOpening } from './threshold';
import type { Frame, Sculpture } from './types';

const mix = MathUtils.lerp;
const centre = -22;
const ratio = (endView.z - centre) / (endView.z - indexZ);

/** One continuous coordinate system. The scene on the far side of the
 * torii stands on the surface that will become the open book. */
export function createVoyage(scene: Scene, compact: boolean): Sculpture {
  const book = new Group();
  const pages = new Group();
  pages.position.z = -centre;
  book.add(pages);
  scene.add(book);
  const spread = { value: 0 };
  const relief = new Group();
  pages.add(relief);
  const parts = [
    createMoon(pages),
    createFoldedGate(pages, compact),
    createLanterns(pages),
    createIslands(relief, compact),
  ];
  frameOpening(pages, relief, spread);
  parts.push(createBinding(pages, compact, spread));
  return {
    update(frame: Frame) {
      const p = frame.progress;
      const aspect = frame.width / frame.height;
      const tall = aspect < 1;
      const lift = ease(.567, .693, p);
      const place = ease(.697, .958, p);
      const focus = frame.focus?.index === 0 ? frame.focus.amount : 0;
      // Allow for the near corners sweeping out wider than the spine
      // while the reader turns the volume towards the unfolded sheet.
      const travel = Math.min(.93 * aspect, .69 + .31 * ease(.7, 1.55, aspect));
      const drift = .43 * Math.min(aspect * 1.55, 1) * (1 - ease(.91, 1.64, aspect)) * Math.sin(Math.PI * place);
      const size = Math.min(tall ? aspect * 7.76 : 2.995 * aspect, tall ? 3.51 : 7.8);
      const scale = size * ratio / 27.6;
      const pocketX = tall ? 0 : -aspect * 35 / 12 + .105;
      const pocketY = tall ? 3.29 : 1.47;
      book.position.set(
        ratio * pocketX * place + drift,
        lift * mix(4.11, endView.y + ratio * pocketY, place),
        centre,
      );
      book.scale.setScalar(mix(1, mix(.342 * travel, scale, place), lift) * (1 + .045 * focus));
      book.rotation.set(
        .114 * lift + .27 * place + .105 * focus * (frame.focus?.y ?? 0),
        -.33 * lift + (tall ? .37 : .565) * place + .184 * focus * (frame.focus?.x ?? 0),
        -.015 * lift + .026 * place,
        'YXZ',
      );
      for (const part of parts) part.update(frame);
    },
    dispose() {
      for (const part of parts) part.dispose();
      scene.remove(book);
    },
  };
}
