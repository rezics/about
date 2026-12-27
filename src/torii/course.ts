// Captions share this timeline with the worker. Keep it independent of the renderer.
export { step as ease } from './framing';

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
    const t = Math.max(0, Math.min(1, (p - stops[i]!) / span));
    const weight = t * t * (3 - 2 * t);
    for (let k = 0; k < curves.length; ++k) {
      const { track, tangent } = curves[k]!;
      output[k] = (1 - weight) * track[i]! + weight * track[i + 1]!
        + span * t * (1 - t) * ((1 - t) * tangent[i]! - t * tangent[i + 1]!);
    }
    return output;
  };
}
