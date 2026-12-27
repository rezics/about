import { paintings } from './paintings';
import type { Frame, SceneMessage } from './types';

/** Check support before moving the visible canvas. Software rasterizers benefit
 * from a smaller mesh and single-sample buffer. The actual GPU name stays local. */
export function detectGraphics() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' });
    if (!gl) return;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const compact = !!info && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { compact };
  } catch {
    return;
  }
}

/** At most one render is in flight. When the GPU falls behind, keep the latest
 * position, so a fast scroll never leaves the camera replaying stale frames. */
export async function openStage(canvas: HTMLCanvasElement, atlas: HTMLElement, compact: boolean,
  drawn: (ms: number) => void, lost: () => void, invalidate: () => void) {
  let worker: Worker | undefined;
  let local: ReturnType<typeof import('./scene').createScene> | undefined;
  let closed = false, busy = false, submitted = 0;
  let pending: Frame | undefined;

  function send(message: SceneMessage, transfer: Transferable[] = []) {
    worker!.postMessage(message, transfer);
  }
  function submit(frame: Frame) {
    submitted = performance.now();
    if (worker) {
      busy = true;
      send({ frame });
    } else {
      local!.render(frame);
      drawn(performance.now() - submitted);
    }
  }
  if (typeof Worker !== 'undefined' && canvas.transferControlToOffscreen) {
    worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => {
      if (closed) return;
      if (data === 'lost') return lost();
      busy = false;
      drawn(performance.now() - submitted);
      if (pending) {
        submit(pending);
        pending = undefined;
      }
    };
    worker.onerror = lost;
    const surface = canvas.transferControlToOffscreen();
    send({ canvas: surface, compact }, [surface]);
  } else {
    const { createScene } = await import('./scene');
    local = createScene(canvas, compact);
  }

  const paint = paintings(atlas, (painting, image) => {
    if (closed) return image.close();
    atlas.setAttribute('data-ink', '');
    if (worker) send({ painting, image }, [image]);
    else local!.paint(painting, image);
    invalidate();
  });
  return {
    render(frame: Frame) {
      paint?.(frame);
      if (busy) pending = frame;
      else submit(frame);
    },
    dispose() {
      closed = true;
      worker?.terminate();
      local?.dispose();
    },
  };
}
