import { course } from '../torii/course';
import { portrait as tall, step } from '../torii/framing';
import { chapters } from './stops';

export const journeyLength = chapters.length;
// Pacing in viewport heights. Two lines cross the rails before the map
// opens. Keep the eight fragment targets in the same space as manual scroll.
const distances = [0, 0.88, 1.45, 2.24, 3.22, 4.32, 5.68, 6.79, 8.75, 10.22, 10.86, 11.55];
export const linesAt = [1, 1.46] as const;
export const inkWindow = { first: -0.348, legible: -0.078, release: 0.084, last: 0.35 } as const;
export function lineVisible(q: number) {
  return q > linesAt[0] + inkWindow.first && q < linesAt[1] + inkWindow.last;
}
export function crossing(q: number) {
  return linesAt.reduce((dim, line) => {
    const age = q - line;
    return dim + step(inkWindow.first, -0.23, age) - step(-0.21, inkWindow.legible, age);
  }, 0);
}
const beats = [0, 0.69, ...linesAt, 2, 3, 4, 5, 6, 7, 7.51, 8];
export const lengthInScreens = distances.at(-1)!;
const timeline = course(distances, [beats]);
export const secondLine = distances[beats.indexOf(linesAt[1])]! / lengthInScreens;
export const cameraTime = (progress: number) => timeline(progress * lengthInScreens)[0]!;
export const stops = beats.flatMap((beat, i) => (Number.isInteger(beat) ? [distances[i]! / lengthInScreens] : []));
export const acts = [0, 2, 4, 5, 6] as const;
export function actAt(chapter: number) {
  return chapter === 1 ? 1 : acts.filter((i) => i <= chapter).length - 1;
}
export const nightAt = (t: number) => step(1.28, 1.86, t) * (1 - step(5.17, 5.71, t));

export const bend = { hold: 1.69, page: 2.565, release: 1.52, clear: 1.95 } as const;
const skyTime = course(
  [0, 0.28, 0.59, 0.73, 0.89, 1.2, 1.47, bend.hold, 2, 2.52, 3],
  [[0, 0.5, 1.31, 1.73, 1.89, 2.086, 2.32, bend.page, 3.18, 3.29, 3.6]],
);

export function artTime(q: number) {
  if (q < 3) return skyTime(q)[0]!;
  if (q < 5) return 3.6 + 0.6 * (q - 3) + 0.09 * step(4, 5, q);
  // From the station to the manuscript, exposure follows distance
  // travelled under the vault. Keep dawn in view until the pen lands.
  return 4.89 + (q - 5) - 0.38 * Math.max(0, q - 6);
}

// A reading can keep moving beyond its anchor. Only a fully readable
// destination takes focus, even during a reverse scroll.
const windows = [
  [0, 0.28],
  [0.865, 1.585],
  [1.91, 2.33],
  [2.81, 3.291, 3.466],
  [3.745, 4.28],
  // Clear the copy before the clock passes overhead.
  [4.77, 5.178, 5.306],
  [5.836, 6.218],
  [6.76, 7.266],
] as const;
export function currentStop(progress: number) {
  const q = cameraTime(progress);
  const next = windows.findIndex(([begin], i) => i && q < (begin + windows[i - 1]![1]) / 2);
  return q > 7.69 ? journeyLength : next === -1 ? journeyLength - 1 : next - 1;
}
export function visibility(q: number) {
  return windows.map(([start, end, clear = end + 0.19], i) => {
    const arrive = i ? step(start - 0.19, start, q) : 1;
    const depart = step(end, clear, q);
    const ink = arrive * (1 - depart);
    return { ink, readable: q >= start && q <= end };
  });
}

export const writing = (q: number) => step(5.713, 6, q);

export function quillSpan(width: number, height: number, stroke: number) {
  return tall(width / height)
    ? Math.min(width * (0.91 - 0.178 * stroke), height * (0.465 - 0.072 * stroke))
    : Math.min(width * (0.503 - 0.093 * stroke), height * (0.814 - 0.21 * stroke));
}
