import { PerspectiveCamera, Scene, SRGBColorSpace, Texture, WebGLRenderer } from 'three';
import { createBlocks } from './blocks';
import { positionCamera } from './camera';
import { createGlass } from './glass';
import { createPaintedGate } from './lacquer';
import { createLake } from './lake';
import { lightSculpture } from './light';
import { createGate } from './model';
import { createParticles } from './particles';
import { createPlates } from './plates';
import { GLASS_SURFACE, type Finish, type Frame, type Light, type Painting, type Sculpture } from './types';

const factories = {
  blocks: createBlocks, particles: createParticles, glass: createGlass,
};

/** Only the chosen sculpture owns GPU resources. All views share the lake and camera. */
export function createScene(canvas: HTMLCanvasElement | OffscreenCanvas, compact = false) {
  const renderer = new WebGLRenderer({ canvas, alpha: false, antialias: !compact, powerPreference: 'high-performance' });
  renderer.transmissionResolutionScale = .72;
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, .08, 145);
  camera.layers.enable(GLASS_SURFACE);
  const model = createGate(compact);
  const light = lightSculpture(scene);
  const lake = createLake(renderer, scene, camera);
  const art = { paper: new Texture<ImageBitmap>(), koi: new Texture<ImageBitmap>() };
  const plates = createPlates(scene, art.paper);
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
          ? factories[finish](scene, model) : createPaintedGate(scene, model, finish, art.koi);
        // The fan, plate and index are initially out of view. Prepare their
        // shaders now so revealing them never depends on a scroll-time compile.
        renderer.compile(scene, camera);
      }
      positionCamera(camera, frame);
      sculpture!.update(frame);
      plates.update(frame);
      lake.update(frame);
      renderer.render(scene, camera);
      // Submit the mirror and the scene together even when the ticker is about to stop.
      renderer.getContext().flush();
    },
    dispose() {
      sculpture?.dispose();
      model.forEach(part => part.geometry.dispose());
      plates.dispose();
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
