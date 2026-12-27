import { type Object3D, PerspectiveCamera, Scene, Vector3, SRGBColorSpace, WebGLRenderer } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { createInk } from './ink';
import { createStar } from './star';
import { createThreshold } from './threshold';
import { createLandscape } from './landscape';
import { createFlight } from './flight';
import { createRails } from './rails';
import { createAtlas } from './atlas';
import { artTime, journeyLength } from './layout';
import { chartView } from './route';
import { createCygnus } from './cygnus';
import { createObservatory } from './observatory';
import { createStacks } from './stacks';
import { createHall } from './hall';
import { createArchive } from './archive';
import { createQuill } from './quill';
import { createVolume } from './volume';

function layer(group: Object3D) {
  const scene = new Scene();
  scene.add(group);
  return scene;
}

export function createScene(canvas: HTMLCanvasElement | OffscreenCanvas, compact = false) {
  const renderer = new WebGLRenderer({ canvas, alpha: false, antialias: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.autoClear = false;
  const camera = new PerspectiveCamera(38, 1, 0.019, 65);
  camera.position.z = 0.5 / Math.tan((19 * Math.PI) / 180);
  const ink = createInk();
  const snow = createLandscape(ink, compact);
  const gate = createThreshold(ink, compact);
  const flight = createFlight();
  const rails = createRails(ink, compact);
  const star = createStar(compact);
  const glint = layer(star.root);
  const world = layer(snow.root);
  const viaduct = layer(rails.root);
  const threshold = layer(gate.root);
  const primary = new Vector3();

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
  const cygnus = prepare(createCygnus(compact));
  const scope = prepare(createObservatory(compact));
  const stacks = prepare(createStacks(compact));
  const hall = prepare(createHall(compact));
  const archive = prepare(createArchive(compact, ink));
  const pen = prepare(createQuill(compact, ink));
  const volume = prepare(createVolume(compact, ink));
  const layers = [map, cygnus, scope, stacks, hall, archive, pen, volume];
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
      ink.update(frame);
      snow.update(frame);
      const view = q < 5.04 ? chartView(q, width, height) : undefined;
      if (view && t < 2.635) {
        flight.update(frame, ink, q, view);
        rails.update(flight.field);
        gate.update(frame, flight.field.fov);
        primary.copy(flight.screen);
      }
      renderer.clear();
      renderer.render(world, camera);

      if (view) {
        if (q > 1.32) {
          map.use().update(frame, view, q);
          map.draw();
        }
        if (t < 2.635) {
          if (gate.root.visible) renderer.render(threshold, flight.camera);
          renderer.render(viaduct, flight.camera);
        }
      }
      if (view && q > 1.11 && q < 3.09) {
        cygnus.use().update(frame, q - 2, view);
        cygnus.draw();
      }
      let aperture;
      if (q > 3.34 && q < 4.735) {
        const opacity = step(3.34, 3.84, q) - step(4.38, 4.735, q);
        const instrument = scope.use();
        instrument.update(frame, q - 4, opacity);
        aperture = instrument.aperture;
        scope.draw();
      }
      // The objective frames the shelves. Match the compass on the moving
      // cover with the station clock before passing under its dial.
      const station = q > 5.09 && q < 6.68 ? hall.use() : undefined;
      station?.update(frame, q - 6, step(5.375, 5.669, q) - step(6.173, 6.63, q));
      if (q > 4.34 && q < 5.645) {
        const opacity = step(4.34, 4.682, q) - step(5.378, 5.645, q);
        stacks.use().update(frame, q - 5, opacity, aperture, station?.clock);
        stacks.draw();
      }
      if (station && q > 5.375) hall.draw();
      if (q > 6.19 && q < 7.73) {
        const opacity = step(6.19, 6.684, q) - step(7.41, 7.73, q);
        archive.use().update(frame, q - 7, opacity);
        archive.draw();
      }
      if (q > 7.25 && q < 8.72) {
        const opacity = step(7.26, 7.517, q) - step(8.425, 8.674, q);
        pen.use().update(frame, q - 8, opacity);
        pen.draw();
      }
      if (q > 8.28 && q < 9.83) {
        const opacity = step(8.28, 8.63, q) - step(9.44, 9.83, q);
        volume.use().update(frame, q - 9, opacity);
        volume.draw();
      }
      if (q < 1.37 || (q > 9.11 && q < journeyLength)) {
        if (q > 9) primary.set(0, -0.1, 0);
        star.update(frame, q, primary);
        renderer.render(glint, camera);
      }
      renderer.getContext().flush();
      if (painted && q < journeyLength - 0.05) {
        const deadline = performance.now() + 3.5;
        for (const item of layers) if (!item.warm(deadline)) break;
      }
      painted = true;
    },
    dispose() {
      for (const item of [ink, snow, ...layers, star, rails]) item.dispose();
      renderer.dispose();
    },
  };
}
