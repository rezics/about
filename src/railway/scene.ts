import { type Object3D, PerspectiveCamera, Scene, Vector3, SRGBColorSpace, WebGLRenderer } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { createInk } from './ink';
import type { Lettering } from './lettering';
import { createStar } from './star';
import { createThreshold } from './threshold';
import { createLandscape } from './landscape';
import { createFlight } from './flight';
import { createRails } from './rails';
import { createAtlas } from './atlas';
import { artTime, bend, chartTime, journeyLength } from './layout';
import { chartView } from './route';
import { createCygnus } from './cygnus';
import { createObservatory } from './observatory';
import { createStacks } from './stacks';
import { createHall } from './hall';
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
  const pen = prepare(createQuill(compact, ink));
  const volume = prepare(createVolume(compact, ink));
  const layers = [map, cygnus, scope, stacks, hall, pen, volume];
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
      const survey = chartTime(q);
      const view = survey < 5.04 ? chartView(survey, width, height) : undefined;
      if (q < bend.clear) {
        flight.update(frame, ink, q);
        rails.update(flight.field);
        gate.update(frame, flight.field.fov);
        primary.copy(flight.screen);
      }
      renderer.clear();
      renderer.render(world, camera);

      if (view) {
        if (q > bend.gone) {
          map.use().update(frame, view, survey);
          map.draw();
        }
        if (q < bend.clear) {
          if (gate.root.visible) renderer.render(threshold, flight.camera);
          renderer.render(viaduct, flight.camera);
        }
      }
      if (view && survey > 1.11 && survey < 3.09) {
        cygnus.use().update(frame, survey - 2, view);
        cygnus.draw();
      }
      let aperture;
      if (survey > 3.34 && survey < 4.735) {
        const opacity = step(3.34, 3.84, survey) - step(4.38, 4.735, survey);
        const instrument = scope.use();
        instrument.update(frame, survey - 4, opacity);
        aperture = instrument.aperture;
        scope.draw();
      }
      // The objective frames the shelves. Match the compass on the moving
      // cover with the station clock before passing under its dial.
      const station = q > 4.09 && q < 5.68 ? hall.use() : undefined;
      station?.update(frame, q - 5, step(4.375, 4.669, q) - step(5.213, 5.634, q));
      if (q > 3.34 && q < 4.645) {
        const opacity = step(3.34, 3.682, q) - step(4.378, 4.645, q);
        stacks.use().update(frame, q - 4, opacity, aperture, station?.clock);
        stacks.draw();
      }
      if (station && q > 4.375) hall.draw();
      if (q > 5.235 && q < 6.72) {
        const opacity = step(5.235, 5.56, q) - step(6.425, 6.674, q);
        pen.use().update(frame, q - 6, opacity);
        pen.draw();
      }
      if (q > 6.28 && q < 7.83) {
        const opacity = step(6.28, 6.63, q) - step(7.44, 7.83, q);
        volume.use().update(frame, q - 7, opacity);
        volume.draw();
      }
      if (q < bend.gone || (q > 7.11 && q < journeyLength)) {
        if (q > 7) primary.set(0, -0.1, 0);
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
