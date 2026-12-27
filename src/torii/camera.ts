import { Vector3, type PerspectiveCamera } from 'three';
import { course, ease } from './course';
import { portrait } from './framing';
import type { Frame } from './types';

function route(aspect: number) {
  const tall = portrait(aspect);
  const slim = 1 - ease(0.5, 1.28, aspect);
  const height = Math.max(tall ? 13.65 : 11.02, (tall ? 8.8 : 14.15) / aspect);
  const range = height / (2 * Math.tan(Math.PI / 10));
  const yaw = 0.568;
  const off = tall ? 0 : 0.192 * aspect * height;
  const distance = Math.hypot(range, off);
  const angle = yaw + Math.atan2(off, range);
  const x = Math.sin(yaw) * distance,
    z = Math.cos(yaw) * distance;
  const y = tall ? 2.65 : 2.16;
  const grade = Math.atan(((tall ? 2.91 + 0.143 * height : 3.035) - y) / range);

  return course(
    [0, 0.057, 0.119, 0.162, 0.198, 0.28, 0.34],
    [
      [x, x * 0.82, 2.18, 0.61, 0.13, -0.23, -0.23],
      [y, y * 0.926, 1.43, 1.44, 1.49, 1.78, 1.78],
      [z, z * 0.82, 5.4 + slim, 2.56, 0, -7, -10],
      [angle, angle * 0.947, 0.404, 0.195, 0.051, 0, 0],
      [grade, grade * 0.97, 0.108, 0.068, 0.018, -0.072, -0.085],
      [-0.025, -0.018, 0.014, 0.045, 0.03, -0.016, 0],
      [36, 37, 48 + 14 * slim, 58 + 15 * slim, 61 + 17 * slim, 43, 36],
    ],
  );
}

let previous = 0;
let sample: ReturnType<typeof route>;
const targetPoint = new Vector3(0, 1.86, -0.17);

export function positionCamera(camera: PerspectiveCamera, frame: Frame) {
  const aspect = frame.width / frame.height;
  if (previous !== aspect) {
    sample = route(aspect);
    previous = aspect;
  }
  const v = sample(frame.progress);
  const sway = 1 - ease(0.025, 0.18, frame.progress);
  camera.aspect = aspect;
  camera.fov = v[6]!;
  camera.position.set(v[0]! + frame.pointer.x * 0.175 * sway, v[1]! + frame.pointer.y * 0.082 * sway, v[2]!);
  camera.rotation.set(v[4]! - frame.pointer.y * 0.0035 * sway, v[3]! + frame.pointer.x * 0.0055 * sway, v[5]!, 'YXZ');
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

// Place the glimmer in the opening before the reader passes through it.
export function throughGate(camera: PerspectiveCamera, result: Vector3) {
  return result.copy(targetPoint).project(camera).multiplyScalar(0.5).addScalar(0.5);
}
