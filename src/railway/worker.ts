import type { SceneMessage } from '../torii/types';
import { loadInkFont } from './lettering';

// Some browsers can transfer a canvas but only create WebGL contexts on
// the main thread. Probe a disposable surface before taking the real one.
function canRender() {
  try {
    const gl = new OffscreenCanvas(1, 1).getContext('webgl2', { powerPreference: 'high-performance' });
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

let scene: Promise<ReturnType<typeof import('./scene').createScene>>;
let warming: OffscreenCanvas | undefined;
self.onmessage = async ({ data }: MessageEvent<SceneMessage>) => {
  if ('canvas' in data) {
    data.canvas.addEventListener('webglcontextlost', () => postMessage('lost'));
    warming = data.canvas;
    scene = Promise.all([import('./scene'), loadInkFont(data.text)]).then(([{ createScene }]) =>
      createScene(data.canvas, data.compact, data.text),
    );
    return;
  }
  try {
    (await scene).render(data.frame);
    // Reveal the surface only once the GPU has finished the first frame.
    if (warming) {
      const gl = warming.getContext('webgl2')!;
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      warming = undefined;
    }
    postMessage('drawn');
  } catch {
    postMessage('lost');
  }
};
postMessage(canRender() ? 'ready' : 'unsupported');
