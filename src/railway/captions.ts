import { step } from '../torii/framing';
import { chartView, minutesAt, pairAt } from './route';

// Keep type on the page and align it to the same survey as the WebGL scene.
export function captions(root: HTMLElement) {
  const names = [...root.querySelectorAll<HTMLElement>('[data-place]')];
  const minute = [...root.querySelectorAll<HTMLElement>('[data-minute]')];
  const remaining = root.querySelector<HTMLElement>('[data-remaining]')!;
  const full = remaining.textContent;
  const swan = root.querySelector<HTMLElement>('.wing-map')!;
  const scope = root.querySelector<HTMLElement>('.scope')!;
  const colors = [...scope.querySelectorAll<HTMLElement>('[data-color]')];
  const place = (el: HTMLElement, x: number, y: number, width?: number) => {
    el.style.left = x.toFixed(2) + 'px';
    el.style.top = y.toFixed(2) + 'px';
    if (width !== undefined) el.style.width = width.toFixed(2) + 'px';
  };
  function reset() {
    for (const node of [swan, scope, ...colors, ...names]) node.removeAttribute('style');
    remaining.textContent = full;
    minute.forEach((el, i) => (el.textContent = String(Math.round(minutesAt(i + 4))).padStart(2, '0')));
  }
  return {
    reset,
    update(q: number, width: number, height: number) {
      if (q < 2.4 || q > 6.61) {
        for (const node of names) node.style.opacity = '0';
        return;
      }
      const view = chartView(q, width, height);
      const { cross, portrait } = view;
      if (q < 3.65) {
        place(swan, cross.x, cross.y, cross.span);
        swan.style.opacity = String(step(2.674, 2.9, q) - step(3.29, 3.46, q));
      }
      if (q > 3.4 && q < 5.7) {
        const elapsed = Math.round(minutesAt(q));
        const time = String(elapsed).padStart(2, '0');
        const left = elapsed > 0 ? String(20 - elapsed) : full;
        if (remaining.textContent !== left) remaining.textContent = left;
        for (const label of minute) if (label.textContent !== time) label.textContent = time;
      }
      if (q > 5.43) {
        const pair = pairAt(q, view);
        place(scope, pair.x, pair.y, pair.span * 3.1);
        scope.style.opacity = String(pair.strength);
        for (const [i, pt] of [pair.warm, pair.cool].entries()) {
          const name = colors[i]!;
          place(name, pt.x - pair.x + 1.55 * pair.span, pt.y - pair.y + 1.55 * pair.span);
          name.style.opacity = String(step(5.85, 5.97, q) - step(6.045, 6.112, q));
        }
      }
      names.forEach((el, i) => {
        const { x, y } = view.pins[i]!;
        const u = x / width,
          v = y / height;
        const safeWidth = Math.min(width * 0.32, portrait ? 82 : height * 0.143);
        const edges = step(0.68, 1.05, (Math.min(u, 1 - u) * width) / safeWidth) * step(0.874, 0.815, v);
        const space = portrait ? step(0.528, 0.655, v) : step(0.56, 0.689, v);
        const active = step(2.716, 2.96, q) - step(5.72, 5.945, q);
        const show =
          i === 0 ? 1 - step(3.32, 3.68, q) : i === 1 ? step(2.97, 3.28, q) : step(4.23, 4.55, q) - step(5.38, 5.58, q);
        const opacity = i === 3 ? step(5.91, 6.02, q) - step(6.04, 6.15, q) : active * edges * space * show;
        if (i === 1) el.style.setProperty('--departure', String(step(5.54, 5.62, q)));
        if (opacity > 0) place(el, x, y);
        el.style.opacity = String(opacity);
      });
    },
  };
}
