import type { Group } from 'three';
import { rail, train } from './layout';
import { Stock, type Clock } from './paper';
import { path, Print, type Point } from './print';

function plume() {
  const contour: Point[] = [[1.69, 2.283]];
  function bend(a: number, b: number, c: number, d: number, x: number, y: number) {
    const [x0, y0] = contour[contour.length - 1]!;
    for (let i = 1; i <= 9; i++) {
      const t = i / 9,
        s = 1 - t;
      contour.push([
        x0 * s ** 3 + 3 * a * s * s * t + 3 * c * t * t * s + x * t ** 3,
        y0 * s ** 3 + 3 * b * s * s * t + 3 * d * t * t * s + y * t ** 3,
      ]);
    }
  }
  bend(1.737, 2.529, 1.46, 2.41, 1.36, 2.397);
  bend(1.203, 2.391, 1.06, 2.309, 0.852, 2.266);
  bend(0.701, 2.224, 0.592, 2.244, 0.466, 2.266);
  bend(0.28, 2.353, 0.163, 2.334, 0.027, 2.443);
  bend(-0.112, 2.574, -0.354, 2.592, -0.51, 2.509);
  bend(-0.656, 2.594, -0.723, 2.578, -0.797, 2.593);
  bend(-0.942, 2.851, -1.322, 2.814, -1.42, 2.696);
  bend(-1.458, 2.714, -1.55, 2.697, -1.615, 2.713);
  bend(-1.779, 3.014, -2.124, 2.935, -2.269, 2.758);
  bend(-2.576, 2.952, -2.828, 2.746, -3.069, 2.816);
  bend(-2.914, 2.732, -2.705, 2.782, -2.572, 2.685);
  bend(-2.831, 2.73, -2.857, 2.579, -3.134, 2.607);
  bend(-2.932, 2.463, -2.777, 2.624, -2.626, 2.547);
  bend(-2.368, 2.364, -2.161, 2.668, -1.944, 2.458);
  bend(-1.881, 2.401, -1.755, 2.342, -1.449, 2.421);
  bend(-1.236, 2.395, -1.096, 2.231, -0.86, 2.35);
  bend(-0.711, 2.371, -0.46, 2.129, -0.211, 2.237);
  bend(0.02, 2.297, 0.195, 2.222, 0.432, 2.212);
  bend(0.692, 2.17, 0.852, 2.097, 1.225, 2.29);
  bend(1.437, 2.336, 1.537, 2.375, 1.553, 2.283);
  return contour;
}

export function steam(group: Group, clock: Clock, compact: boolean) {
  const ink = new Print(-3.2, 2.14, 1.78, 2.99, compact ? 188 : 297);
  const { coupling } = train;
  const smoke = new Stock(ink, (x, y, z) => [x + coupling, y + rail.grade * coupling, z + rail.skew * coupling]);
  const outline = plume();
  ink.rect(-3.21, 2.14, 5, 0.89, ink.wash(2.24, 2.86, '#6595be', '#bdd8d9', '#fff2c6'));
  ink.fill('M1.68 2.291 Q1.6 2.519 1.3 2.375 Q1.46 2.313 1.68 2.291', '#fbedd6');
  ink.fill(
    'M.994 2.315 C.53 2.166 .453 2.289 .12 2.334 C-.07 2.48 -.416 2.306 -.552 2.46 C-.781 2.623 -1.056 2.381 -1.277 2.529 Q-1.529 2.68 -1.713 2.525 C-1.545 2.88 -1.189 2.94 -.74 2.773 L.242 2.59 Z',
    '#d4e6db',
  );
  ink.fill(
    'M-1.613 2.59 Q-1.829 2.49 -2.016 2.597 Q-2.125 2.684 -2.217 2.62 C-2.164 2.758 -1.926 2.774 -1.87 2.649 C-1.801 2.543 -1.711 2.579 -1.613 2.59',
    '#92b6ca',
  );
  ink.stroke(
    'M-2.714 2.551 C-2.28 2.741 -2.304 2.48 -2 2.536 C-2.296 2.736 -1.864 2.883 -1.837 2.712 C-1.824 2.644 -1.968 2.614 -1.971 2.709 M-1.424 2.541 C-1.338 2.738 -1.027 2.716 -1.078 2.559 Q-1.14 2.46 -1.231 2.573 M-.737 2.459 C-.463 2.309 -.407 2.565 -.162 2.468 M-.41 2.302 Q-.14 2.43 .12 2.316 Q.431 2.214 .527 2.26',
    '#fbf2dc',
    0.013,
  );
  ink.stroke(path(outline, true), '#fff2cf', 0.022);
  smoke.cut(outline, (x) => rail.z + rail.skew * x, 0.026, 0xffffff, 0xfff5d5, true);
  return smoke.mount(group, clock, 'Exhaust steam', 'STEAM');
}
