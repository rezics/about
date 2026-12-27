import { MathUtils, PerspectiveCamera, Vector3 } from 'three';
import { course } from '../torii/course';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { north, junction, lens, type ChartView } from './route';
import type { Ink } from './ink';

const { lerp, degToRad } = MathUtils;
export const gateAt = 16;
export const halfGauge = 0.8;

// Metres down the track run along -Z. These knots describe the same curve
// at ground level and at chart scale.
const plan = course(
  [
    -12,
    0,
    4,
    9,
    16,
    23,
    32,
    43,
    58,
    73,
    87,
    99,
    123,
    north.s,
    180,
    196,
    junction.s,
    249,
    272,
    305,
    lens.s,
    360,
    382,
    435,
    492,
  ],
  [
    [
      -3,
      -0.3,
      -0.72,
      -0.31,
      0,
      0.31,
      3.05,
      1.4,
      -3.5,
      2.4,
      0.49,
      -7.55,
      -15.3,
      north.x,
      -5.1,
      0.25,
      junction.x,
      4.4,
      3.81,
      -10.7,
      lens.x,
      -8,
      1,
      -30,
      -5,
    ],
  ],
);
const rise = course(
  [-12, 16, 28, 43, 57, 73, 88, 103, 117, 126, 145, 159, 179, 198, 223, 242, 265, 282],
  [[0, 0, 0.29, 0.53, -0.19, 0.19, -0.77, 0.28, 1.47, 1.66, 7.41, 13, 25, 30, 47, 56, 68, 82]],
);
export const trackX = (s: number) => plan(s)[0]!;
export const trackHeight = (s: number) => rise(s)[0]!;

// As we leave the track the focus passes from a moving light to the survey.
const journey = course(
  [0, 0.19, 0.42, 0.7, 1, 1.26, 1.58, 1.82, 2, 2.18, 2.32, 2.51, 2.76, 2.89, 3, 3.27],
  [
    [16, 19.5, 26.2, 39, 55, 69, 97, 117, 136, 144, 148, 151, 158, 158, 158, 158],
    [0, 4.5, 12, 24.5, 40.5, 56, 82, 103.2, 121, 128.1, 132.5, 137, 144, 169, 200, 220],
    [0.32, 0, -0.36, -0.8, -0.52, 0.15, 0.03, -0.42, -0.03, 0.5, 0.8, 0, 0, 0, 0, 0],
    [1.46, 1.45, 1.53, 1.86, 2.13, 1.77, 1.45, 1.73, 2.68, 2.9, 4, 5, 6, 10, 18, 24],
  ],
);
const framing = course(
  [0, 0.22, 0.48, 0.76, 1, 1.24, 1.52, 1.76, 2, 2.19, 2.42, 2.64, 2.82],
  [
    [0.5, 0.49, 0.5, 0.535, 0.54, 0.47, 0.48, 0.572, 0.573, 0.558, 0.477, 0.65, 0.705],
    [0.749, 0.716, 0.635, 0.566, 0.567, 0.564, 0.537, 0.573, 0.55, 0.57, 0.485, 0.49, 0.479],
    [0, 0.009, 0.021, -0.026, -0.022, 0.043, -0.032, -0.046, 0.052, 0.031, -0.136, -0.061, 0],
  ],
);
const overhead = course(
  [2.08, 2.24, 2.43, 2.56, 2.69, 2.769],
  [
    [-0.46, -0.45, -0.44, -0.25, -0.096, 0],
    [0.12, 0.22, 0.55, 0.86, 1.304, Math.PI / 2],
    [13, 25, 103, 143, 185, 211],
  ],
);

export function createFlight() {
  const camera = new PerspectiveCamera(48, 1, 0.045, 1300);
  const aim = new Vector3();
  const origin = new Vector3();
  const lift = new Vector3();
  const light = new Vector3();
  const node = new Vector3();
  const start = new Vector3();
  const end = new Vector3();
  const screen = new Vector3();
  const sample = [0.55, 0.7, 0.85, 1];
  const field = { s: 0, flatten: 0, horizon: 0, fov: 0 };
  function pose(frame: Frame, q: number, chart: ChartView) {
    const { width, height, pointer, time } = frame;
    const aspect = width / height;
    const t = frame.progress * 7;
    const portrait = 1 - step(0.62, 1.27, aspect);
    const takeoff = step(2.09, 2.44, t);
    const birdsEye = step(2.285, 2.77, t);
    const flatten = step(2.35, 2.765, t);
    const [approach, behind, shift, eye] = journey(t) as unknown as [number, number, number, number];
    const s =
      Math.min(north.s, approach) +
      (junction.s - north.s) * step(3.04, 3.38, q) +
      (lens.s - junction.s) * step(3.38, 3.93, q);
    const [x, y, roll] = framing(t) as unknown as [number, number, number];
    const [bearing, angle, span] = overhead(t) as unknown as [number, number, number];
    const wander = (0.055 + 0.098 * step(0.4, 1, t)) * (1 - takeoff);
    const bob = Math.sin(time * 0.81) * 0.049;
    const fov = lerp(48 + 12 * portrait + step(1, 1.7, t) * 5, 38, birdsEye);
    const focal = 0.5 / Math.tan(degToRad(fov / 2));
    const elevation = (0.336 - 0.092 * step(0.35, 1, t) + bob * 0.68) * (1 - flatten);
    light.set(trackX(s), trackHeight(s) * (1 - flatten) + elevation, -s);
    origin.set(
      trackX(behind) + shift * (1 - 0.7 * portrait) + wander * (Math.cos(time * 0.26) + pointer.x * 1.72),
      trackHeight(behind) * (1 - flatten) + eye * (1 + 0.32 * portrait) + (pointer.y * 0.4 + bob) * wander,
      -behind,
    );
    lift.subVectors(origin, light);
    const yaw = lerp(
      Math.atan2(lift.x, lift.z),
      bearing * (1 - portrait * 0.365) + chart.angle * step(2.355, 2.767, t),
      takeoff,
    );
    const altitude = lerp(Math.atan2(lift.y, Math.hypot(lift.x, lift.z)), angle, takeoff);
    const total = height / chart.scale;
    const view = span * (1 + 0.29 * portrait) + (total - 211 * (1 + 0.29 * portrait)) * birdsEye;
    const distance = lerp(lift.length(), view * focal, takeoff);
    aim.copy(light).lerp(node.set(chart.ox, 0, -chart.os), step(2.32, 2.77, t));
    // Translate the optical centre instead of turning the lens to make room
    // for copy. Even on a phone the reader looks straight through the gate.
    const cx = lerp(lerp(x, 0.5, portrait * 0.86), chart.x / width, birdsEye);
    const cy = lerp(y + portrait * (0.019 + 0.082 * step(0.39, 0.84, t)), chart.y / height, birdsEye);
    camera.fov = fov;
    camera.rotation.set(-altitude, yaw, roll * (1 - 0.31 * portrait) * (1 - birdsEye), 'YXZ');
    camera.position.set(0, 0, distance).applyQuaternion(camera.quaternion).add(aim);
    camera.setViewOffset(width, height, width * (0.5 - cx), height * (0.5 - cy), width, height);
    camera.updateMatrixWorld();
    screen.copy(light).project(camera);
    // Keep the camera looking at the nearer bend while the ember travels on
    // into the bright part of the Milky Way. The sleepers catch its light.
    const ahead = 20 * step(0.955, 1.25, q) * (1 - step(1.68, 2.3, q));
    if (ahead > 0) {
      const far = s + ahead;
      screen.set(trackX(far), (trackHeight(far) + elevation) * (1 - flatten), -far).project(camera);
    }
    field.s = s + ahead;
    field.flatten = flatten;
    field.horizon = s + 8.4 + 39 * step(1.23, 1.99, t) - 17 * step(2.12, 2.49, t);
    field.fov = focal;
    return behind;
  }

  function update(frame: Frame, ink: Ink, q: number, chart: ChartView) {
    const behind = pose(frame, q, chart);
    if (frame.progress * 7 > 1.98) return;
    const { trackBend, trackWidth } = ink.uniforms;
    let i = sample.length - 1;
    start.set(0, -1, 0);
    for (let s = behind + 0.45; s < field.horizon && i >= 0; s += 0.38) {
      end.set(trackX(s), trackHeight(s), -s).project(camera);
      if (end.z > 1 || end.z < -1) continue;
      while (i >= 0 && (1 - end.y) * 0.5 <= sample[i]!) {
        const k = stepLinear(start.y, end.y, 1 - 2 * sample[i]!);
        const x = lerp(start.x, end.x, k);
        node.set(trackX(s) + halfGauge, trackHeight(s), -s).project(camera);
        trackBend.value.setComponent(i, 0.5 + x * 0.5);
        trackWidth.value.setComponent(i, Math.min(0.47, Math.abs(node.x - end.x) * 0.54));
        i--;
      }
      start.copy(end);
    }
    for (; i >= 0; i--) {
      trackBend.value.setComponent(i, 0.5 + 0.5 * screen.x);
      trackWidth.value.setComponent(i, 0.01);
    }
  }
  return { camera, field, screen, pose, update };
}

function stepLinear(a: number, b: number, value: number) {
  return a === b ? 0 : MathUtils.clamp((value - a) / (b - a), 0, 1);
}
