export type XYZ = [number, number, number];

// The physical cuts and their contact shadows on the printed spread share
// these measurements. Positive X runs gently uphill and towards the reader.
export const rail = { pitch: 1.119, height: 1.162, grade: 0.057, z: 0.135, skew: 0.165, foot: -0.064 };

export function track(x: number, y: number, z: number): XYZ {
  return [x, Math.max(rail.foot, rail.height + rail.grade * x + y), rail.z + rail.skew * x + z];
}

// Place the hinge between the tender and the cab. No wheel crosses the fold.
export const train = { coupling: 0.19, chimney: 1.635 };

export const bankSkew = 0.271;
export function bankDepth(side: number, layer: number, x: number) {
  return (side < 0 ? 0.447 : 1.34) + 0.567 * layer + bankSkew * (4.29 - Math.abs(x));
}
