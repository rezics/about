import { Group, PerspectiveCamera, Scene, SRGBColorSpace, WebGLRenderer } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { createInk } from './ink';
import { createThreshold } from './threshold';
import { createLandscape } from './landscape';
import { createExpress } from './express';
import { createAtlas } from './atlas';
import { createCrossings } from './crossings';
import { nightAt, printArea, stationAt } from './layout';

const distance = 0.5 / Math.tan((19 * Math.PI) / 180);
function layer(group: Group) {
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
  const train = createExpress(ink, compact);
  const world = layer(snow.root);
  const viaduct = layer(train.root);
  const threshold = layer(gate.root);
  const constellations = new Scene();
  let atlas: ReturnType<typeof createAtlas> | undefined;
  let crossing: ReturnType<typeof createCrossings> | undefined;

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
      gate.update(frame);
      train.update(frame);
      renderer.clear();
      renderer.render(world, camera);
      if (train.root.visible) renderer.render(viaduct, train.camera);
      if (gate.root.visible) renderer.render(threshold, camera);
      if (t > 2.22 && t < 6.99) {
        const { x, y, span } = printArea(width, height);
        const pivot = (step(4.32, 4.64, t) - step(5.28, 5.75, t)) * (width / height >= 1.3 ? 1 : 0);
        cameraB.setViewOffset(width, height, width / 2 - (x + (width - 2 * x) * pivot), height / 2 - y, width, height);
        const scale = (span * 2.5) / (distance * height);
        const state = { time, width, height, dpr, pointerX: pointer.x, pointerY: pointer.y };
        if (t < 3.68) {
          if (!atlas) {
            atlas = createAtlas(compact);
            constellations.add(atlas.root);
          }
          const phase = step(2.3, 2.73, t) - 1 + step(3.3, 3.72, t);
          atlas.root.visible = true;
          atlas.root.rotation.z = -1.46 * (1 - step(2.48, 2.74, t));
          atlas.root.scale.setScalar(scale);
          atlas.update({ ...state, phase, opacity: step(2.33, 2.61, t) - step(3.38, 3.68, t), selected: stationAt(t) });
        } else if (atlas) atlas.root.visible = false;
        if (t > 3.15) {
          if (!crossing) {
            crossing = createCrossings(compact, ink);
            constellations.add(crossing.root);
          }
          const phase = step(3.32, 3.83, t) - 1 + step(4.16, 4.79, t) + step(5.17, 5.81, t) + step(6.19, 6.79, t);
          crossing.root.scale.setScalar(scale);
          crossing.root.visible = true;
          crossing.update({ ...state, phase, night: nightAt(t), opacity: step(3.32, 3.65, t) - step(6.63, 6.99, t) });
        } else if (crossing) crossing.root.visible = false;
        renderer.render(constellations, cameraB);
      }
      renderer.getContext().flush();
    },
    dispose() {
      for (const item of [ink, train, snow, atlas, crossing]) item?.dispose();
      renderer.dispose();
    },
  };
}
