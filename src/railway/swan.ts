import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  PerspectiveCamera,
  Points,
  ShaderMaterial,
  Vector3,
} from 'three';
import { portrait, step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom } from './ink';

const { PI, abs, sin, cos, hypot, min, max, ceil } = Math;

// Local axes run out along the wings, back to Deneb and up through the back.
// A wing spans about 500 units from the shoulder to the tip of its longest quill.
const albireo = new Vector3(-79, -402, -35);
const sadr = new Vector3(0, 0, 66);
const deneb = new Vector3(0, 266, 10);
const left = new Vector3(-447, 12, 64);
const right = new Vector3(422, 17, 29);

// Shaft from its root through the bend to the tip, then vane width.
type Quill = [x: number, y: number, cx: number, cy: number, tipX: number, tipY: number, width: number];
const primaries: Quill[] = [
  [292, -96, 388, -142, 457, -108, 13],
  [283, -86, 435, -140, 515, -56, 16],
  [266, -72, 473, -110, 541, -3, 19],
  [252, -55, 472, -84, 526, 67, 22],
  [239, -44, 466, -42, 499, 128, 23],
  [226, -30, 451, -14, 451, 183, 25],
  [214, -17, 407, 3, 399, 214, 26],
  [201, -7, 355, 29, 358, 220, 26],
  [190, -1, 314, 58, 319, 217, 24],
  [179, 3, 264, 79, 282, 198, 22],
];

// Centre, breadth and depth along the spine from the rump to the brow.
type Ring = [x: number, y: number, z: number, width: number, height: number];
const spine: Ring[] = [
  [0, 220, 4, 10, 11],
  [0, 169, 6, 42, 37],
  [0, 116, 4, 65, 53],
  [0, 62, 2, 81, 61],
  [0, 0, -2, 76, 67],
  [-4, -46, -11, 60, 52],
  [-12, -80, -22, 36, 34],
  [-15, -116, -33, 24, 23],
  [-2, -157, -41, 19, 18],
  [28, -201, -36, 17, 16],
  [44, -240, -20, 16, 16],
  [32, -274, -8, 16, 16],
  [10, -296, 0, 16, 16],
  [-8, -308, 1, 19, 20],
  [-23, -320, 1, 25, 24],
  [-35, -333, -3, 24, 22],
  [-43, -345, -8, 15, 14],
  [-46, -349, -10, 10, 9],
];

function* plumage(compact: boolean) {
  const random = seedRandom(6128);
  const noise = () => random() + random() - 1;
  const density = compact ? 0.337 : 0.835;
  const capacity = compact ? 60_000 : 140_000;
  const position = new Float32Array(3 * capacity);
  const grain = new Float32Array(4 * capacity);
  const surface = new Int8Array(4 * capacity);
  let count = 0;

  // Grain stores tint, light, diameter (negative for a halo) and a seed.
  // The fourth surface component identifies flight feathers (+1), fixed
  // chart marks (-1), and the body (0). Only the body uses a closed surface.
  function point(
    x: number,
    y: number,
    z: number,
    shade: number,
    light: number,
    size: number,
    part = 0,
    normal?: Vector3,
  ) {
    const i = 3 * count,
      k = 4 * count;
    position[i] = x;
    position[i + 1] = y;
    position[i + 2] = z;
    grain[k] = shade;
    grain[k + 1] = light;
    grain[k + 2] = size;
    grain[k + 3] = random();
    if (normal) {
      surface[k] = normal.x * 127;
      surface[k + 1] = normal.y * 127;
      surface[k + 2] = normal.z * 127;
    }
    surface[k + 3] = part * 127;
    count++;
  }

  function speck(
    x: number,
    y: number,
    z: number,
    shade: number,
    light: number,
    size: number,
    part: number,
    normal?: Vector3,
  ) {
    const glint = random();
    point(
      x + noise(),
      y + noise(),
      z + noise(),
      shade,
      light * (0.42 + 0.97 * glint),
      size * (0.68 + 0.58 * glint),
      part,
      normal,
    );
  }

  // Camber peaks above the wrist. The two hands are a little out of
  // phase, and the trailing edge turns down and away from the leading edge.
  function wing(side: number, x: number, y: number, z: number, shade: number, light: number, size: number) {
    const wrist = step(100, 500, x);
    const arch = 106 * sin((x - 18) * 0.0062) - (0.17 - 0.08 * wrist) * y - side * 21 * wrist;
    const twist = 4.7 * sin((x - 256) * 0.021 + y * 0.009) * wrist;
    speck(side * x, y - side * wrist * 9 + twist, z + arch + twist * 1.4, shade, light, size, 1);
  }

  // Each vane is a convex strip swept perpendicular to a curved shaft.
  // Sample the two edges, the rachis and short, oblique groups of barbs.
  function plume(side: number, quill: Quill, z: number, power: number, round: number, tail = false) {
    const [x, y, cx, cy, tx, ty, width] = quill;
    const length = hypot(tx - x, ty - y);
    const covert = round > 0.8;
    const scale = length * density * (covert ? 0.7 : 1);
    const edge = ceil(1.06 * scale),
      shaft = ceil(0.81 * scale),
      back = ceil(0.56 * scale),
      barbs = ceil(4.25 * scale);
    const stroke = power * (0.81 + random() * 0.36);
    const phase = random() * PI * 2;
    for (let i = 0; i < edge + shaft + back + barbs; i++) {
      const j = i - edge - shaft - back;
      const rim = i < edge,
        core = !rim && i < edge + shaft;
      const u = rim ? -1 : core ? 0 : j < 0 ? 1 : ((j % 11) + random()) / 5.5 - 1;
      let a;
      if (rim) a = (i + random()) / edge;
      else if (core) a = (i - edge + random()) / shaft;
      else if (j < 0) a = 1 + (j + random()) / back;
      else a = (11 * Math.floor(j / 11) + abs(u) * width * 3 + random()) / (barbs + 3 * width);
      const t = covert ? 0.08 + 0.92 * (1 - (1 - a) ** 1.32) : 0.09 + 0.91 * a;
      const w = 1 - t;
      const dx = w * (cx - x) + t * (tx - cx),
        dy = w * (cy - y) + t * (ty - cy);
      const r = width * sin(PI * t ** (1.11 + 0.89 * round)) ** (0.63 - 0.29 * round);
      const distance = (u * r * (u < 0 ? 0.77 : 0.96)) / hypot(dx, dy);
      const px = w * w * x + 2 * w * t * cx + t * t * tx - dy * distance;
      const py = w * w * y + 2 * w * t * cy + t * t * ty + dx * distance;
      const pz = z + r * (0.55 - 0.59 * u * u + 0.28 * u) + 5 * sin(PI * t);
      const sheen = 0.5 + 0.5 * sin(8 * t + phase + u);
      const tip = covert ? step(0.51, 0.96, t) : step(0.19, 0.65, t);
      const sun = rim ? 0.93 : core ? 0.81 : j < 0 ? 0.39 : 0.3 + 0.12 * abs(u);
      const lit = covert ? 0.66 + tip * 0.53 : 0.69 + 0.59 * step(158, 310, length);
      const shade = (rim ? 0.74 : core ? 0.58 : 0.09) + 0.34 * sheen;
      const light = stroke * sun * lit * (0.11 + 0.89 * tip) * (0.56 + 0.74 * sheen);
      const size = rim ? 2.19 : core ? 1.88 : 2.05;
      if (tail) speck(side * px, py, pz, shade, light, size, 0);
      else wing(side, px, py, pz, shade, light, size);
    }
  }

  for (const side of [-1, 1]) {
    for (const quill of primaries) {
      yield;
      plume(side, quill, -7, 1.12, 0.13);
    }
    for (let i = 0; i < 10; i++) {
      yield;
      const u = i / 9,
        x = 163 - 102 * u;
      plume(
        side,
        [x, 4, x + 55 - 38 * u, 84, 249 - 180 * u, 184 - 27 * sin(PI * u) - 8 * u + noise() * 6, 17],
        -2,
        1,
        0.64,
      );
    }

    // Overlapping rows of coverts get progressively shorter towards the
    // leading edge. Where the wrist folds they follow the hand outwards.
    for (let row = 0; row < 3; row++) {
      const n = 13 + row * 4;
      for (let i = 0; i < n; i++) {
        if (i % 2 === 0) yield;
        const t = i / (n - 1);
        const x = 40 + 258 * t;
        const y = -64 + 39 * sin(5.1 * t) - 5 * t;
        const dx = (123 - 31 * row) * t ** 1.65 + noise() * 7;
        const dy = (155 - 41 * row) * (1 - 0.58 * t * t) + noise() * 9;
        const r = 16 - row * 3;
        plume(
          side,
          [x, y, x + 17 + 0.78 * dx, y + 0.23 * dy, x + dx, y + dy, r],
          18 + row * 13,
          0.92 - row * 0.08,
          0.94,
        );
      }
    }
    for (let i = 0; i < 4150 * density; i++) {
      if (i % 800 === 0) yield;
      const t = i / (4150 * density),
        u = random() ** 1.97;
      const x = 30 + 340 * t;
      const y = -74 + 42 * sin(t * 5.53) - 5 * t;
      const h = 18 + 37 * sin(PI * t) ** 0.8;
      wing(
        side,
        x + u * 15,
        y + h * u,
        26 + 28 * sin(u * 1.7),
        1 - u,
        (0.98 - 0.88 * u) * step(1, 0.79, t) * step(0.03, 0.21, t),
        2.1 - 0.4 * u,
      );
    }
  }

  for (let i = -5; i <= 5; i++) {
    yield;
    const a = i / 5;
    plume(1, [a * 28, 111, a * 53, 177, a * 64, 266 - 53 * a * a, 12], 8, 1.04, 0.52, true);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      yield;
      const a = i / 4;
      plume(
        side,
        [28, 6 + 65 * a, 98 - 51 * a, 97 + 36 * a, 72 - 57 * a, 165 + 39 * a, 18],
        45 + 9 * a,
        0.73,
        0.67,
        true,
      );
    }
  }

  // Sweep an elliptical cross-section normal to the spine. Keep the grain
  // following the neck as the head turns to show the side of its mask.
  const tangent = new Vector3(),
    lateral = new Vector3(),
    crown = new Vector3();
  const p = new Vector3(),
    normal = new Vector3();
  function onSpine(t: number, theta: number) {
    const i = min(spine.length - 2, Math.floor(t));
    const a = spine[i - 1] ?? spine[0]!,
      b = spine[i]!;
    const c = spine[i + 1]!,
      d = spine[i + 2] ?? c;
    const u = t - i;
    // The tangent is the derivative of the same Catmull-Rom spline.
    function sample(k: 0 | 1 | 2 | 3 | 4) {
      const v = c[k] - b[k],
        m = (c[k] - a[k]) * 0.5,
        n = (d[k] - b[k]) * 0.5;
      const quadratic = 3 * v - 2 * m - n,
        cubic = m + n - 2 * v;
      if (k < 3) tangent.setComponent(k, m + u * (2 * quadratic + 3 * u * cubic));
      return b[k] + u * (m + u * (quadratic + u * cubic));
    }
    p.set(sample(0), sample(1), sample(2));
    tangent.normalize();
    lateral.set(-tangent.y, tangent.x, 0).normalize();
    crown.crossVectors(tangent, lateral);
    const across = sin(theta),
      up = cos(theta);
    p.addScaledVector(lateral, sample(3) * across).addScaledVector(crown, sample(4) * up);
    normal.copy(lateral).multiplyScalar(across).addScaledVector(crown, up);
  }

  const rows = compact ? 36 : 76;
  for (let row = 0; row < rows; row++) {
    if (row % 3 === 0) yield;
    const a = (2 * PI * row) / rows - PI,
      power = 0.49 + 0.51 * random();
    for (let j = 0; j < 283; j++) {
      const t = ((spine.length - 1) * (j + random())) / 283;
      const theta = a + 0.17 * sin(t * 0.8 + a * 3) + noise() * (compact ? 0.167 : 0.084);
      if (abs(theta) > 2.27 && t > 2 && t < 12) continue;
      const eye = abs(theta - 0.58);
      const mask = hypot((t - 14.85) * 18, (eye - 1.17) * 24);
      if (mask < 8 || (t > 14.76 && t > 16.5 - 1.55 * eye && eye < 1.63)) continue;
      onSpine(t, theta);
      const throat = step(4, 7, t) * step(16, 13, t);
      const gloss = 0.5 + 0.5 * sin(theta * 6 + t * 1.5);
      const tone = 0.38 + 0.43 * gloss;
      const shoulder = step(1, 3, t) * step(6, 4, t) * abs(sin(theta));
      const light =
        (0.7 + 0.41 * gloss) *
        power *
        (1.4 - 0.46 * throat - 0.84 * step(12, 15, t) - 0.73 * shoulder) *
        step(0.2, 2.7, t);
      speck(p.x, p.y, p.z, tone, light, compact ? 2.25 : 2.4, 0, normal);
    }
  }
  for (const side of [-1, 1]) {
    const n = ceil(43 * density);
    for (let j = 0; j < n; j++) {
      const a = (j * 2 * PI) / n;
      onSpine(14.85 + 0.23 * sin(a), 0.58 + side * (1.17 + 0.17 * cos(a)));
      point(p.x, p.y, p.z, -1, 0.51 + 0.39 * sin(a), 2.15, 0, normal);
    }
    onSpine(14.79, 0.58 + side * 1.11);
    point(p.x, p.y, p.z, 1, 1.43, 3.28, 0, normal);
  }

  // The slightly downcurved bill is hollow along the line of the mandible.
  yield;
  const base = new Vector3(-43, -349, -9);
  for (let i = 0; i < 1140 * density; i++) {
    const t = random();
    const theta = random() * PI * 2;
    const u = cos(theta),
      v = sin(theta);
    if (abs(u + 0.33) < 0.18 || hypot((t - 0.4) * 50, (u - 0.47) * 16) < 2.3) continue;
    const r = (11 - 1.9 * sin(PI * t)) * (1 - t) ** 0.29;
    p.lerpVectors(base, albireo, t);
    p.x += v * r * 0.84;
    p.y -= v * r * 0.54;
    p.z += r * u * 0.79 - 4 * sin(PI * t);
    speck(p.x, p.y, p.z, -1, 0.19 + 0.42 * abs(v), 1.86, 0);
  }

  // Loose grains and low-energy halos borrow their positions from the
  // feather surfaces, so they travel with the stroke of the wing.
  const bird = count;
  for (let i = 0; i < 3800 * density; i++) {
    if (i % 600 === 0) yield;
    const k = Math.floor(random() * bird),
      j = k * 3;
    const spread = 4 + 87 * random() ** 2;
    const x = position[j]! + spread * noise(),
      y = position[j + 1]! + spread * noise(),
      z = position[j + 2]! + spread * noise() * 1.8;
    const r = random();
    const part = surface[k * 4 + 3]! / 127;
    point(x, y, z, random() < 0.087 ? -1 : random(), 0.16 + 0.75 * r, r > 0.983 ? 17 : 1.4 + 1.85 * r, part);
    if (i % 6 === 0) point(x, y, z, 0.08, 0.051, -(45 + 73 * random()), part);
  }

  function star(at: Vector3, size: number, tone: number) {
    point(at.x, at.y, at.z, tone, 0.39, -2.4 * size, -1);
    point(at.x, at.y, at.z, tone, 1.48, size, -1);
    point(at.x, at.y, at.z, 1, 1.35, size * 0.1, -1);
  }
  star(sadr, 73, 0.93);
  for (const end of [deneb, albireo, left, right]) {
    yield;
    const n = ceil(1.52 * end.distanceTo(sadr));
    for (let i = 0; i < n; i++) {
      p.lerpVectors(sadr, end, i / n);
      point(p.x, p.y, p.z, -2, 0.67, 1.55, -1);
    }
    star(end, end === albireo ? 51 : end === deneb ? 69 : 57, end === albireo ? -1 : 0.65);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(position.subarray(0, 3 * count), 3));
  geometry.setAttribute('grain', new BufferAttribute(grain.subarray(0, 4 * count), 4));
  geometry.setAttribute('surface', new BufferAttribute(surface.subarray(0, 4 * count), 4, true));
  return geometry;
}

const vertexShader = /* glsl */ `
  uniform float time, focal, gain, lift, scatter, mapLight, opacity;
  uniform vec3 origin, north, south, east, west;
  uniform float cut, distanceToBird, focus;
  attribute vec4 grain, surface;
  varying vec4 tint;
  varying float brush;
  float distanceToRay(vec2 p,vec3 ray) {
    float d=dot(p,ray.xy);
    return abs(p.x*ray.y-p.y*ray.x) + max(0.,max(-d,d-ray.z));
  }
  void main() {
    vec3 p = position;
    float seed = grain.w;
    bool chart = surface.w < -.5;
    float energy = grain.y;
    if(surface.w>.5) {
      float span = smoothstep(43.,474.,abs(p.x));
      float beat = lift + .035*sin(time*.84 - 1.8*span + .003*p.y);
      float a = sign(p.x)*beat*smoothstep(30.,245.,abs(p.x));
      p.xz = mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
      p.y += span*5.*sin(.84*time-3.*span);
    }
    // Release the outermost barbs first. The phase is reversible and
    // each particle has the same trajectory on subsequent passes.
    if(!chart && scatter>0.) {
      float breeze = smoothstep(.0,1.,scatter*(.74+.4*seed+.00096*abs(p.x)));
      vec3 dust = fract(vec3(117.4,1251.2,498.7)*seed)-.5;
      p += breeze*(dust*vec3(154.,171.,180.) + vec3(p.x*.21,139.,64.));
      energy *= 1.-.92*breeze;
    }
    vec4 eye = modelViewMatrix*vec4(p,1.);
    gl_Position = projectionMatrix*eye;
    if(dot(surface.xyz,surface.xyz)>.1) {
      float face = dot(normalMatrix*surface.xyz,normalize(-eye.xyz));
      float edge = 1.-smoothstep(-.04,.51,face);
      energy *= smoothstep(-.31,.04,face) * (.68+1.16*edge);
    }
    // Let a fine strip of sky show on either side of each chart ray.
    if(!chart && mapLight>.0) {
      vec2 q = (gl_Position.xy/gl_Position.w-origin.xy)*vec2(origin.z,1.);
      float v = min(distanceToRay(q,north),distanceToRay(q,south));
      float u = min(distanceToRay(q,east),distanceToRay(q,west));
      energy *= 1.-mapLight*.94*(1.-smoothstep(.0007*cut,.012*cut,min(u,v)));
    }
    float depth = clamp((distanceToBird+eye.z)*.003,-1.,1.);
    float shade = grain.x;
    if(!chart && shade>=0.) shade = max(0.,shade + .24*depth);
    vec3 color = mix(vec3(.15,.46,1.),vec3(1.,.995,.955),clamp(shade,0.,1.));
    if(shade<0.) color = shade< -1.5 ? vec3(1.,.86,.57) : vec3(1.,.54,.17);
    brush = grain.z<0. ? -1. : step(7.,grain.z);
    float scale = min(5.,focal/max(1.,-eye.z));
    float size = abs(grain.z)*scale;
    if(brush==0. && !chart) size *= gain;
    // Shallow focus only where the lens skims the nearer wing.
    if(brush==0. && focus>0.) {
      float blur = focus*smoothstep(33.,201.,abs(distanceToBird+eye.z));
      energy /= 1.+4.*blur;
      size *= 1.+blur;
    }
    gl_PointSize = clamp(size,1.72,158.);
    float aa = min(1.,size/gl_PointSize);
    float twinkle = .96+.14*sin(1.46*time+seed*63.);
    if(chart) {
      energy *= mapLight*(1.+1.28*scatter);
      if(shade< -1.5) energy *= clamp(.54/scale,1.,2.);
    }
    tint = vec4(color, energy*twinkle*opacity*aa*aa);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec4 tint;
  varying float brush;
  void main() {
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float r=dot(p,p);
    float a=1.-smoothstep(.02,.95,r);
    if(brush<-.5) a=exp(-4.3*r)*max(0.,1.-r);
    if(brush>.5) {
      float ray=exp(-58.*min(p.x,p.y))*max(0.,1.-r);
      a=exp(-85.*r)+.18*exp(-10.*r)+.81*ray;
    }
    gl_FragColor=vec4(tint.rgb,tint.a*a);
  }
`;

export function* createSwan(compact: boolean) {
  const root = new Group();
  const camera = new PerspectiveCamera(38, 1, 2, 12_000);
  const target = new Vector3();
  const beak = new Vector3();
  const geometry = yield* plumage(compact);
  const uniforms = {
    time: { value: 0 },
    origin: { value: new Vector3() },
    north: { value: new Vector3() },
    south: { value: new Vector3() },
    east: { value: new Vector3() },
    west: { value: new Vector3() },
    cut: { value: 0 },
    focal: { value: 1 },
    distanceToBird: { value: 1 },
    focus: { value: 0 },
    gain: { value: compact ? 1.68 : 1.09 },
    lift: { value: 0 },
    scatter: { value: 0 },
    mapLight: { value: 0 },
    opacity: { value: 1 },
  };
  // Each projected ray stores a unit direction and length in units of
  // screen height. The spare component of the origin holds the aspect.
  function ray(end: Vector3, direction: Vector3) {
    const origin = uniforms.origin.value;
    direction.copy(end).project(camera);
    const x = (direction.x - origin.x) * origin.z,
      y = direction.y - origin.y;
    const length = max(0.0001, hypot(x, y));
    direction.set(x / length, y / length, length);
  }
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const bird = new Points(geometry, material);
  bird.frustumCulled = false;
  root.add(bird);
  const lens = 0.5 / Math.tan((camera.fov * PI) / 360);
  return {
    root,
    camera,
    update(frame: Frame, phase: number, opacity: number) {
      const { width, height, dpr, time, pointer } = frame;
      // Follow a primary feather, pull back for a banked silhouette, then
      // rise to an overhead view as only the five chart stars remain.
      const tall = portrait(width / height);
      const approach = step(-0.12, -0.76, phase);
      const climb = step(0.09, 0.47, phase);
      const span = tall ? min(width * 0.934, height * 0.56) : min(width * 0.534, height * 0.932);
      const distance = ((height * lens * 1000) / span) * (1 - (tall ? 0.8 : 0.88) * approach + 0.33 * climb);
      const sway = sin(time * 0.43) * 0.008;
      camera.rotation.set(
        0.405 + 0.475 * approach - 0.375 * climb + pointer.y * 0.062 + sway,
        -0.196 - 0.264 * approach + 0.166 * climb + pointer.x * 0.079,
        (tall ? 0.267 : 0.252) + 0.408 * approach + 0.012 * climb + sway,
        'YXZ',
      );
      const graze = step(-0.2, -0.69, phase);
      target.set(-438 * graze, -42 + 89 * graze, 96 * graze);
      camera.position.set(0, 0, distance).applyQuaternion(camera.quaternion).add(target);
      const cx = (tall ? -0.009 : -0.216 + 0.033 * approach) * (1 - 0.55 * climb);
      const cy = tall ? -0.116 - 0.082 * approach + 0.024 * climb : 0.107 * (1 - approach) + 0.104 * climb;
      camera.setViewOffset(width, height, width * cx, height * cy, width, height);
      camera.updateMatrixWorld();
      uniforms.time.value = time;
      uniforms.focal.value = dpr * height * lens;
      uniforms.distanceToBird.value = distance;
      uniforms.focus.value = step(-0.38, -0.64, phase);
      uniforms.lift.value = 0.11 * approach - 0.045 * climb;
      uniforms.scatter.value = step(0.223, 0.53, phase);
      uniforms.mapLight.value = 0.84 * step(-0.29, -0.09, phase) + 0.16 * step(0.09, 0.24, phase);
      if (uniforms.mapLight.value > 0) {
        uniforms.origin.value.copy(sadr).project(camera).z = width / height;
        ray(deneb, uniforms.north.value);
        ray(albireo, uniforms.south.value);
        ray(right, uniforms.east.value);
        ray(left, uniforms.west.value);
        uniforms.cut.value = max(span, 495 / dpr) / height;
      }
      uniforms.opacity.value = opacity;
      bird.visible = opacity > 0;
      beak.copy(albireo).project(camera);
      return { x: max(0, min(1, 0.5 + 0.5 * beak.x)), y: max(0, min(1, 0.5 - 0.5 * beak.y)) };
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
