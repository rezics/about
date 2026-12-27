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
import { createSwan } from './swan';
import { createObservatory } from './observatory';
import { createStacks } from './stacks';
import { createHall } from './hall';
import { createQuill } from './quill';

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
  const target = new Vector3();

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
  const bird = prepare(createSwan(compact));
  const scope = prepare(createObservatory(compact));
  const stacks = prepare(createStacks(compact));
  const hall = prepare(createHall(compact));
  const pen = prepare(createQuill(compact, ink));
  const layers = [map, bird, scope, stacks, hall, pen];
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
      const view = q < 4.04 ? chartView(q, width, height) : undefined;
      if (view && q < 2.82) {
        flight.update(frame, ink, q, view);
        rails.update(flight.field);
        gate.update(frame, flight.field.fov);
        primary.copy(flight.screen);
      }
      renderer.clear();
      renderer.render(world, camera);

      if (view) {
        if (q > 1.405) {
          map.use().update(frame, view, q);
          map.draw();
        }
        if (t < 3.38) {
          if (gate.root.visible) renderer.render(threshold, flight.camera);
          renderer.render(viaduct, flight.camera);
        }
      }
      // Join the projections of the same spark across the scales of the
      // railway, the survey, the telescope, the library and the concourse.
      const guide = (at: { x: number; y: number }, amount: number) => {
        target.set(2 * at.x - 1, 1 - 2 * at.y, 0);
        primary.lerp(target, amount);
      };
      if (q > 1.24 && q < 2.67) {
        const opacity = step(1.24, 1.84, q) - step(2.19, 2.67, q);
        const tip = bird.use().update(frame, q - 2, opacity);
        guide(tip, step(1.64, 1.927, q) - step(2.08, 2.45, q));
        bird.draw();
      }
      let aperture;
      if (q > 2.34 && q < 3.735) {
        const opacity = step(2.34, 2.84, q) - step(3.38, 3.735, q);
        const instrument = scope.use();
        const lens = instrument.update(frame, q - 3, opacity);
        aperture = instrument.aperture;
        guide(lens, step(2.405, 2.81, q));
        scope.draw();
      }
      // Let the shelves appear inside the objective. Then align the compass
      // on the moving cover with the station dial before changing lenses.
      const station = q > 4.09 && q < 5.68 ? hall.use() : undefined;
      const track = station?.update(frame, q - 5, step(4.375, 4.669, q) - step(5.173, 5.63, q), false);
      if (q > 3.34 && q < 4.645) {
        const opacity = step(3.34, 3.682, q) - step(4.378, 4.645, q);
        const shelf = stacks.use().update(frame, q - 4, opacity, aperture, station?.clock);
        guide(shelf, step(3.51, 3.707, q));
        stacks.draw();
      }
      if (station && track && q > 4.375) {
        guide(station.clock, step(4.39, 4.59, q));
        guide(track, step(4.535, 4.926, q));
        hall.draw();
      }
      const dawn = q > 6.265 && q < 8 ? hall.use() : undefined;
      const run = dawn?.update(frame, Math.min(q - 7, 0.79), step(6.265, 6.79, q) - step(7.24, 7.77, q), true);
      if (q > 5.25 && q < 6.72) {
        const opacity = step(5.26, 5.517, q) - step(6.425, 6.674, q);
        const nib = pen.use().update(frame, q - 6, opacity, dawn?.camera);
        guide(nib, step(5.274, 5.663, q));
        pen.draw();
      }
      if (run) {
        guide(run, step(6.298, 6.68, q));
        hall.draw();
      }
      if (q < 8) {
        star.update(frame, q, primary);
        renderer.render(glint, camera);
      }
      renderer.getContext().flush();
      if (painted && q < 7.95) {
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
