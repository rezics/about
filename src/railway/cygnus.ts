import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, Points, ShaderMaterial, Vector2 } from 'three';
import type { Frame } from '../torii/types';
import { step } from '../torii/framing';
import { seedRandom } from './ink';

const { PI, abs, sin, cos, hypot } = Math;

// Coordinates in thousandths of the plate width, followed by the spread
// and colour of each star. Sadr is the origin for the four connecting rays.
const sadr = [0, 26, 57, 0.88] as const;
const deneb = [61, 263, 67, 0.7] as const;
const albireo = [-105, -301, 52, -1] as const;
const leftWing = [-427, 144, 48, 0.7] as const;
const rightWing = [415, -77, 45, 0.7] as const;

// Roots, bend of the shaft, tip and breadth of each primary. The wrist
// sits ahead of the elbow and the longest remiges curve back in flight.
type Pinion = [x: number, y: number, cx: number, cy: number, tipX: number, tipY: number, width: number];
const primaries: Pinion[] = [
  [295, -77, 370, -83, 432, -50, 11],
  [284, -70, 408, -79, 470, -17, 16],
  [272, -58, 410, -61, 485, 25, 18],
  [253, -48, 409, -39, 474, 73, 21],
  [238, -35, 394, -7, 450, 118, 24],
  [226, -21, 374, 10, 414, 158, 25],
  [213, -17, 346, 28, 376, 185, 25],
  [202, -5, 311, 46, 339, 198, 24],
  [190, 0, 276, 69, 304, 195, 24],
  [179, 2, 241, 76, 274, 181, 21],
];

// Transverse sections from the base of the tail to the mandible.
type Section = [y: number, left: number, right: number];
const contours: Section[] = [
  [197, 13, 74],
  [171, 1, 81],
  [125, -30, 87],
  [85, -48, 91],
  [54, -63, 85],
  [20, -69, 70],
  [-10, -68, 49],
  [-34, -62, 27],
  [-56, -49, 8],
  [-81, -39, -2],
  [-110, -27, 3],
  [-143, -12, 16],
  [-174, -7, 21],
  [-199, -14, 15],
  [-213, -24, 6],
  [-223, -37, 0],
  [-229, -51, -6],
  [-239, -66, -12],
  [-250, -71, -22],
  [-261, -67, -31],
  [-269, -58, -42],
  [-272, -54, -51],
];

function section(t: number): Section {
  const k = Math.min(contours.length - 2, Math.floor(t));
  const u = t - k;
  const a = contours[k - 1] ?? contours[0]!,
    b = contours[k]!;
  const c = contours[k + 1]!,
    d = contours[k + 2] ?? c;
  function sample(i: 0 | 1 | 2) {
    const m = (c[i] - a[i]) / 2,
      n = (d[i] - b[i]) / 2;
    const v = c[i] - b[i];
    return b[i] + u * (m + u * (3 * v - 2 * m - n + u * (n + m - 2 * v)));
  }
  return [sample(0), sample(1), sample(2)];
}

function* engrave(compact: boolean) {
  const random = seedRandom(14117);
  const noise = () => random() + random() - 1;
  const density = compact ? 0.383 : 0.8;
  const capacity = compact ? 23000 : 45000;
  const position = new Float32Array(capacity * 3);
  const ink = new Float32Array(capacity * 4);
  let count = 0,
    batch = 0;

  function fullBatch(limit: number) {
    if (count - batch < limit) return false;
    batch = count;
    return true;
  }

  // Positive tones range from steel blue to pearl. Negative ones pick out
  // the gold bill and the chart lines. A negative diameter gives a soft halo.
  function point(x: number, y: number, z: number, tone: number, light: number, size: number) {
    const i = 3 * count,
      k = 4 * count;
    position[i] = x / 1000;
    position[i + 1] = y / 1000;
    position[i + 2] = z / 1000;
    ink[k] = tone;
    ink[k + 1] = light;
    ink[k + 2] = size;
    ink[k + 3] = random();
    count++;
  }

  function stipple(x: number, y: number, z: number, tone: number, light: number, size: number) {
    const grit = random();
    point(x + 1.1 * noise(), y + 1.1 * noise(), z, tone, light * (0.52 + 0.78 * grit), size * (0.8 + 0.41 * grit));
  }

  // Work in the bird's own axes. The left wing is a little further
  // into the downstroke. The hand twists out of the plane at the wrist.
  function wing(u: number, v: number, z: number, tone: number, light: number, size: number) {
    const bend = step(113, 481, abs(u));
    const arch = 54 * sin(abs(u) * 0.008) - 0.3 * v;
    if (u < 0) {
      u -= 15 * bend;
      v -= (30 + 0.12 * v) * bend;
      v += 16 * sin(0.011 * u) * step(70, 250, abs(u));
    }
    stipple(0.969 * u + 0.247 * v, sadr[1] + 0.969 * v - 0.247 * u, z + arch + 0.1 * u, tone, light, size);
  }

  // Each stroke follows the convex vane of one feather. A second, finer
  // stroke picks out the quill. The short hatches lean towards the tip.
  function feather(side: number, quill: Pinion, z: number, light: number, round: number) {
    const [x, y, cx, cy, tx, ty, width] = quill;
    const length = hypot(tx - x, ty - y);
    // The short coverts on top catch light at their rounded tips.
    const covert = z > 10;
    const scale = density * length * (covert ? 0.86 : 0.95);
    const edge = Math.ceil(0.63 * scale),
      shaft = Math.ceil(0.5 * scale);
    const back = Math.ceil(0.33 * scale),
      barbs = Math.ceil(0.92 * scale);
    const total = edge + shaft + back + barbs;
    const stroke = (0.77 + random() * 0.38) * light;
    const gap = random() * PI;
    for (let i = 0; i < total; ++i) {
      const rim = i < edge;
      const spine = i >= edge && i < edge + shaft;
      const shade = i >= edge + shaft && i < edge + shaft + back;
      const j = i - edge - shaft - back;
      const vane = rim ? -1 : spine ? 0 : shade ? 1 : ((j % 7) + random()) / 3.5 - 1;
      let a;
      if (rim) a = (i + 0.7 * random()) / edge;
      else if (spine) a = (i - edge + random()) / shaft;
      else if (shade) a = (i - edge - shaft + random()) / back;
      else a = (7 * Math.floor(j / 7) + 0.69 * width * abs(vane) + random()) / (barbs + 0.69 * width);
      const t = covert ? 1 - 0.86 * (1 - a) ** 1.43 : 0.17 + 0.83 * a;
      const w = 1 - t;
      const u = w * w * x + 2 * t * w * cx + t * t * tx;
      const v = w * w * y + 2 * t * w * cy + t * t * ty;
      const dx = w * (cx - x) + t * (tx - cx);
      const dy = w * (cy - y) + t * (ty - cy);
      const r = width * sin(PI * t ** (1 + round)) ** (0.76 - 0.37 * round);
      const offset = (r * vane * (vane < 0 ? 0.77 : 0.92)) / hypot(dx, dy);
      const gleam = 0.5 + 0.5 * cos(8 * t + gap);
      const gloss = covert ? step(0.6, 0.94, t) : step(0.38, 0.72, t);
      const intensity = rim ? 0.87 : spine ? 0.64 : shade ? 0.58 * gloss : 0.41 + 0.16 * abs(vane);
      const power = intensity * (0.21 + 0.79 * gloss) * (0.63 + 0.57 * gleam);
      const tone = (rim ? 0.74 : spine ? 0.66 : 0.21) + 0.3 * gleam;
      wing(
        side * (u - dy * offset),
        v + dx * offset,
        z + r * (1 - vane * vane),
        tone,
        power * stroke,
        rim ? 2.58 : spine ? 2.21 : 2.39,
      );
    }
  }

  for (const side of [-1, 1]) {
    for (const quill of primaries) {
      if (fullBatch(540)) yield;
      feather(side, quill, -4, 1.22, 0.13);
    }
    for (let i = 0; i < 9; ++i) {
      if (fullBatch(610)) yield;
      const a = i / 8;
      const x = 165 - 110 * a;
      feather(
        side,
        [x, 4, x + 53 - 41 * a, 78, 246 - 185 * a, 173 - 23 * sin(PI * a) - 17 * a + 8 * noise(), 17],
        1,
        1.01,
        0.79,
      );
    }

    // Two rows of overlapping coverts, then the down along the leading edge.
    for (let row = 0; row < 2; ++row) {
      const n = row ? 15 : 13;
      for (let i = 0; i < n; ++i) {
        if (fullBatch(630)) yield;
        const t = i / (n - 1);
        const x = 46 + 238 * t,
          y = -49 + 24 * sin(5 * t) - 10 * t;
        const dx = (row ? 84 : 113) * t ** 1.7 + 6 * noise();
        const dy = (row ? 75 : 143) * (1 - 0.46 * t ** 2) + 6 * noise();
        feather(
          side,
          [x, y, x + 20 + 0.77 * dx, y + 0.25 * dy, x + dx, y + dy, row ? 13 : 19],
          24 + row * 17,
          row ? 0.8 : 0.98,
          0.91,
        );
      }
    }
    const n = Math.round(1510 * density);
    for (let i = 0; i < n; ++i) {
      if (fullBatch(760)) yield;
      const t = i / n,
        u = random() ** 1.91;
      const x = 30 + 284 * t;
      const y = -58 + 37 * sin(4.8 * t) + 9 * t;
      const h = 19 + 33 * sin(PI * t) ** 0.74;
      wing(side * (x + 14 * u), y + h * u, 51 + 8 * u, 1 - u, (1.09 - 0.93 * u) * step(1, 0.88, t), 2.52 - 0.45 * u);
    }
  }

  // Broad scapulars overlap the shoulder and tail.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; ++i) {
      if (fullBatch(570)) yield;
      feather(
        side,
        [28 + 5 * i, -5 + 26 * i, 87 - 11 * i, 122 + 16 * i, 58 - 12 * i, 158 + 11 * i, 17],
        46,
        0.75,
        0.55,
      );
    }
  }

  // Tail fan.
  for (let i = -4; i <= 4; ++i) {
    if (fullBatch(650)) yield;
    const a = i / 4;
    feather(1, [a * 27, 82, a * 41, 174, a * 55, 247 - 45 * a * a, 11], 7, 1.1, 0.48);
  }

  // Following longitudes round the breast and the S of the neck leaves a
  // strip of undisturbed blue beneath the jaw and the black mask of the eye.
  const n = Math.round(41 * density);
  for (let row = 0; row < n; ++row) {
    if (fullBatch(640)) yield;
    const u = row / (n - 1);
    const border = row === 0 || row === n - 1;
    const stroke = border ? 1.15 : 0.39 + 0.56 * random();
    for (let i = 0; i < 228; ++i) {
      const t = ((contours.length - 1) * (i + random())) / 228;
      const [y, left, right] = section(t);
      const latitude = u + sin(PI * u) * (0.017 * noise() + 0.07 * sin(t * 1.2 + u * 7));
      const x = left + latitude * (right - left);
      const eye = hypot(x + 56, y + 246);
      if (eye < 6 || (y < -244 && x < -54 + 0.3 * (y + 245) && !border)) continue;
      const face = step(-211, -232, y);
      const round = sin(PI * latitude);
      const glint = 0.5 + 0.5 * cos(6.3 * u - 0.7 + sin(t * 0.65));
      const lit = border ? 1 : (0.43 + glint * 0.56) * (0.8 + 0.24 * sin(2 * t + 8 * u));
      const power =
        stroke * lit * (1 - 0.5 * face - 0.21 * step(11, 14, t)) * step(0, 2, t) * (1 + 0.33 * step(10, 6, t));
      stipple(x, y, 27 + 0.54 * (right - left) * round, lit, power, border ? 2.79 : 2.39);
    }
  }

  // The two edges of the bill converge at Albireo. Leave the nostril
  // and the seam of the mandibles open to the sky.
  for (let i = 0; i < 580 * density; ++i) {
    if (fullBatch(730)) yield;
    const t = random(),
      u = i % 4 < 2 ? i % 2 : random();
    const x = -69 + (albireo[0] + 69) * t + 14 * u * (1 - t);
    const y = -254 + (albireo[1] + 254) * t - (13 * (1 - t) + 4 * sin(PI * t)) * u;
    if (hypot(x + 73, y + 268) < 2.3 || abs(u - 0.77) < 0.15) continue;
    stipple(x, y, 32, -1, (0.93 - 0.55 * u) * (1 - t * 0.52), 2.12);
  }
  for (let i = 0; i < 34 * density; ++i) {
    const a = (i / (34 * density)) * PI * 2;
    point(-56 + 4 * cos(a), -246 + 4 * sin(a), 46, -1, 0.32 + 0.3 * sin(a), 1.9);
  }
  point(-57, -245, 46, 1, 1, 2.9);

  const plumage = count;
  for (let i = 0; i < 1610 * density; ++i) {
    if (fullBatch(730)) yield;
    const k = 3 * Math.floor(random() * plumage);
    const spread = 4 + 80 * random() ** 2;
    const x = position[k]! * 1000 + noise() * spread;
    const y = position[k + 1]! * 1000 + noise() * spread;
    if (abs(x) > 493 || abs(y) > 330) continue;
    const z = position[k + 2]! * 1000 + 130 * noise();
    const r = random();
    point(x, y, z, random() < 0.11 ? -1 : random(), 0.16 + 0.72 * r, r > 0.981 ? 15 : 1.28 + 2.3 * r);
    if (i % 6 === 0) point(x, y, z, 0.25, 0.045, -99);
  }

  // The cross is registered to the plate, independent of the bird's motion.
  function star(x: number, y: number, size: number, tone: number) {
    point(x, y, 0, tone, 0.45, -2.25 * size);
    point(x, y, 0, tone, 1.5, size);
    point(x, y, 0, 1, 1.4, size * 0.1);
  }
  for (const [x, y, size, tone] of [deneb, albireo, leftWing, rightWing]) {
    yield;
    const n = Math.ceil(1.16 * hypot(x, y - sadr[1]));
    for (let i = 0; i < n; ++i) {
      const t = i / n;
      point(x * t, sadr[1] + (y - sadr[1]) * t, 0, -2, 0.59, 1.64);
    }
    star(x, y, size, tone);
  }
  star(...sadr);
  star(-116, -295, 18, 0.05);
  star(-56, -148, 21, 0.57);

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(position.subarray(0, count * 3), 3));
  geometry.setAttribute('ink', new BufferAttribute(ink.subarray(0, count * 4), 4));
  return geometry;
}

const vertexShader = /* glsl */ `
  uniform vec2 center, span, incline;
  uniform float time, opacity, size, grain;
  attribute vec4 ink;
  varying vec4 color;
  varying float brush;
  void main() {
    vec2 p=position.xy;
    bool fixedPoint=position.z == 0.;
    float attenuation=1.;
    if (!fixedPoint) {
      p+=incline*position.z;
      float sweep=smoothstep(.08,.5,abs(p.x));
      p.y+=.0037*sweep*sin(time*1.12-5.*abs(p.x)+p.y*3.);
      p.x+=.0012*sweep*cos(time*1.12+5.*p.y);
      // Keep a hairline of clear sky either side of each fixed ray.
      float y=p.y-SADR_Y;
      float h=y-p.x*(p.x<0. ? LEFT_SLOPE : RIGHT_SLOPE);
      float v=p.x-y*(y>0. ? DENEB_SLOPE : ALBIREO_SLOPE);
      attenuation=.28+.72*smoothstep(.0007,.006,min(abs(h),abs(v)));
    }
    gl_Position=vec4(center+p*span,0.,1.);
    brush=ink.z<0. ? -1. : step(7.,ink.z);
    vec3 tint=mix(vec3(.3,.61,.98),vec3(1.,.996,.98),clamp(ink.x,0.,1.));
    if (ink.x<0.) tint=ink.x< -1.5 ? vec3(.96,.84,.61) : vec3(1.,.57,.18);
    float width=abs(ink.z)*size;
    float pulse=.93+.12*sin(time*1.48+ink.w*43.);
    if (brush>.5) pulse=.96+.21*sin(time*1.87+ink.w*63.);
    if (brush==0. && !fixedPoint) width*=grain;
    gl_PointSize=max(1.76,width);
    float aa=width/gl_PointSize;
    color=vec4(tint,opacity*ink.y*pulse*aa*aa*attenuation);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec4 color;
  varying float brush;
  void main() {
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float r=dot(p,p);
    float a=1.-smoothstep(.04,.96,r);
    if (brush<-.5) a=exp(-4.3*r)*max(0.,1.-r);
    if (brush>.5) {
      float ray=exp(-55.*min(p.x,p.y))*max(0.,1.-r);
      a=exp(-91.*r)+.21*exp(-10.*r)+.84*ray;
    }
    gl_FragColor=vec4(color.rgb,color.a*a);
  }
`;

export function* createCygnus(compact = false) {
  const root = new Group();
  const uniforms = {
    center: { value: new Vector2() },
    span: { value: new Vector2() },
    incline: { value: new Vector2() },
    size: { value: 1 },
    grain: { value: compact ? 1.76 : 1.21 },
    opacity: { value: 1 },
    time: { value: 0 },
  };
  const geometry = yield* engrave(compact);
  const material = new ShaderMaterial({
    defines: {
      SADR_Y: sadr[1] / 1000,
      LEFT_SLOPE: (leftWing[1] - sadr[1]) / leftWing[0],
      RIGHT_SLOPE: (rightWing[1] - sadr[1]) / rightWing[0],
      DENEB_SLOPE: deneb[0] / (deneb[1] - sadr[1]),
      ALBIREO_SLOPE: albireo[0] / (albireo[1] - sadr[1]),
    },
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const swan = new Points(geometry, material);
  swan.frustumCulled = false;
  root.add(swan);
  return {
    root,
    update(frame: Frame, opacity: number, progress: number) {
      const { width, height, time, dpr, pointer } = frame;
      const span = root.scale.x;
      swan.visible = opacity > 0;
      uniforms.center.value.set((2 * root.position.x) / width - 1, 1 - (2 * root.position.y) / height);
      uniforms.span.value.set((2 * span) / width, (2 * span) / height);
      uniforms.incline.value.set((progress - 0.5) * 0.12 + pointer.x * 0.025, pointer.y * 0.02);
      uniforms.size.value = (dpr * span) / 1000;
      uniforms.time.value = time;
      uniforms.opacity.value = opacity;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
