export function step(a: number, b: number, p: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export const portrait = (aspect: number) => aspect < 1.08;
