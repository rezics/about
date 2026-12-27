import { portrait as tall, step } from '../torii/framing';
import { chapters } from './stops';

export const journeyLength = chapters.length;
export const stops = Array.from({ length: journeyLength + 1 }, (_, i) => i / journeyLength);
export const nightAt = (t: number) => step(1.28, 1.86, t) * (1 - step(5.34, 5.76, t));

// A stop is one screen of travel. The light crosses both the gate and the
// hills before dark. The survey slows as we rise above the railway.
export function artTime(q: number) {
  if (q < 1) return q * (1.55 + q * (1.9 - 1.45 * q));
  if (q < 2) return 2 + (q - 1) * (1 + 0.4 * (q - 1) * (2 - q));
  if (q < 5.38) return 3 + 0.6 * (q - 2) + 0.21 * step(4, 5.38, q);
  return 5.238 + 0.62 * (q - 5.38) + 0.38 * step(5.38, 5.8, q);
}

export function currentStop(progress: number) {
  return Math.min(journeyLength, Math.round(progress * journeyLength));
}

// Leave just the two changes of light and the final spread free of a title.
// At any other position exactly one chapter owns the links.
export function visibility(q: number) {
  return stops.slice(0, -1).map((_, i) => {
    const begin = i === 1 ? 0.776 : i === 6 ? 5.68 : i - 0.5;
    const end = i === 0 ? 0.214 : i === 5 ? 5.36 : i === 7 ? 7.345 : i + 0.5;
    return { ink: step(-0.085, 0.085, Math.min(q - begin, end - q)), readable: q >= begin && q < end };
  });
}

export function printArea(width: number, height: number) {
  const portrait = tall(width / height);
  return {
    x: width * (portrait ? 0.5 : 0.705),
    y: height * (portrait ? 0.653 : 0.479),
    span: portrait ? Math.min(width * 0.94, height * 0.57) : Math.min(width * 0.53, height * 0.94),
  };
}
