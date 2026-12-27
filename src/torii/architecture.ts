/** Shared architectural profiles in metres above the threshold. */
export const postX = (y: number) => 2.3 - 0.045 * y;
export const postRadius = (y: number) => 0.285 - y * 0.011;
export const sweep = (x: number) => 0.51 * Math.pow(Math.abs(x) / 3.95, 2.55);

export const roof = [
  // lengths are half-spans, depth is the full dimension from front to back
  { name: 'lintel', finish: 'red', half: 3.59, y: 4.79, height: 0.38, depth: 0.49 },
  { name: 'fillet', finish: 'gold', half: 3.62, y: 5.16, height: 0.036, depth: 0.54 },
  { name: 'eaves', finish: 'red', half: 3.83, y: 5.19, height: 0.096, depth: 0.645 },
  { name: 'rim', finish: 'gold', half: 3.92, y: 5.28, height: 0.035, depth: 0.74 },
  { name: 'cap', finish: 'black', half: 3.95, y: 5.31, height: 0.196, depth: 0.79 },
] as const;

export const tie = { half: 3.19, y: 3.585, height: 0.345, depth: 0.29 };
export const plaque = { width: 0.56, bottom: 3.87, top: 4.865, depth: 0.18 };
