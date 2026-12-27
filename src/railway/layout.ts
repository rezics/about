import { portrait as tall, step } from '../torii/framing';
import { chapters } from './stops';

export const journeyLength = chapters.length;
export const stops = Array.from({ length: journeyLength + 1 }, (_, i) => i / journeyLength);
export const nightAt = (t: number) => step(1.28, 1.86, t) * (1 - step(5.34, 5.76, t));

// The camera leaves the line before the two surveys. They share the same
// sky while the field of stars turns over and comes into focus as a map.
export function artTime(q: number) {
  if (q < 1) return q * (1.55 + q * (1.9 - 1.45 * q));
  if (q < 2) return 2 + (q - 1) * (1 + 0.4 * (q - 1) * (2 - q));
  if (q < 3) return 3 + (q - 2) * 0.21;
  if (q < 4) return 3.21 + (q - 3) * 0.39;
  if (q < 6) return 3.6 + 0.6 * (q - 4) + 0.09 * step(5, 6, q);
  if (q < 7.38) return 4.89 + 0.25 * (q - 6);
  return 5.235 + 0.62 * (q - 7.38) + 0.38 * step(7.38, 7.8, q);
}

export function currentStop(progress: number) {
  return Math.min(journeyLength, Math.round(progress * journeyLength));
}

// Leave just the two changes of light and the final spread free of a title.
// At any other position exactly one chapter owns the links.
export function visibility(q: number) {
  return stops.slice(0, -1).map((_, i) => {
    const begin = i === 1 ? 0.776 : i === 8 ? 7.68 : i - 0.5;
    const end = i === 0 ? 0.214 : i === 7 ? 7.36 : i === journeyLength - 1 ? i + 0.345 : i + 0.5;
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
