import { step } from '../torii/framing';

// Seven equal lengths of track. The chapter holds are shorter than a screen so a
// reader can look around on a wheel or a touchpad without losing the text.
export const stops = [0, 1 / 7, 2 / 7, 3 / 7, 4 / 7, 5 / 7, 6 / 7, 1];
export const nightAt = (t: number) => step(1.28, 1.86, t) * (1 - step(5.34, 5.76, t));
export const stationAt = (t: number) => step(2.705, 2.786, t) + step(2.786, 2.901, t) + step(2.901, 3, t);
export const tall = (a: number) => a < 1.08;

export const readingWindows = [
  [-1, 0.279],
  [0.452, 1.398],
  [1.663, 2.366],
  [2.574, 3.425],
  [3.54, 4.393],
  [4.591, 5.348],
  [5.653, 6.34],
] as const;

// The current chapter changes before its text appears, during the camera move.
export function currentStop(progress: number) {
  return progress * 7 < 0.42 ? 0 : Math.max(1, Math.round(progress * 7));
}

export function visibility(t: number) {
  return readingWindows.map(([a, b]) => step(a - 0.09, a + 0.09, t) - step(b - 0.09, b + 0.09, t));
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

export const stations = [
  [-0.153, -0.58],
  [0.162, -0.22],
  [-0.14, 0.17],
  [0.04, 0.57],
] as const;
