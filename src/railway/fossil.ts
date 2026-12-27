import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, Points, ShaderMaterial, Vector2 } from 'three';
import type { Frame } from '../torii/types';
import { step } from '../torii/framing';
import { seedRandom } from './ink';

type Knot = [number, number, number];
const { abs, sin, cos, PI } = Math;

// The third sample is the radius along a horn, relief on the smaller bones.
function section(path: Knot[], t: number, slope?: Knot): Knot {
  const p = Math.min(1, Math.max(0, t)) * (path.length - 1);
  const i = Math.min(path.length - 2, Math.floor(p));
  const a = path[i - 1] ?? path[0]!;
  const b = path[i]!;
  const c = path[i + 1]!;
  const d = path[i + 2] ?? c;
  const u = p - i;
  function value(k: 0 | 1 | 2) {
    const m = (c[k] - a[k]) / 2;
    const n = (d[k] - b[k]) / 2;
    const q = 3 * (c[k] - b[k]) - 2 * m - n;
    const r = 2 * (b[k] - c[k]) + m + n;
    if (slope) slope[k] = m + u * (2 * q + u * 3 * r);
    return b[k] + u * (m + u * (q + u * r));
  }
  return [value(0), value(1), value(2)];
}

const horn: Knot[] = [
  [92, -119, 56],
  [146, -98, 53],
  [207, -86, 47],
  [270, -84, 40],
  [332, -95, 32],
  [389, -124, 24],
  [435, -171, 16],
  [459, -233, 8],
  [454, -299, 0],
];

// A frontal plate seen obliquely. Each section lists the left temple,
// the sagittal seam and the right temple at 30-unit intervals.
const face: Knot[] = [
  [-79, -11, 79],
  [-96, -12, 106],
  [-102, -13, 112],
  [-95, -15, 106],
  [-121, -18, 132],
  [-126, -22, 130],
  [-113, -25, 111],
  [-88, -28, 86],
  [-78, -31, 69],
  [-76, -35, 51],
  [-72, -38, 31],
  [-69, -41, 15],
  [-62, -44, 3],
];

function* engrave(compact: boolean) {
  const random = seedRandom(59319);
  const noise = () => random() + random() + random() - 1.5;
  const density = compact ? 0.68 : 1;
  const limit = compact ? 24000 : 50000;
  const position = new Float32Array(limit * 3);
  const ink = new Float32Array(limit * 4);
  let count = 0,
    batch = 0;
  // The point attributes hold hue, light, size and a phase on the shared clock.
  // Negative hues select gold (-1) and the diffuse halo (-2).
  function point(x: number, y: number, z: number, tone: number, light: number, size: number) {
    if (light <= 0.006 || count >= limit) return;
    const i = count * 3;
    position[i] = x;
    position[i + 1] = y;
    position[i + 2] = z;
    const k = count * 4;
    ink[k] = tone;
    ink[k + 1] = light * (0.49 + 0.84 * random());
    ink[k + 2] = size * (0.71 + 0.55 * random());
    ink[k + 3] = random();
    count++;
  }
  // The plate is drawn on a thousand-unit grid, with a slight tilt at the poll.
  function dot(x: number, y: number, z: number, tone: number, light: number, size: number) {
    point((x - 0.044 * y - 9) * 0.001, -(y + 0.044 * x) * 0.001, z * 0.001, tone, light, size);
  }

  // Closely engraved longitudinal fibres cross irregular growth rings.
  for (const side of [-1, 1]) {
    const tangent: Knot = [0, 0, 0];
    const rows = Math.round(density * 34);
    const length = Math.round(density * 226);
    const bands = Math.round(density * 37);
    const across = Math.round(density * 42);
    for (let i = 0; i < rows + bands; i++) {
      if (count - batch > 620) {
        batch = count;
        yield;
      }
      const ring = i >= rows;
      const t0 = ((i - rows + random() * 0.6) / bands) ** 2;
      const root = (i + 0.36 * noise()) / (rows - 1);
      const edge = i === 0 || i === rows - 1;
      const samples = ring ? across : length;
      const power = edge ? 0.91 : 0.3 + 0.67 * random();
      for (let j = 0; j < samples; j++) {
        const v = (j + random() * 0.78) / samples;
        const a = PI * ((ring ? v : root) - 0.5) + 0.039 * noise() + 0.04 * sin(v * 11 + i);
        const nz = cos(a),
          ny = sin(a);
        const t = ring ? t0 + 0.019 * nz * (1 - t0) : v;
        const [x, y, radius] = section(horn, t, tangent);
        const arc = Math.hypot(tangent[0], tangent[1]);
        const tx = tangent[0] / arc,
          ty = tangent[1] / arc;
        const ridges = sin(t * 149 - 3.9 * nz + sin(t * 49) - 5 * t * t);
        const thread = sin(57 * a + 17 * t + 2.4 * sin(5 * a + t * 11));
        const r = radius * (1 + 0.024 * ridges + 0.012 * thread + 0.036 * sin(269 * t) * step(0.18, 0, t));
        const u = x - r * ny * ty;
        const h = y + r * ny * tx;
        const near = side === 1;
        const px = side * u * (near ? 1.024 : 0.974) + noise() * 0.8;
        const py = h + step(0.32, 1, t) * (near ? -19 : 12) + noise() * 0.8;
        const pz = nz * r + side * 74 * t + 48 * t * t;
        const highlight = step(-0.44, 0.89, -ny * tx + 0.42 * nz + 0.28 * side * ty * ny);
        const glint = 0.17 * thread + 0.24 * ridges + 0.09 * sin(80 * t - 7 * a);
        const shade = (0.16 + 0.65 * highlight) * (1 + glint) + 0.2 * step(0.5, 1, ny);
        const weight = power * (edge ? 0.83 : shade) * (1 - 0.68 * step(0.57, 1, t));
        const gold = ring && (i - rows) % 6 === 2;
        dot(px, py, pz, gold ? -1 : highlight, weight * (gold ? 1.8 : 1), edge ? 2.54 : ring ? 1.78 : 2.24);
      }
    }
  }

  // Reserve the hollows before adding the rims and recessed orbital walls.
  function orbit(x: number, y: number, side: number) {
    const v = (y + (side === 1 ? 11 : 8)) / (side === 1 ? 38 : 32);
    const u = (x - (side === 1 ? 91 : -105) + side * v * 7) / (side === 1 ? 30 : 16);
    return Math.hypot(u * (1 + v * 0.16), v);
  }
  const rows = Math.round(density * 164),
    cols = Math.round(density * 119);
  for (let i = 0; i <= rows; i++) {
    if (count - batch > 680) {
      batch = count;
      yield;
    }
    const t = i / rows;
    const [left, centre, right] = section(face, t);
    const grain = 0.55 + 0.45 * random();
    for (let j = 0; j <= cols; j++) {
      const u = 2 * ((j + noise() * 0.51) / cols) - 1;
      const w = abs(u),
        side = Math.sign(u);
      const x = centre + w * ((u < 0 ? left : right) - centre);
      const y =
        -169 +
        t * 360 +
        5 * sin(4.7 * u + t * 6) +
        3 * cos(t * 21 - 5 * u) +
        4 * sin(w * 13.6) +
        step(0.13, 0, t) * (17 * w * w - 5 * cos(5 * u)) -
        25 * w * step(0.76, 1, t) +
        noise() * 1.4;
      const rim = orbit(x, y, side);
      if (rim < 1 || (y < -63 && abs(x) > 90 + 0.22 * (y + 137))) continue;
      const brow = step(1.67, 1, rim);
      const channel =
        w +
        0.109 * sin(9 * t - side - 1.53) +
        0.037 * cos(21 * t) +
        0.16 * step(0.41, 0.81, t) -
        0.19 * step(0.24, 0, t);
      const groove = step(0.13, 0.01, abs(channel - 0.44));
      const ridge = step(0.19, 0, abs(channel - 0.59));
      const crease = step(0.041, 0.004, abs(u + 0.011 * sin(t * 79) + 0.011 * sin(t * 232)));
      const canal = Math.hypot((x - (side < 0 ? -58 : 39)) / 7, (y + 25 + side * 5) / 11);
      const z = 25 + 59 * (1 - w * w) + u * 24 + 43 * t - groove * 11 + ridge * 12 + 18 * brow;
      const lit = 0.49 + 0.25 * cos(5.4 * u + 0.87 + 0.55 * sin(t * 16)) + 0.14 * sin(32 * t + 4 * u);
      const stipple = 1 + 0.19 * sin(x * 0.16 - y * 0.05) + 0.14 * sin(y * 0.6 + x * 0.12);
      const tone = lit * (1 - 0.82 * groove) + 0.22 * ridge + brow * 0.32 + 0.35 * step(0.87, 1, w);
      const strength =
        grain *
        stipple *
        (0.11 + tone) *
        (1 - 0.94 * crease) *
        step(0.73, 1.41, canal) *
        (1 - 0.47 * step(0.64, 0.98, t)) *
        (1 - 0.46 * brow);
      dot(x, y, z, tone, strength, i === 0 || j === cols || j === 0 ? 2.56 : 2.24);
    }
  }

  for (const side of [-1, 1]) {
    const near = side === 1;
    const rows = Math.round(density * 11),
      samples = Math.round(density * 127);
    for (let i = 0; i < rows; i++) {
      if (count - batch > 660) {
        batch = count;
        yield;
      }
      const t = i / (rows - 1);
      for (let j = 0; j < samples; j++) {
        const a = (2 * PI * (j + random())) / samples;
        const v = sin(a),
          u = cos(a);
        const r = 0.95 + 0.32 * (t - 0.5) + 0.039 * sin(a * 4) + 0.025 * sin(a * 7) + noise() * 0.036;
        const x = (near ? 91 : -105) + r * (((near ? 30 : 16) * u) / (1 + v * 0.16) - side * v * 7);
        const y = (near ? -11 : -8) + r * v * (near ? 38 : 32);
        const z = (near ? 84 : 36) + sin(PI * t) * 12 - 25 * (1 - t);
        const shade = step(-0.6, 0.6, (0.65 - t) * (v + u * 0.7) * 2);
        dot(x, y, z, shade, (0.13 + 0.48 * shade) * (near ? 1 : 0.61), 1.88);
        if (i % 2 === 0 && side * u - 0.52 * v < -0.08) {
          const depth = 1 - 0.59 * (1 - t) * (side * -u + 0.17) + noise() * 0.09;
          dot(
            (near ? 91 : -105) + r * depth * ((near ? 28 : 14) * u - side * v * 8),
            (near ? -11 : -8) + r * v * (near ? 36 : 31) * depth,
            z - 38,
            0.01,
            0.24 * t + 0.08,
            1.75,
          );
        }
      }
    }
  }

  // A set of engraved strokes between two bone edges.
  function* ribbon(a: Knot[], b: Knot[], rows: number, length: number, power: number, gold = false) {
    const n = Math.round(rows * density),
      m = Math.round(length * density);
    for (let i = 0; i < n; i++) {
      if (count - batch > 710) {
        batch = count;
        yield;
      }
      const v = (i + 0.37 * noise()) / Math.max(1, n - 1);
      const shade = 0.52 + 0.46 * cos(v * 4.7 - 1.1);
      for (let j = 0; j < m; j++) {
        const t = (j + random()) / m;
        const [x, y, z] = section(a, t),
          [u, w, h] = section(b, t);
        const k = v + 0.045 * noise();
        dot(
          x + k * (u - x) + noise(),
          y + k * (w - y) + noise(),
          z + k * (h - z),
          gold ? -1 : shade,
          (0.22 + 0.74 * shade) * power,
          2.02,
        );
      }
    }
  }

  // Join each horn to the poll with a raised bony collar.
  for (const s of [-1, 1]) {
    yield* ribbon(
      [
        [s * 66, -161, 52],
        [s * 83, -150, 58],
        [s * 96, -106, 61],
        [s * 91, -76, 45],
      ],
      [
        [s * 113, -173, 12],
        [s * 114, -141, 34],
        [s * 109, -102, 42],
        [s * 121, -53, 30],
      ],
      12,
      56,
      0.75,
    );
    const collar: Knot[] = [
      [s * 104, -171, 26],
      [s * 111, -152, 42],
      [s * 112, -114, 56],
      [s * 113, -83, 42],
      [s * 122, -54, 31],
    ];
    yield* ribbon(collar, collar, 2, 75, 0.76, true);
  }
  // The visible side of the maxilla carries six cheek teeth.
  for (let i = 0; i < 6; i++) {
    const x = 73 - i * 6.7,
      y = 79 + i * 17 + noise() * 3;
    const h = 17 + noise() * 3 - 0.74 * i;
    yield* ribbon(
      [
        [x - 9, y, 55],
        [x + 9, y + 3, 43],
        [x + h, y + 7, 30],
      ],
      [
        [x - 14, y + 12, 56],
        [x + 1, y + 18, 41],
        [x + h - 5, y + 19, 26],
      ],
      7,
      17,
      0.68,
    );
  }
  yield* ribbon(
    [
      [112, 28, 66],
      [82, 53, 74],
      [59, 86, 83],
      [40, 135, 87],
      [12, 171, 89],
    ],
    [
      [121, 8, 45],
      [104, 46, 52],
      [79, 81, 53],
      [61, 132, 52],
      [38, 178, 47],
    ],
    8,
    80,
    0.76,
  );
  yield* ribbon(
    [
      [-101, 34, 43],
      [-82, 66, 46],
      [-74, 104, 51],
      [-73, 146, 53],
    ],
    [
      [-118, 12, 11],
      [-99, 60, 19],
      [-86, 109, 22],
      [-79, 150, 26],
    ],
    5,
    60,
    0.51,
  );
  yield* ribbon(
    [
      [-67, 134, 72],
      [-78, 188, 79],
      [-79, 229, 85],
      [-87, 266, 99],
      [-81, 290, 97],
      [-56, 302, 96],
    ],
    [
      [-53, 145, 86],
      [-66, 193, 80],
      [-64, 224, 88],
      [-65, 253, 99],
      [-47, 274, 100],
      [-45, 282, 98],
    ],
    10,
    77,
    1.04,
  );
  yield* ribbon(
    [
      [-11, 139, 105],
      [-13, 181, 103],
      [-21, 221, 111],
      [-26, 252, 110],
      [-43, 283, 105],
      [-54, 297, 96],
    ],
    [
      [48, 118, 69],
      [32, 174, 65],
      [11, 206, 63],
      [-2, 248, 68],
      [-2, 276, 71],
      [-17, 294, 74],
    ],
    12,
    88,
    1.18,
  );
  // The paired tips of the nasal bones, split along a weathered suture.
  yield* ribbon(
    [
      [-67, 129, 113],
      [-62, 165, 124],
      [-60, 190, 131],
      [-56, 219, 121],
    ],
    [
      [-44, 119, 128],
      [-45, 165, 132],
      [-50, 203, 138],
      [-56, 218, 124],
    ],
    8,
    39,
    0.62,
  );
  yield* ribbon(
    [
      [-43, 130, 123],
      [-41, 169, 125],
      [-45, 192, 132],
      [-42, 212, 129],
    ],
    [
      [-20, 125, 104],
      [-20, 164, 116],
      [-35, 195, 125],
      [-42, 211, 129],
    ],
    8,
    38,
    0.7,
  );
  yield* ribbon(
    [
      [-37, 274, 87],
      [-31, 285, 97],
      [-44, 297, 101],
      [-47, 306, 102],
    ],
    [
      [-2, 264, 66],
      [2, 282, 68],
      [-13, 297, 75],
      [-47, 304, 101],
    ],
    7,
    27,
    0.88,
  );
  yield* ribbon(
    [
      [-65, 256, 83],
      [-54, 246, 79],
      [-45, 237, 82],
      [-44, 218, 85],
    ],
    [
      [-39, 274, 83],
      [-42, 252, 85],
      [-36, 232, 85],
      [-43, 218, 86],
    ],
    6,
    31,
    0.35,
  );
  for (const s of [-1, 1]) {
    const a = s === 1 ? 1 : 0.74;
    const path: Knot[] = [
      [-13 + 82 * s * a, -132, 72],
      [-13 + 57 * s * a, -99, 78],
      [-16 + 45 * s * a, -63, 91],
      [-18 + 51 * s * a, -29, 92],
      [-23 + 49 * s * a, 1, 87],
    ];
    yield* ribbon(path, path, 2, 84, 0.5, true);
  }

  // The cloven tracks in the white stone recede behind the jaw.
  const hoof: Knot[] = [
    [5, -32, 0],
    [15, -21, -3],
    [24, 0, -5],
    [23, 19, -2],
    [13, 23, 0],
    [5, 18, -2],
    [3, 0, -2],
    [4, -17, -1],
    [5, -32, 0],
  ];
  const tracks = [
    [124, 246, 0.96, 0.91],
    [251, 203, 0.74, 0.79],
    [326, 99, 0.81, 0.64],
  ] as const;
  for (const [x, y, angle, scale] of tracks) {
    yield;
    for (const side of [-1, 1]) {
      const n = Math.round(90 * density * density);
      for (let i = 0; i < 3 * n; i++) {
        const [px, py, z] = section(hoof, (i % n) / n);
        const k = i < n ? 1 : random() ** 0.55;
        const u = scale * (side * (12 + (px - 12) * k) + 1.5 * noise());
        const v = scale * (py * k + 2.1 * noise());
        const power = scale * (k > 0.98 ? 0.84 : 0.31) * (0.82 - (0.33 * py) / 32);
        dot(
          x + u * cos(angle) - v * sin(angle),
          y + v * cos(angle) + u * sin(angle),
          z - 64,
          k > 0.98 && side === 1 ? -1 : k * 0.6,
          power,
          2.23,
        );
      }
    }
  }
  // Flecks of chalk lift away from the contours as the plate is turned.
  const bone = count;
  for (let i = 0; i < (compact ? 650 : 1400); i++) {
    if (i % 620 === 0) yield;
    const k = 3 * Math.floor(random() * bone);
    const grain = random();
    const spread = 0.005 + 0.055 * grain * grain;
    const x = position[k]! + spread * noise();
    const y = position[k + 1]! + spread * noise();
    if (abs(x) > 0.495 || abs(y) > 0.328) continue;
    const size = random();
    point(
      x,
      y,
      position[k + 2]! + noise() * 0.13,
      random() > 0.79 ? -1 : random(),
      0.17 + 0.5 * size,
      size > 0.983 ? 16 : 1.18 + 1.76 * size,
    );
  }

  // Small pools of blue light at the brightest parts of the engraving.
  for (let i = 0; i < (compact ? 80 : 124); i++) {
    const k = Math.floor(random() * bone);
    const a = ink[4 * k + 1]!;
    if (a < 0.35) continue;
    point(position[3 * k]!, position[3 * k + 1]!, position[3 * k + 2]!, -2, 0.12 * a, 26 + 36 * random());
  }

  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(position.subarray(0, count * 3), 3));
  geo.setAttribute('ink', new BufferAttribute(ink.subarray(0, count * 4), 4));
  return geo;
}

const vertexShader = /* glsl */ `
  uniform vec2 center,screen,turn;
  uniform float span,dotScale,opacity,time;
  attribute vec4 ink;
  varying vec4 color;
  varying float star;
  void main() {
    star = ink.x < -1.5 ? -1. : step(7.,ink.z);
    vec2 local = position.xy * (1. - .5 * turn * turn) + turn * position.z;
    vec2 projected = (center + vec2(local.x,-local.y)*span) / screen;
    gl_Position = vec4(projected*vec2(2.,-2.) + vec2(-1.,1.),0.,1.);
    vec3 rgb = mix(vec3(.25,.58,.87),vec3(1.,.934,.78),clamp(ink.x,0.,1.));
    if(ink.x<0. && star>=0.) rgb=vec3(1.,.6,.18);
    float flicker = .93+(.12+.44*max(0.,star))*sin(ink.w*81.+time*1.12+position.x*3.);
    float size = ink.z * dotScale * span;
    gl_PointSize=max(1.74,size);
    float coverage = size/gl_PointSize;
    color=vec4(rgb,opacity*ink.y*flicker*coverage*coverage);
  }
`;
const fragmentShader = /* glsl */ `
  varying vec4 color;
  varying float star;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=dot(p,p);
    float coverage=1.-smoothstep(.025,.96,r);
    if(star<-.5) coverage=exp(-5.8*r)*(1.-min(r,1.));
    if(star>.5) {
      float ray = exp(-35.*min(abs(p.x),abs(p.y)))*(1.-min(r,1.));
      coverage=exp(-49.*r)+ray+.16*exp(-6.*r);
    }
    gl_FragColor=vec4(color.rgb,color.a*coverage);
  }
`;

export function* createFossil(compact = false) {
  const root = new Group();
  const uniforms = {
    center: { value: new Vector2() },
    screen: { value: new Vector2() },
    turn: { value: new Vector2() },
    span: { value: 1 },
    opacity: { value: 1 },
    time: { value: 0 },
    dotScale: { value: 1 },
  };
  const geometry = yield* engrave(compact);
  const material = new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: AdditiveBlending,
    vertexShader,
    fragmentShader,
    uniforms,
  });
  const skull = new Points(geometry, material);
  skull.frustumCulled = false;
  root.add(skull);
  return {
    root,
    update(frame: Frame, opacity: number, progress: number) {
      skull.visible = opacity > 0;
      uniforms.center.value.set(root.position.x, root.position.y);
      uniforms.screen.value.set(frame.width, frame.height);
      uniforms.turn.value.set((progress - 0.5) * 0.2 + frame.pointer.x * 0.036, frame.pointer.y * 0.03);
      uniforms.opacity.value = opacity;
      uniforms.time.value = frame.time;
      uniforms.span.value = root.scale.x;
      uniforms.dotScale.value = frame.dpr / (compact ? 510 : 750);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
