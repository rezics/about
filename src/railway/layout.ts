import { step } from '../torii/framing';

// Seven equal lengths of track. The chapter holds are shorter than a screen so a
// reader can look around on a wheel or a touchpad without losing the text.
export const stops = [0, 1 / 7, 2 / 7, 3 / 7, 4 / 7, 5 / 7, 6 / 7, 1];
export const nightAt = (t: number) => step(1.28, 1.86, t) * (1 - step(5.34, 5.76, t));
export const stationAt = (t: number) => 3 * step(2.615, 3.065, t);
export const tall = (a: number) => a < 1.08;

export const readingWindows = [
  [-1, 0.279],
  [0.452, 1.398],
  [1.714, 2.334],
  [2.62, 3.39],
  [3.68, 4.36],
  [4.631, 5.31],
  [5.7, 6.34],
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
  [-0.18, 0.58],
  [0.2, 0.22],
  [-0.19, -0.17],
  [0.04, -0.57],
] as const;
