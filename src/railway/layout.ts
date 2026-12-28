import { course } from '../torii/course';
import { portrait as tall, step } from '../torii/framing';
import { chapters } from './stops';

export const journeyLength = chapters.length;
// Physical scroll distance in viewport heights. One unit of camera time can
// last several screens where the credits meet. Fragment links use the inverse knots.
const distances = [0, 1.12, 2.32, 2.98, 3.66, 4.12, 4.63, 5.47, 6.32, 7.31, 8.55, 9.21, 9.96];
const beats = [0, 1, 2, 2.22, 2.5, 2.74, 3, 4, 5, 6, 7, 7.51, 8];
export const lengthInScreens = distances.at(-1)!;
const timeline = course(distances, [beats]);
export const cameraTime = (progress: number) => timeline(progress * lengthInScreens)[0]!;
export const stops = beats.flatMap((beat, i) => Number.isInteger(beat) ? [distances[i]! / lengthInScreens] : []);
export const acts = [0, 1, 4, 7] as const;
export function actAt(chapter: number) {
  return acts.filter((i) => i <= chapter).length - 1;
}
export const nightAt = (t: number) => step(1.28, 1.86, t) * (1 - step(5.34, 5.76, t));

// Lift off the last bend as the sleepers dissolve.
export const bend = { hold: 1.25, page: 2.188, gone: 1.26, clear: 1.765 } as const;
const skyTime = course(
  [1, 1.11, bend.hold, 1.72, 2],
  [[2, 2.113, bend.page, 2.71, 3]],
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

// A reading can keep moving beyond its anchor. Only a fully readable
// destination takes focus, even during a reverse scroll.
const windows = [
  [0, .32], [.76, 1.67], [1.96, 2.67], [2.985, 3.34],
  [3.63, 4.39], [4.68, 5.29], [5.72, 6.4], [6.69, 7.31],
] as const;
export function currentStop(progress: number) {
  const q = cameraTime(progress);
  const next = windows.findIndex(([begin], i) => i && q < (begin + windows[i - 1]![1]) / 2);
  return q > 7.69 ? journeyLength : next === -1 ? journeyLength - 1 : next - 1;
}
export function visibility(q: number) {
  return windows.map(([start, end], i) => {
    const arrive = i ? step(start - .145, start, q) : 1;
    const depart = i === 2 ? step(2.825, 2.84, q) : step(end, end + .145, q);
    const ink = arrive * (1 - depart);
    return { ink, readable: q >= start && q <= end };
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
