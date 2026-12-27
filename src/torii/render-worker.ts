import type { createScene } from './scene';
import type { SceneMessage } from './types';

export function renderInWorker(make: typeof createScene) {
  // Shader compilation and GPU stalls must leave the document free to scroll.
  let scene: ReturnType<typeof createScene>;
  let warming: OffscreenCanvas | undefined;
  self.onmessage = ({ data }: MessageEvent<SceneMessage>) => {
    if ('canvas' in data) {
      data.canvas.addEventListener('webglcontextlost', () => postMessage('lost'));
      warming = data.canvas;
      scene = make(data.canvas, data.compact);
    } else {
      scene.render(data.frame);
      // Wait for the first pixel here once. Revealing the canvas while the GPU
      // is still compiling would stall the page compositor on slower devices.
      if (warming) {
        const gl = warming.getContext('webgl2')!;
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
        warming = undefined;
      }
      postMessage('drawn');
    }
  };
}
