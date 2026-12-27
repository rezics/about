export function step(a: number, b: number, p: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export const portrait = (aspect: number) => aspect < 1.08;

// All artwork is registered to these two points. From the end of the first
// dolly, one unit of screen-space height subtends the same angle throughout.
export function composition(aspect: number) {
  const tall = portrait(aspect);
  return {
    x: tall ? 0.5 : 0.702,
    y: tall ? 0.664 : 0.489,
    span: Math.min(tall ? 0.85 * aspect : 0.493 * aspect, tall ? 0.515 : 0.86),
  };
}

// A particle cluster and its emerging cover share an optical centre.
export function coverOrigin(aspect: number, railway: boolean, side: number) {
  const { x, y, span } = composition(aspect);
  return {
    x: railway ? 0.5 + side * 0.22 : x + (side * span * 0.225) / aspect,
    y: y + side * span * 0.09,
  };
}
