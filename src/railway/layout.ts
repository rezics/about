import { course } from '../torii/course';
import { portrait as tall, step } from '../torii/framing';
import { chapters } from './stops';

export const journeyLength = chapters.length;
export const stops = Array.from({ length: journeyLength + 1 }, (_, i) => i / journeyLength);
export const nightAt = (t: number) => step(1.28, 1.86, t) * (1 - step(5.34, 5.76, t));

// The view comes to rest on the bend. Only the light keeps travelling.
// The sky moves on again once the light has reached the crest.
export const bend = { hold: 1.25, page: 2.188, arrival: 1.305, gone: 1.345, clear: 1.765 } as const;
const skyTime = course(
  [1, 1.11, bend.hold, bend.gone, 1.72, 2],
  [[2, 2.113, bend.page, bend.page, 2.71, 3]],
);

// The chart is a part of the move from Cygnus to the lens. Leave enough
// time near the sight line to separate the wings before the view opens out.
const survey = course([2, 2.17, 2.53, 2.84, 3], [[2, 2.2, 3, 3.8, 4]]);
export const chartTime = (q: number) => (q <= 2 ? q : q >= 3 ? q + 1 : survey(q)[0]!);

export function artTime(q: number) {
  if (q < 1) return q * (1.55 + q * (1.9 - 1.45 * q));
  if (q < 2) return skyTime(q)[0]!;
  if (q < 3) {
    const t = chartTime(q);
    return t < 3 ? 3 + (t - 2) * 0.21 : 3.21 + (t - 3) * 0.39;
  }
  if (q < 5) return 3.6 + 0.6 * (q - 3) + 0.09 * step(4, 5, q);
  if (q < 5.38) return 4.89 + 0.345 * (q - 5) / 0.38;
  return 5.235 + 0.62 * (q - 5.38) + 0.38 * step(5.38, 5.8, q);
}

export function currentStop(progress: number) {
  return Math.min(journeyLength, Math.round(progress * journeyLength));
}

// The changes of light, the passing chart and the final spread carry
// no heading. At any other position one chapter owns the links.
export function visibility(q: number) {
  return stops.slice(0, -1).map((_, i) => {
    const begin = i === 1 ? 0.776 : i === 3 ? 2.624 : i === 6 ? 5.68 : i - 0.5;
    const end = i === 0 ? 0.214 : i === 2 ? 2.407 : i === 5 ? 5.36 : i === journeyLength - 1 ? i + 0.345 : i + 0.5;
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
