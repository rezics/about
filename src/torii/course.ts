import { MathUtils } from 'three';

export const ease = (from: number, to: number, value: number) => MathUtils.smoothstep(value, from, to);

/** Shape-preserving cubic interpolation through beats at unequal scroll distances.
 * Both sides share the velocity at a beat. A change of direction has a zero tangent. */
export function course(stops: number[], values: number[][]) {
  const curves = values.map(track => {
    const rates = stops.slice(1).map((t, i) => (track[i + 1]! - track[i]!) / (t - stops[i]!));
    const tangent = stops.map((_, i) => {
      const before = rates[i - 1] ?? rates[0]!, after = rates[i] ?? rates.at(-1)!;
      return before * after <= 0 ? 0 : 2 * before * after / (before + after);
    });
    return { track, tangent };
  });
  const output = new Float64Array(values.length);
  return (p: number) => {
    let i = 0;
    while (i < stops.length - 2 && p > stops[i + 1]!) i++;
    const span = stops[i + 1]! - stops[i]!;
    const t = MathUtils.clamp((p - stops[i]!) / span, 0, 1);
    for (let k = 0; k < curves.length; ++k) {
      const { track, tangent } = curves[k]!;
      output[k] = MathUtils.lerp(track[i]!, track[i + 1]!, t * t * (3 - 2 * t))
        + span * t * (1 - t) * ((1 - t) * tangent[i]! - t * tangent[i + 1]!);
    }
    return output;
  };
}
