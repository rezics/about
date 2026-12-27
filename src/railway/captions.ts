import { step } from '../torii/framing';
import { chartView } from './route';
import { chartTime } from './layout';

// Text stays sharp at any render resolution and follows the railway's survey.
export function captions(root: HTMLElement) {
  const names = [...root.querySelectorAll<HTMLElement>('[data-place]')];
  let marked = false;
  function reset() {
    if (marked) for (const name of names) name.removeAttribute('style');
    marked = false;
  }
  return {
    reset,
    update(progress: number, width: number, height: number) {
      const q = chartTime(progress);
      if (q < 2.37 || q > 3.64) return reset();
      marked = true;
      const view = chartView(q, width, height);
      names.forEach((name, i) => {
        const { x, y } = view.pins[i]!;
        const margin = Math.min(width * 0.14, height * 0.095);
        const show = step(2.61 + i * 0.088, 2.78 + i * 0.089, q) - step(3.23 + i * 0.045, 3.44 + i * 0.045, q);
        const inside = step(0.7, 1.1, Math.min(x, width - x) / margin);
        const space = step(0.37, 0.47, y / height) * step(0.876, 0.818, y / height);
        name.style.opacity = String(show * inside * space);
        name.style.left = x + 'px';
        name.style.top = y + 'px';
      });
    },
  };
}
