import { loadInkFont } from '../railway/ink-font';
import type { Lettering } from '../railway/lettering';
import type { Frame, SceneMessage } from './types';

/** Check support before moving the visible canvas. Software rasterizers benefit
 * from a smaller mesh and single-sample buffer. The actual GPU name stays local. */
export function detectGraphics() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' });
    if (!gl) return;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const compact =
      !!info && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { compact };
  } catch {
    return;
  }
}

async function openWorker(signal: AbortSignal) {
  if (typeof Worker === 'undefined' || !HTMLCanvasElement.prototype.transferControlToOffscreen) return;
  try {
    const worker = new Worker(new URL('../railway/worker.ts', import.meta.url), { type: 'module' });
    const ready = await new Promise<boolean>((resolve) => {
      const finish = (available: boolean) => {
        clearTimeout(timeout);
        signal.removeEventListener('abort', cancel);
        resolve(available);
      };
      const cancel = () => finish(false);
      const timeout = setTimeout(cancel, 8000);
      signal.addEventListener('abort', cancel);
      worker.onmessage = ({ data }) => finish(data === 'ready');
      worker.onerror = cancel;
    });
    if (ready) return worker;
    worker.terminate();
  } catch {
    // Module workers can be disabled even when Worker exists.
  }
}

/** At most one render is in flight. When the GPU falls behind, keep the latest
 * position, so a fast scroll never leaves the camera replaying stale frames. */
export async function openStage(
  canvas: HTMLCanvasElement,
  compact: boolean,
  drawn: (ms: number) => void,
  lost: () => void,
  signal: AbortSignal,
) {
  const text: Lettering = JSON.parse(canvas.dataset.lettering!);
  const worker = await openWorker(signal);
  let local: ReturnType<typeof import('../railway/scene').createScene> | undefined;
  let closed = false,
    busy = false,
    submitted = 0;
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
  if (worker) {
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
    send({ canvas: surface, compact, text }, [surface]);
  } else if (!signal.aborted) {
    const [{ createScene }] = await Promise.all([import('../railway/scene'), loadInkFont(text, signal)]);
    if (!signal.aborted) local = createScene(canvas, compact, text);
  }

  return {
    render(frame: Frame) {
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
