import { MathUtils, PerspectiveCamera } from 'three';
import type { Frame } from './types';

const ease = (a: number, b: number, t: number) => MathUtils.smootherstep(t, a, b);
const mix = MathUtils.lerp;

// Match the copy's jump between a stacked title and a two-column composition.
export const landscapeView = (aspect: number) => aspect >= 1.1 ? 1 : 0;

/** A single reversible dolly. The last shot looks down -Y with north at -Z. */
export function positionCamera(camera: PerspectiveCamera, frame: Frame) {
  const { progress: p, width, height } = frame;
  const aspect = width / height;
  const landscape = landscapeView(aspect);
  const align = ease(0, .30, p);
  const enter = ease(.275, .456, p);
  const crane = ease(.435, .823, p);
  const gather = ease(.57, .84, p);
  const start = 1 - align;
  const fov = 36;
  const tan = Math.tan(fov * Math.PI / 360);

  // Move the vanishing point toward the type at the start without skewing the gate.
  const pan = (.14 + .024 * (1 - ease(1.09, 1.46, aspect))) * landscape * start * Math.min(2.35, aspect);
  const orbit = .25 * Math.sin(Math.PI * ease(.16, .615, p));
  const heading = (Math.PI / 5 + pan * .46) * start - orbit - .62 * Math.sin(Math.PI * crane);
  const elevation = -.064 * start - .029 * align + .085 * enter + (Math.PI / 2 - .056) * crane;
  const targetY = mix(mix(2.71, 4.1 + .76 * ease(.52, .794, aspect), (1 - landscape) * start) + .04 * align + .36 * enter, .38, gather);
  const opening = Math.max(landscape ? 11.48 : 13.05, 9.28 / aspect);
  const full = Math.max(9.3, 9.55 / aspect);
  const bloom = Math.max(10.5, 9.7 / aspect);
  const size = mix(mix(mix(opening, full, align) * (1 - .106 * enter), bloom, ease(.415, .61, p)), 10, gather);
  const radius = size / (2 * tan);
  const aimX = -pan * size * Math.cos(heading);
  const aimZ = pan * size * Math.sin(heading);
  camera.aspect = aspect;
  camera.fov = fov;
  camera.position.set(
    aimX + radius * Math.sin(heading) * Math.cos(elevation),
    targetY + radius * Math.sin(elevation),
    aimZ + radius * Math.cos(heading) * Math.cos(elevation),
  );
  camera.up.set(-Math.sin(heading) * Math.sin(elevation), Math.cos(elevation), -Math.cos(heading) * Math.sin(elevation));
  camera.lookAt(aimX, targetY, aimZ);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
