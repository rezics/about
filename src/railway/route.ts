import { portrait as tall, step } from '../torii/framing';

// The labels, the traced line and the last grains of the railway converge
// at the same five anchors. Coordinates are percentages in each orientation.
export const stars = [
  ['books', 13, 59, 21, 33],
  ['manga', 31, 48, 66, 39],
  ['anime', 46, 54, 28, 49],
  ['games', 62, 35, 75, 54],
  ['visual-novels', 84, 23, 35, 65],
] as const;

// The stops are plotted in the railway's coordinate system in metres.
// X runs across the line and S runs along it towards negative Z.
export const north = { x: -8, s: 158 };
export const junction = { x: -1, s: 222 };
export const lens = { x: -7, s: 320 };
const mix = (a: number, b: number, u: number) => a + u * (b - a);

export function chartView(q: number, width: number, height: number) {
  const portrait = tall(width / height);
  const ascend = 0.895 * step(1.17, 1.965, q) + 0.105 * step(2, 2.98, q);
  const unfold = step(2.32, 3, q) - step(3.06, 3.995, q);
  const read = step(3.04, 3.93, q);
  const enter = step(4.08, 4.9, q);
  const angle = mix(1.02, 1.559, ascend) - 0.51 * read + 0.81 * enter - 0.11 * unfold;
  const extent = mix(mix(136, 228, ascend), 120, read) - 51 * enter;
  const scale = Math.min(width, height * 2.03) / extent;
  const os = mix(north.s, lens.s, read) + 13 * enter;
  const ox = mix(north.x, lens.x, read) - 6 * enter;
  const across = (lens.s - north.s) * scale;
  const x = mix(mix(0.465 * width, (width - across) / 2, ascend), width * (portrait ? 0.5 : 0.699), read);
  const lower = mix(mix(0.56, portrait ? 0.782 : 0.745, ascend), portrait ? 0.63 : 0.47, read);
  const y = (lower - (portrait ? -0.008 : 0.053) * unfold) * height;
  const east = scale * Math.cos(angle);
  const south = scale * Math.sin(angle);
  return { portrait, x, y, ox, os, east, south };
}
export type ChartView = ReturnType<typeof chartView>;
