import { step } from '../torii/framing';
import { tall } from './layout';

export const north = { x: -8, s: 158 };
export const swan = { x: 14, s: 222 };
export const coast = { x: 8, s: 267 };
export const albireo = { x: -16, s: 320 };
export const landmarks = [north, swan, coast, albireo];
export type Place = typeof north;
const mix = (a: number, b: number, u: number) => a + u * (b - a);

// A footpath leaves the platform and returns to the same stretch of rail.
// Its two banks are the paths taken by the two lights on the return trip.
export function footpath(t: number, side = 0): Place {
  if (t <= 0) return swan;
  if (t >= 1) return coast;
  const arc = Math.sin(Math.PI * t);
  return {
    s: mix(swan.s, coast.s, t) + arc * (2 * Math.sin(t * 7) + side * 0.96),
    x: mix(swan.x, coast.x, t) + arc * (-3.7 + 2.1 * Math.cos(t * 10.4) + side * 1.95),
  };
}
export const minutesAt = (q: number) => 20 * step(4.04, 5.62, q);
export const walkAt = (q: number) => step(4.035, 4.94, q) - step(5.1, 5.56, q);

// One survey is shared by DOM names, the shader, the 3D camera and the walk.
// Positions are in metres along (-Z) and across (X) the railway.
export function chartView(q: number, width: number, height: number) {
  const portrait = tall(width / height);
  const arrive = step(3.09, 3.96, q);
  const outward = step(4.04, 4.97, q);
  const back = step(5.08, 5.58, q);
  const depart = step(5.53, 6.01, q);
  const end = step(6.08, 6.66, q);
  const visit = outward - back;
  const approach = step(2.4, 3.15, q);
  const ascent = step(5.12, 5.51, q) - step(5.51, 6.01, q);
  const at = (cross: number, platform: number, shore: number, observatory: number) =>
    mix(mix(mix(cross, platform, arrive), shore, visit), observatory, depart);
  // On the return, hold the platform in the east as we pull up. This leaves
  // the west of the chart free for the observatory's incoming caption.
  const sx = portrait ? at(0.32, 0.44, 0.598, 0.5) : at(0.298, 0.326 + ascent * 0.348, 0.689, 0.675);
  const sy = portrait ? at(0.773, 0.799, 0.8, 0.631) : at(0.691, 0.716, 0.754, 0.484);
  const x = mix(mix(0.464, sx, approach), portrait ? 0.5 : 0.68, end) * width;
  const y = mix(mix(0.547, sy, approach), portrait ? 0.6 : 0.472, end) * height;
  const angle = at(1.21, portrait ? 1.43 : 1.694, 1.685, 1.132) - (portrait ? 0.144 : 0) + 0.38 * end;
  const extent = at(155, 121, 93, 145) + 74 * ascent + 42 * end;
  const scale = Math.min(width * (portrait ? 1.48 : 1), height * 1.91) / extent;
  const ox = at(north.x, swan.x, coast.x, albireo.x);
  const os = at(north.s, swan.s, coast.s, albireo.s);
  const east = scale * Math.cos(angle),
    south = scale * Math.sin(angle);
  const project = (point: Place) => ({
    x: x + (point.x - ox) * east + (point.s - os) * south,
    y: y + (point.x - ox) * south - (point.s - os) * east,
  });
  const pins = landmarks.map(project);
  const graphic = (index: number, wide: number, offset: number, dy: number) => {
    const pin = pins[index]!;
    const size = Math.min(width * (portrait ? 0.94 : wide), height * (portrait ? 0.596 : index === 0 ? 0.873 : 0.951));
    const ratio = Math.min(
      1,
      Math.max(0.71, (scale * [155, 121, 93, 145][index]!) / Math.min(width * (portrait ? 1.48 : 1), height * 1.91)),
    );
    const span = size * ratio;
    return {
      x: pin.x + (portrait ? [0.18, 0.06, -0.098, 0][index]! * width : offset * width),
      y: pin.y - span * (portrait ? (index === 0 ? 0.371 : 0.356) : dy),
      span,
    };
  };
  return {
    width,
    height,
    portrait,
    x,
    y,
    angle,
    scale,
    ox,
    os,
    east,
    south,
    pins,
    project,
    cross: graphic(0, 0.534, 0.406, 0.344),
    station: graphic(1, 0.556, 0.016, 0.398),
    fossil: graphic(2, 0.504, 0.013, 0.387),
  };
}
export type ChartView = ReturnType<typeof chartView>;

// A tilted arc from the telescope view to the turning strip of film.
// The ellipse describes the illustration in the story, not an orbital period.
export function pairAt(q: number, view: ChartView) {
  const { x, y } = view.pins[3]!;
  const aspect = view.portrait ? 0.65 : 0.58;
  const span = Math.min(view.width * (view.portrait ? 0.316 : 0.181), view.height * 0.312);
  const turn = -0.55;
  const a = (q - 6) * 5.4 + 0.23;
  const dx = span * (Math.cos(a) * Math.cos(turn) - Math.sin(a) * Math.sin(turn) * aspect);
  const dy = span * (Math.sin(a) * Math.cos(turn) * aspect + Math.cos(a) * Math.sin(turn));
  const strength = step(5.736, 5.998, q) - step(6.164, 6.552, q);
  return {
    x,
    y,
    span,
    aspect,
    turn,
    strength,
    warm: { x: x - dx, y: y - dy },
    cool: { x: x + dx, y: y + dy },
  };
}
