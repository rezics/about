import { type Object3D, PerspectiveCamera, Scene, SRGBColorSpace, WebGLRenderer } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { createInk } from './ink';
import { createStar } from './star';
import { createThread } from './thread';
import { createThreshold } from './threshold';
import { createLandscape } from './landscape';
import { createFlight, center, unit } from './flight';
import { createRails } from './rails';
import { createAtlas } from './atlas';
import { createCrossings } from './crossings';
import { nightAt, printArea, stationAt } from './layout';

const distance = 0.5 / Math.tan((19 * Math.PI) / 180);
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
  camera.position.z = distance;
  const cameraB = new PerspectiveCamera(38, 1, 0.015, 55);
  cameraB.position.z = 5;
  const ink = createInk();
  const snow = createLandscape(ink, compact);
  const gate = createThreshold(ink, compact);
  const flight = createFlight();
  const rails = createRails(ink, compact);
  const star = createStar();
  const thread = createThread(compact);
  const glint = layer(star.root);
  const world = layer(snow.root);
  const viaduct = layer(rails.root);
  const chart = new Scene();
  const threshold = layer(gate.root);
  const constellations = new Scene();
  constellations.add(thread.root);
  // Sample the next landscapes in small batches after the first frame.
  // A direct chapter link can consume the same iterator in one pass.
  function prepare<T extends { root: Object3D; dispose(): void }>(
    samples: Generator<void, T>,
    layer: Scene,
    lens: PerspectiveCamera,
  ) {
    let ready: T | undefined;
    function advance(deadline: number) {
      if (ready) return ready;
      do {
        const batch = samples.next();
        if (batch.done) {
          ready = batch.value;
          layer.add(ready.root);
          if (deadline !== Infinity) void renderer.compileAsync(layer, lens);
          return ready;
        }
      } while (performance.now() < deadline);
    }
    return {
      warm: (deadline: number) => advance(deadline),
      use: () => advance(Infinity)!,
      dispose: () => ready?.dispose(),
    };
  }
  const map = prepare(createAtlas(compact), chart, flight.camera);
  const prints = prepare(createCrossings(compact, ink), constellations, cameraB);
  let painted = false;

  let sx = 0,
    sy = 0;
  return {
    render(frame: Frame) {
      const { width, height, dpr, pointer, time } = frame;
      const w = Math.round(width * dpr),
        h = Math.round(height * dpr);
      if (sx !== w || sy !== h) {
        sx = w;
        sy = h;
        renderer.setSize(w, h, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }
      const t = 7 * frame.progress;
      ink.update(frame);
      snow.update(frame);
      if (t < 3.68) {
        flight.update(frame, ink);
        rails.update(flight.field);
        gate.update(frame, flight.field.fov);
        star.update(frame, flight.screen);
      }
      renderer.clear();
      renderer.render(world, camera);
      if (t < 3.59) {
        if (gate.root.visible) renderer.render(threshold, flight.camera);
        renderer.render(viaduct, flight.camera);
      }
      if (t > 2.22 && t < 6.99) {
        const { x, y, span } = printArea(width, height);
        const pivot = (step(4.32, 4.64, t) - step(5.28, 5.75, t)) * (width / height >= 1.3 ? 1 : 0);
        const opening = step(6.32, 6.72, t);
        const cx = x + (width - 2 * x) * pivot;
        cameraB.setViewOffset(
          width,
          height,
          (width / 2 - cx) * (1 - opening),
          (height / 2 - y) * (1 - opening),
          width,
          height,
        );
        const scale = (span * 2.5) / (distance * height);
        const state = { time, width, height, dpr, pointerX: pointer.x, pointerY: pointer.y };
        if (t < 3.68) {
          const atlas = map.use();
          const phase = step(3.3, 3.72, t);
          atlas.root.rotation.x = -Math.PI / 2;
          atlas.root.position.z = -center;
          atlas.root.scale.setScalar(unit);
          atlas.update({
            ...state,
            phase,
            flatten: flight.field.flatten,
            opacity: step(2.426, 2.784, t) - step(3.38, 3.68, t),
            selected: stationAt(t),
          });
          renderer.render(chart, flight.camera);
        }
        if (t > 3.15) {
          const crossing = prints.use();
          const phase = step(3.32, 3.83, t) - 1 + step(4.16, 4.79, t) + step(5.17, 5.81, t) + step(6.19, 6.79, t);
          // Give the station choices room above the galaxy on short phones.
          const tight = width < height ? 1 - step(578, 755, height) : 0;
          const galaxy = step(4.41, 4.85, t) - step(5.24, 5.65, t);
          const book = 1 + opening * (Math.max(width * 1.12, height) / span - 1);
          crossing.root.scale.setScalar(scale * (book - 0.14 * tight * galaxy));
          crossing.update({
            ...state,
            phase,
            coast: frame.coast,
            night: nightAt(t),
            opacity: step(3.32, 3.65, t) - step(6.56, 6.97, t),
          });
          thread.root.visible = t >= 3.27 && t < 6.68;
          if (thread.root.visible) {
            thread.root.scale.copy(crossing.root.scale);
            const tip = thread.update(frame);
            cameraB.updateMatrixWorld();
            star.update(frame, thread.root.localToWorld(tip).project(cameraB));
          }
          renderer.render(constellations, cameraB);
        }
      }
      if (star.root.visible && t < 6.65) renderer.render(glint, cameraB);
      renderer.getContext().flush();
      if (painted && t < 6.99) {
        const deadline = performance.now() + 3.5;
        if (map.warm(deadline)) prints.warm(deadline);
      }
      painted = true;
    },
    dispose() {
      for (const item of [ink, snow, map, prints, star, thread, rails]) item.dispose();
      renderer.dispose();
    },
  };
}
