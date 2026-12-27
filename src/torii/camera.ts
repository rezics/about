import type { PerspectiveCamera } from 'three';
import { course, ease } from './course';
import type { Frame } from './types';

// Match the change from a stacked title to a two-column composition.
export const landscapeView = (aspect: number) => aspect >= 1.1 ? 1 : 0;

export const endView = { y: 6.25, z: -11, fov: 36 };
export const indexZ = endView.z - 5 / Math.tan(endView.fov * Math.PI / 360);

function route(aspect: number) {
  const wide = landscapeView(aspect);
  const height = Math.max(wide ? 10.94 : 12.95, 8.95 / aspect);
  const pan = (.15 + .023 * (1 - ease(1.09, 1.46, aspect))) * wide * Math.min(2.35, aspect);
  const heading = .63 + pan * .46;
  const focus = wide ? 2.62 : 4.1 + .76 * ease(.52, .794, aspect);
  const first = 36;
  const range = height / (2 * Math.tan(first * Math.PI / 360));
  const x = range * Math.sin(heading) - pan * height * Math.cos(heading);
  const z = range * Math.cos(heading) + pan * height * Math.sin(heading);
  const eye = wide ? 1.34 : 1.85;
  const pitch = Math.atan((focus - eye) / range);
  const narrow = 1 - ease(.46, 1.25, aspect);
  const tall = Math.max(0, height - 12);
  const { y: finalY, z: finalZ, fov } = endView;

  // The boat crosses first. Follow its wake at eye level, skim past the left
  // bank and then move up and backwards into the reader's point of view.
  return course([0, .10, .18, .25, .33, .42, .505, .565, .645, .742, .865, .975, 1], [
    [x, 4.05 + .25 * tall, 1.1, .32, -.48, -1.25 + .5 * narrow, .84 - .84 * narrow, 2.82 - 1.83 * narrow, 3.6 - 1.55 * narrow, .92, -.68, 0, 0],
    [eye, 1.21, 1.058, .91, 1.08, 1.22, 1.295, 2.46, 6.6, 7.1, 6.71, finalY, finalY],
    [z, 8.48 + .32 * tall, 4.02, 0, -4.73, -10, -14.23, -15.07, -11.81, -10.4, -10.63, finalZ, finalZ],
    [heading, .483, .253, .079, -.042, -.134 + .044 * narrow, .056 - .04 * narrow, .252 - .114 * narrow, .34 - .12 * narrow, .077, -.072, 0, 0],
    [pitch, .097, .065, .015, .009, -.007, -.004, -.072, -.316, -.19, -.078, 0, 0],
    [0, -.014, -.026, .012, .034, -.021, -.042, -.063, .007, .031, -.016, 0, 0],
    [first, 42 + 7 * narrow, 49 + 12 * narrow, 52 + 13 * narrow, 50 + 12 * narrow, 51 + 16 * narrow,
      53 + 18 * narrow, 53 + 16 * narrow, 49 + 11 * narrow, 42 + 8 * narrow, 38 + 3 * narrow, fov, fov],
  ]);
}

let previous = 0;
let sample: ReturnType<typeof route>;
export function positionCamera(camera: PerspectiveCamera, { width, height, progress }: Frame) {
  const aspect = width / height;
  if (previous !== aspect) {
    sample = route(aspect);
    previous = aspect;
  }
  const point = sample(progress);
  camera.aspect = aspect;
  camera.position.set(point[0]!, point[1]!, point[2]!);
  camera.rotation.set(point[4]!, point[3]!, point[5]!, 'YXZ');
  camera.fov = point[6]!;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
