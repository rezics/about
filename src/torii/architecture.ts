/** Shared architectural profiles in metres above the lake. */
export const postX = (y: number) => 2.30 - .045 * y;
export const postRadius = (y: number) => .285 - y * .011;
export const sweep = (x: number) => .51 * Math.pow(Math.abs(x) / 3.95, 2.55);

export const roof = [
  // lengths are half-spans, depth is the full dimension from front to back
  { name: 'lintel', finish: 'red', half: 3.59, y: 4.79, height: .38, depth: .49 },
  { name: 'fillet', finish: 'gold', half: 3.62, y: 5.16, height: .036, depth: .54 },
  { name: 'eaves', finish: 'red', half: 3.83, y: 5.19, height: .096, depth: .645 },
  { name: 'rim', finish: 'gold', half: 3.92, y: 5.28, height: .035, depth: .74 },
  { name: 'cap', finish: 'black', half: 3.95, y: 5.31, height: .196, depth: .79 },
] as const;

export const tie = { half: 3.19, y: 3.585, height: .345, depth: .29 };
export const plaque = { width: .56, bottom: 3.87, top: 4.865, depth: .18 };
