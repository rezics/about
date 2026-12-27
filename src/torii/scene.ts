import { PerspectiveCamera, Scene, SRGBColorSpace, Texture, WebGLRenderer } from 'three';
import { createAtlas } from './atlas';
import { createBoat } from './boat';
import { createBlocks } from './blocks';
import { positionCamera } from './camera';
import { createGlass } from './glass';
import { createPaintedGate } from './lacquer';
import { createLake } from './lake';
import { lightSculpture } from './light';
import { createGate } from './model';
import { createParticles } from './particles';
import { createVoyage } from './voyage';
import { GLASS_SURFACE, type Finish, type Frame, type Light, type Painting, type Sculpture } from './types';

const factories = {
  blocks: createBlocks, particles: createParticles, glass: createGlass,
};

/** Only the chosen sculpture owns GPU resources. All views share the lake and camera. */
export function createScene(canvas: HTMLCanvasElement | OffscreenCanvas, compact = false) {
  const renderer = new WebGLRenderer({ canvas, alpha: false, antialias: !compact, powerPreference: 'high-performance' });
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, .08, 145);
  camera.layers.enable(GLASS_SURFACE);
  const model = createGate(compact);
  const light = lightSculpture(scene);
  const lake = createLake(renderer, scene, camera, compact);
  const art = { paper: new Texture<ImageBitmap>() };
  const atlas = createAtlas(scene, art.paper);
  const skiff = createBoat(scene, camera);
  const voyage = createVoyage(scene, compact);
  let sculpture: Sculpture | undefined;
  let finish: Finish | undefined, mode: Light | undefined;
  let w = 0, h = 0, ratio = 0;
  return {
    paint(name: Painting, image: ImageBitmap) {
      const texture = art[name];
      if (texture.image) {
        texture.dispose();
        texture.image.close();
      }
      texture.colorSpace = SRGBColorSpace;
      texture.flipY = false;
      texture.image = image;
      texture.needsUpdate = true;
    },
    render(frame: Frame) {
      if (w !== frame.width || h !== frame.height || ratio !== frame.dpr) {
        w = frame.width;
        h = frame.height;
        ratio = frame.dpr;
        renderer.transmissionResolutionScale = compact ? (frame.quality < .99 ? .35 : .5) : .72;
        renderer.setDrawingBufferSize(w, h, ratio);
      }
      if (mode !== frame.light) {
        mode = frame.light;
        light.illuminate(mode);
      }
      if (finish !== frame.material) {
        sculpture?.dispose();
        finish = frame.material;
        sculpture = finish === 'blocks' || finish === 'particles' || finish === 'glass'
          ? factories[finish](scene, model) : createPaintedGate(scene, model, finish);
        // Prepare the inside of the gate before the camera moves.
        renderer.compile(scene, camera);
      }
      positionCamera(camera, frame);
      sculpture!.update(frame);
      voyage.update(frame);
      skiff.update(frame);
      atlas.update(frame);
      lake.update(frame);
      renderer.render(scene, camera);
      // Submit the mirror and the scene together even when the ticker is about to stop.
      renderer.getContext().flush();
    },
    dispose() {
      sculpture?.dispose();
      model.forEach(part => part.geometry.dispose());
      voyage.dispose();
      skiff.dispose();
      atlas.dispose();
      lake.dispose();
      light.dispose();
      for (const texture of Object.values(art)) {
        texture.image?.close();
        texture.dispose();
      }
      renderer.dispose();
    },
  };
}
