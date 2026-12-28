import { type Object3D, PerspectiveCamera, Scene, SRGBColorSpace, WebGLRenderer } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { createInk } from './ink';
import type { Lettering } from './lettering';
import { createThreshold } from './threshold';
import { createLandscape } from './landscape';
import { createFlight } from './flight';
import { createRails } from './rails';
import { createAtlas } from './atlas';
import { artTime, bend, journeyLength, lineVisible } from './layout';
import { createPassages } from './passage';
import { createObservatory } from './observatory';
import { createStacks } from './stacks';
import { createHall } from './hall';
import { manuscript } from './manuscript';
import { createQuill } from './quill';
import { createVolume } from './volume';

function layer(group: Object3D) {
  const scene = new Scene();
  scene.add(group);
  return scene;
}

export function createScene(canvas: HTMLCanvasElement | OffscreenCanvas, compact: boolean, text: Lettering) {
  const renderer = new WebGLRenderer({ canvas, alpha: false, antialias: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.autoClear = false;
  const camera = new PerspectiveCamera(38, 1, 0.019, 65);
  camera.position.z = 0.5 / Math.tan((19 * Math.PI) / 180);
  const ink = createInk(text);
  const snow = createLandscape(ink, compact);
  const gate = createThreshold(ink, compact);
  const flight = createFlight();
  const rails = createRails(ink, compact);
  const world = layer(snow.root);
  const viaduct = layer(rails.root);
  const threshold = layer(gate.root);

  // Geometry is sampled between frames. A direct chapter link can finish
  // just the visible scene without waiting for the preceding ones.
  function prepare<T extends { root: Object3D; camera?: PerspectiveCamera; dispose(): void }>(
    samples: Generator<void, T>,
  ) {
    const scene = new Scene();
    let ready: T | undefined;
    function advance(deadline: number) {
      if (ready) return ready;
      while (performance.now() < deadline) {
        const batch = samples.next();
        if (batch.done) {
          ready = batch.value;
          scene.add(ready.root);
          if (deadline !== Infinity) void renderer.compileAsync(scene, ready.camera ?? camera);
          return ready;
        }
      }
    }
    return {
      warm: (deadline: number) => advance(deadline),
      use: () => advance(Infinity)!,
      draw() {
        renderer.clearDepth();
        renderer.render(scene, ready!.camera ?? camera);
      },
      dispose: () => ready?.dispose(),
    };
  }
  const map = prepare(createAtlas(compact));
  const passages = prepare(createPassages(compact, ink));
  const scope = prepare(createObservatory(compact));
  const stacks = prepare(createStacks(compact));
  const hall = prepare(createHall(compact));
  const script = manuscript(ink);
  const pen = prepare(createQuill(compact, ink, script));
  const volume = prepare(createVolume(compact, ink, script));
  const layers = [passages, map, scope, stacks, hall, pen, volume];
  let sx = 0,
    sy = 0,
    painted = false;

  return {
    render(input: Frame) {
      const q = input.progress * journeyLength;
      const t = artTime(q);
      const frame = { ...input, progress: t / 7 };
      const { width, height, dpr } = frame;
      const w = Math.round(width * dpr),
        h = Math.round(height * dpr);
      if (sx !== w || sy !== h) {
        sx = w;
        sy = h;
        renderer.setSize(w, h, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }
      const station = q > 4.09 && q < 5.87 ? hall.use() : undefined;
      station?.update(frame, q - 5, step(4.375, 4.669, q) - step(5.596, 5.814, q));
      ink.update(frame);
      snow.update(frame, station?.signal);
      if (q < bend.clear) {
        flight.update(frame, ink, q);
        rails.update(flight.field);
        gate.update(frame, flight.field.fov);
      }
      renderer.clear();
      renderer.render(world, camera);

      if (q > bend.release && q < 3.55) {
        map.use().update(frame, q);
        map.draw();
      }
      if (q < bend.clear) {
        if (gate.root.visible) renderer.render(threshold, flight.camera);
        renderer.render(viaduct, flight.camera);
      }
      if (!input.poster && lineVisible(q)) {
        passages.use().update(frame, q);
        passages.draw();
      }
      let aperture;
      if (q > 2.34 && q < 3.735) {
        const opacity = step(2.34, 2.84, q) - step(3.567, 3.735, q);
        const instrument = scope.use();
        instrument.update(frame, q - 3, opacity);
        aperture = instrument.aperture;
        scope.draw();
      }
      // The eyepiece frames the shelves. Match the compass on the moving
      // cover with the station clock before passing under its dial.
      if (q > 3.393 && q < 4.645) {
        const opacity = step(3.393, 3.553, q) - step(4.378, 4.645, q);
        stacks.use().update(frame, q - 4, opacity, aperture, station?.clock);
        stacks.draw();
      }
      if (station && q > 4.375) hall.draw();
      // The manuscript owns the projected line that the quill follows.
      if (q > 5.21 && q < 7.83) {
        const opacity = step(5.675, 5.866, q) - step(7.44, 7.83, q);
        volume.use().update(frame, q - 7, opacity);
        if (opacity > 0) volume.draw();
        if (q < 6.644) {
          pen.use().update(frame, q - 6, step(5.21, 5.39, q) - step(6.425, 6.644, q), station);
          pen.draw();
        }
      }
      renderer.getContext().flush();
      if (painted && q < journeyLength - 0.05) {
        const deadline = performance.now() + 3.5;
        for (const item of layers) if (!item.warm(deadline)) break;
      }
      painted = true;
    },
    dispose() {
      for (const item of [ink, snow, ...layers, rails]) item.dispose();
      renderer.dispose();
    },
  };
}
