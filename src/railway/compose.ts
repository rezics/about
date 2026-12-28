import { step } from '../torii/framing';
import { writing } from './layout';

// Each mark is anchored to the same scroll position as the camera.
export function compose(root: HTMLElement) {
  const gate = root.querySelector<HTMLElement>('#threshold')!;
  const chart = root.querySelector<HTMLElement>('#compare')!;
  const pen = root.querySelector<HTMLElement>('#studio')!;
  const end = root.querySelector<HTMLElement>('.final-name')!;
  return (q: number | null) => {
    if (q === null) {
      for (const layer of [gate, chart, pen, end]) layer.removeAttribute('style');
      return;
    }
    if (q < 0.5) gate.style.setProperty('--part', String(step(0, 0.49, q)));
    if (q > 1.7 && q < 2.55) {
      chart.style.setProperty('--trace', String(step(1.71, 1.91, q) - step(2.33, 2.52, q)));
    }
    if (q > 5.5 && q < 6.7) pen.style.setProperty('--draw', String(writing(q)));
    end.style.opacity = String(step(7.38, 7.52, q) - step(7.63, 7.81, q));
    end.style.transform = 'scale(' + (0.86 + 0.27 * step(7.38, 7.84, q)) + ')';
  };
}
