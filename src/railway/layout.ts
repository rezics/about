import { step } from '../torii/framing';

export const journeyLength = 10;
export const stops = Array.from({ length: journeyLength + 1 }, (_, i) => i / journeyLength);
export const tall = (a: number) => a < 1.08;
export const nightAt = (t: number) => step(1.28, 1.86, t) * (1 - step(5.34, 5.76, t));

// The chart advances through four places while the sky remains at midnight.
// Artwork outside the chart follows the shorter clock of the book's seven plates.
export function artTime(q: number) {
  const a = 2.81,
    b = 6.27;
  if (q <= a) return q;
  if (q >= b) return q - 3;
  return a + ((q - a) / (b - a)) * (b - 3 - a);
}

const readingWindows = [
  [-1, 0.306],
  [0.452, 1.405],
  [1.655, 2.5],
  [2.5, 3.5],
  [3.5, 4.5],
  [4.5, 5.5],
  [5.5, 6.5],
  [6.5, 7.5],
  [7.5, 8.348],
  [8.653, 9.34],
] as const;

export function currentStop(progress: number) {
  const q = progress * journeyLength;
  return q < 0.42 ? 0 : Math.max(1, Math.round(q));
}

export function visibility(q: number) {
  // At a shared boundary, the incoming caption owns the links even when
  // both captions are halfway through the movement.
  return readingWindows.map(([a, b]) => ({
    ink: step(-0.09, 0.09, Math.min(q - a, b - q)),
    readable: q >= a && q < b,
  }));
}

export function printArea(width: number, height: number) {
  const portrait = tall(width / height);
  const span = portrait ? Math.min(width * 0.94, height * 0.583) : Math.min(width * 0.53, height * 0.94);
  return {
    x: width * (portrait ? 0.5 : 0.705),
    y: height * (portrait ? 0.653 : 0.479),
    span,
  };
}
