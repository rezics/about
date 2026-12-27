import { step } from './framing';
import { covers, printOrigin } from '../railway/spread';

// The first links grow out of the stars. Measurements are taken from
// layout, before transforms, so resizing never uses an in-flight pose.
export function unfold(mural: HTMLElement) {
  const spread = [...mural.querySelectorAll<HTMLElement>('[data-band="0"] .print, .band:not([data-band="0"])')];
  let width = 0,
    height = 0;
  let centers: { x: number; y: number }[] = [];
  let last = -1;

  function measure(w: number, h: number) {
    width = w;
    height = h;
    centers = spread.map((el) => ({
      x: el.offsetLeft + el.offsetWidth / 2,
      y: el.offsetTop + el.offsetHeight / 2,
    }));
    last = -1;
  }

  function position(p: number, top: number) {
    const t = p < 0.785 ? 0 : p;
    if (t === last) return;
    last = t;
    mural.toggleAttribute('data-folded', t === 0);
    mural.inert = t < 0.955;
    for (const [i, el] of spread.entries()) {
      if (t === 0 || t === 1) {
        el.style.removeProperty('transform');
        el.style.removeProperty('opacity');
        continue;
      }
      if (i >= covers) {
        const settle = step(0.864, 1, p);
        el.style.transform = `perspective(${height * 1.4}px) translateY(${(1 - settle) * height * 0.31}px) rotateX(${(settle - 1) * 43}deg)`;
        el.style.opacity = String(settle);
        continue;
      }
      const origin = printOrigin(width, i);
      const u = step(0.789 + origin.delay, 0.985, p);
      const travel = step(0.819 + origin.delay, 0.985, p);
      const arc = Math.sin(travel * Math.PI);
      const center = centers[i]!;
      const x = (origin.x * width - center.x) * (1 - travel);
      const y = (origin.y * height - top - center.y) * (1 - travel);
      const pitch = (1 - u) * -35;
      const yaw = (1 - u) * 72 * (origin.x - 0.5);
      const roll = (1 - u) * origin.roll;
      const lift = 0.038 + 0.082 * (1 - origin.y);
      el.style.transform = `translate3d(${x}px,${y - arc * lift * height}px,0) perspective(${width * 1.32}px) rotateY(${yaw}deg) rotateX(${pitch}deg) rotateZ(${roll}deg) scale(${0.015 + 0.985 * u})`;
      el.style.opacity = String(step(0.789, 0.83, p - origin.delay));
    }
  }
  return { measure, position };
}
