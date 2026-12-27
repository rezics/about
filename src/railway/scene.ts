import { type Object3D, PerspectiveCamera, Scene, Vector3, SRGBColorSpace, WebGLRenderer } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { createInk } from './ink';
import { createStar } from './star';
import { createThread } from './thread';
import { createThreshold } from './threshold';
import { createLandscape } from './landscape';
import { createFlight } from './flight';
import { createRails } from './rails';
import { createAtlas } from './atlas';
import { createCrossings } from './crossings';
import { artTime, journeyLength, nightAt, printArea } from './layout';
import { chartView, footpath, minutesAt, pairAt, walkAt } from './route';
import { createCygnus } from './cygnus';
import { createStation } from './station';
import { createFossil } from './fossil';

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
  const star = createStar(compact);
  const thread = createThread(compact);
  const glint = layer(star.root);
  const world = layer(snow.root);
  const viaduct = layer(rails.root);
  const chart = new Scene();
  const figures = new Scene();
  const primary = new Vector3(),
    companion = new Vector3(),
    previous = new Vector3();
  let speedX = 0,
    speedY = 0,
    then = -1;
  let lastQ = -1;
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
  const bird = prepare(createCygnus(compact), figures, cameraB);
  const station = prepare(createStation(compact), figures, cameraB);
  const fossil = prepare(createFossil(compact), figures, cameraB);
  const prints = prepare(createCrossings(compact, ink), constellations, cameraB);
  let painted = false;

  let sx = 0,
    sy = 0;
  return {
    render(input: Frame) {
      const q = input.progress * journeyLength;
      const t = artTime(q);
      const frame = { ...input, progress: t / 7 };
      const { width, height, dpr, pointer, time } = frame;
      const view = chartView(q, width, height);
      const place = (v: Vector3, pt: { x: number; y: number }) =>
        v.set((2 * pt.x) / width - 1, 1 - (2 * pt.y) / height, 0);
      let split = 0,
        blue = 0;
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
      if (t < 3.68) {
        flight.update(frame, ink, q, view);
        rails.update(flight.field);
        gate.update(frame, flight.field.fov);
        primary.copy(flight.screen);
        const walking = walkAt(q);
        if (walking > 0) {
          place(primary, view.project(footpath(walking, -1)));
          place(companion, view.project(footpath(walking, 1)));
          split = step(4.05, 4.26, q) - step(5.315, 5.56, q);
        } else if (q > 5.72) {
          const pair = pairAt(q, view);
          blue = split = pair.strength;
          primary.lerp(place(companion, pair.warm), blue);
          place(companion, pair.cool);
        }
      }
      renderer.clear();
      renderer.render(world, camera);
      if (q > 2.46 && q < 6.69) {
        const atlas = map.use();
        atlas.update(frame, view, q);
        renderer.render(chart, camera);
      }
      if (t < 3.59) {
        if (gate.root.visible) renderer.render(threshold, flight.camera);
        renderer.render(viaduct, flight.camera);
      }
      figures.clear();
      if (q > 2.485 && q < 3.72) {
        const constellation = bird.use();
        const { x, y, span } = view.cross;
        constellation.root.position.set(x, y, 0);
        constellation.root.scale.setScalar(span);
        constellation.update(frame, step(2.49, 2.898, q) - step(3.28, 3.72, q), step(2.45, 3.67, q));
        figures.add(constellation.root);
      }
      if ((q > 3.29 && q < 4.75) || (q > 5.345 && q < 5.78)) {
        const building = station.use();
        const { x, y, span } = view.station;
        building.root.position.set(x, y, 0);
        building.root.scale.setScalar(span);
        const exit = step(5.345, 5.55, q) - step(5.56, 5.78, q);
        building.update(frame, step(3.29, 3.856, q) - step(4.209, 4.75, q) + exit * 0.79, minutesAt(q));
        figures.add(building.root);
      }
      if (q > 4.28 && q < 5.464) {
        const bones = fossil.use();
        const { x, y, span } = view.fossil;
        bones.root.position.set(x, y, 0);
        bones.root.scale.setScalar(span);
        bones.update(frame, step(4.28, 4.827, q) - step(5.154, 5.464, q), step(4.265, 5.68, q));
        figures.add(bones.root);
      }
      if (figures.children.length) renderer.render(figures, cameraB);
      if (t > 3.15 && t < 6.99) {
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
        const crossing = prints.use();
        const phase = step(3.195, 3.739, t) - 1 + step(4.16, 4.79, t) + step(5.17, 5.81, t) + step(6.19, 6.79, t);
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
          opacity: step(3.25, 3.575, t) - step(6.56, 6.97, t),
        });
        thread.root.visible = t >= 3.27 && t < 6.68;
        if (thread.root.visible) {
          thread.root.scale.copy(crossing.root.scale);
          const tip = thread.update(frame);
          cameraB.updateMatrixWorld();
          primary.lerp(thread.root.localToWorld(tip).project(cameraB), step(3.27, 3.49, t));
        }
        renderer.render(constellations, cameraB);
      }
      if (t < 6.65) {
        // A real change in scroll velocity leaves a short wake. Seeking by
        // link or pausing resets it, without inventing a path between frames.
        const dt = time - then;
        if (then < 0 || dt <= 0 || dt > 0.25 || Math.abs(q - lastQ) > 0.32) {
          speedX = speedY = 0;
        } else {
          const follow = 1 - Math.exp(-dt * 13);
          speedX += ((primary.x - previous.x) / dt - speedX) * follow;
          speedY += ((primary.y - previous.y) / dt - speedY) * follow;
        }
        then = time;
        lastQ = q;
        previous.copy(primary);
        star.update(frame, primary, companion, split, blue, speedX, speedY);
        renderer.render(glint, cameraB);
      }
      renderer.getContext().flush();
      if (painted && t < 6.99) {
        const deadline = performance.now() + 3.5;
        if (map.warm(deadline) && bird.warm(deadline) && station.warm(deadline) && fossil.warm(deadline))
          prints.warm(deadline);
      }
      painted = true;
    },
    dispose() {
      for (const item of [ink, snow, map, bird, station, fossil, prints, star, thread, rails]) item.dispose();
      renderer.dispose();
    },
  };
}
