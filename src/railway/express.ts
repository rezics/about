import { Group, PerspectiveCamera, Vector3 } from 'three';
import { course } from '../torii/course';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom, type Ink } from './ink';
import { createLocomotive } from './locomotive';

const way = /* glsl */ `
  attribute vec4 tone;
  void main(){
    vec3 spot=position;
    float travel=stretch.x;
    float run=stretch.y;
    float alpha=tone.a;
    float beam=step(tone.y,1.);
    float low=step(1.5,tone.y);
    float track=mix(76.,19.,run);
    spot.x=mod(spot.x*track-travel+track,2.*track)-track;
    spot.x-=1.;
    float lift=smoothstep(1.36,1.92,page);
    spot.y+=lift*(1.-beam)*sin(spot.x*1.4+tone.x*42.+clock)*.045;
    vec4 eye=modelViewMatrix*vec4(spot,1.);
    vec4 clip=projectionMatrix*eye;
    float size=screenPx.y*projectionMatrix[1][1]*.5/max(.01,-eye.z);
    float grain=clamp(sqrt(size*.019),.58,1.4);
    float letter=step(.938,tone.z)*low;
    float radius=mix((.68+tone.x*1.05)*grain,clamp(size*.078,4.,24.),letter);
    vec3 day=mix(ink, vec3(.42,.54,.66),tone.z*.7);
    vec3 dark=mix(vec3(.35,.54,.79),vec3(.96,.84,.61),step(.941,tone.z));
    dark+=.3*beam;
    alpha*=mix(.64,1.,clamp(size*.032,0.,1.));
    alpha*=1.-smoothstep(2.23,2.69,page);
    alpha*=mix(1.,1.-lift,low)*(1.-smoothstep(-5.,-.09,eye.z)*.15);
    if(eye.z>-.09)alpha=0.;
    gl_Position=clip;
    paint(mix(day,dark,sky),alpha,radius,mix(-1.,floor(65.*tone.z),letter),0.,0.);
  }
`;

function railway(ink: Ink, compact: boolean) {
  const pos: number[] = [],
    tone: number[] = [];
  const rand = seedRandom(19794);
  const limit = compact ? 0.47 : 1;
  const dot = (x: number, y: number, z: number, part: number, strength: number) => {
    pos.push(x, y, z);
    tone.push(rand(), part, rand(), strength * (compact ? 1.24 : 1));
  };
  for (const side of [1, -1]) {
    for (let i = 0; i < 6800 * limit; i++) {
      dot(2 * rand() - 1, -0.009 - rand() * 0.019, side * (0.2 + 0.023 * rand()), 0, 0.77);
    }
  }
  for (let i = -143; i < 143; i++) {
    for (let k = 0; k < 64 * limit; k++) {
      const x = (i + rand() * 0.31) / 143;
      dot(x, -0.036 - rand() * 0.043, (rand() - 0.5) * 0.66, 1, 0.52);
    }
  }
  // An arcade with a second, deeper row of tapered piers. The deck disappears
  // during the departure, leaving the two thin rows of rails among the stars.
  for (let i = 0; i < 25900 * limit; i++) {
    const x = 2 * rand() - 1;
    const u = Math.abs((((x + 1) * 12) % 1) - 0.5) * 2;
    const z = rand() > 0.4 ? 0.31 : -0.31;
    const depth = 1 - Math.sqrt(Math.max(0, 1 - u * u * 1.1));
    const rib = i % 4 === 0;
    const y = 0.17 + depth * 1.42 + (u > 0.949 ? 4 * rand() : 0);
    const low = 0.11 + (rib ? 1 : rand() ** 1.6) * y;
    dot(x, -low, z + (rand() - 0.5) * 0.05, 2, (rib ? 0.81 : 0.59) * (1 - step(1.3, 5, low)));
  }
  return ink.points(pos, { tone: [4, tone] }, way, 0);
}

// Target, distance, yaw and elevation in locomotive units. A sharp change of
// scale feels like walking through the type and boarding the train. The
// optical centre moves off axis, keeping the entire opening available for text.
const beats = [0, 0.21, 0.53, 0.82, 1, 1.26, 1.54, 1.96, 2.306, 2.492, 2.71];
const track = course(beats, [
  [0.49, 0.48, 0.468, 0.51, 0.544, 0.573, 0.555, 0.621, 0.635, 0.695, 0.706],
  [0.726, 0.727, 0.69, 0.661, 0.667, 0.656, 0.635, 0.605, 0.601, 0.505, 0.47],
  [48, 36, 22, 13.4, 10.7, 9.05, 6.5, 4.65, 4.56, 8.63, 30],
  [0.018, 0.028, 0.081, 0.23, 0.312, 0.368, 0.53, 0.686, 0.835, 1.61, 2.32],
  [0.013, 0.027, 0.08, 0.139, 0.168, 0.151, 0.13, 0.114, 0.134, 0.574, 1.17],
  [6.7, 6.49, 5.57, 3.8, 3.4, 2.85, 1.95, 1.43, 1.05, 1.41, 5.7],
  [-0.018, 0, 0.045, 0.072, 0.064, 0.031, -0.01, -0.039, -0.061, -0.28, -1.142],
]);

export function createExpress(ink: Ink, compact: boolean) {
  const root = new Group();
  const camera = new PerspectiveCamera(38, 1, 0.04, 220);
  const train = createLocomotive(compact);
  const route = railway(ink, compact);
  const eye = new Vector3();
  root.add(route, train.root);
  return {
    root,
    camera,
    update(frame: Frame) {
      const { width, height, time, pointer } = frame;
      const t = frame.progress * 7;
      root.visible = t < 2.71;
      if (!root.visible) return;
      const a = width / height;
      const portrait = 1 - step(0.77, 1.35, a);
      const [x, y, view, yaw, rise, target, bank] = track(t) as unknown as [
        number,
        number,
        number,
        number,
        number,
        number,
        number,
      ];
      const close = step(1.02, 1.84, t) - step(2.21, 2.6, t);
      const zoom = step(0.45, 0.94, t) - step(1.45, 1.97, t);
      const offset = (Math.sin(time * 0.19 + 0.87) + Math.sin(time * 0.087)) * (1.15 - 0.99 * step(0.2, 1.57, t));
      eye.set(-target - offset + portrait * (1.22 * zoom + close * 0.87), 0.535 + 0.135 * close, 0);
      const distance =
        view *
        (1 +
          0.115 * (1 - step(1.11, 1.64, a)) * (1 - portrait) * (zoom + close) +
          portrait * (0.55 + 0.135 * zoom - 0.31 * close) +
          Math.max(0, 0.49 - a) * 1.59);
      const rotate = yaw + pointer.x * (0.025 + 0.08 * close) + portrait * (0.405 * close + 0.23 * zoom);
      const elevation = rise + pointer.y * (0.011 + 0.038 * close) + portrait * 0.11 * close;
      camera.position
        .set(Math.sin(rotate) * Math.cos(elevation), Math.sin(elevation), Math.cos(rotate) * Math.cos(elevation))
        .multiplyScalar(distance)
        .add(eye);
      camera.up.set(0, 1, 0);
      camera.lookAt(eye);
      camera.rotateZ(bank);
      const cx = x + portrait * (0.495 - x);
      const cy = y + portrait * ((0.673 - y) * step(0.22, 0.76, t) + 0.007);
      camera.setViewOffset(width, height, (0.5 - cx) * width, (0.5 - cy) * height, width, height);
      const travel = time * 1.46 + 14 * t;
      const detail = step(0.13, 1.45, t) - step(2.38, 2.73, t);
      ink.uniforms.stretch.value.set(travel, step(0.45, 1.18, t));
      train.update({
        time,
        travel,
        opacity: 1 - step(2.42, 2.72, t),
        dpr: frame.dpr,
        height,
        night: ink.uniforms.sky.value,
        detail,
      });
    },
    dispose: train.dispose,
  };
}
