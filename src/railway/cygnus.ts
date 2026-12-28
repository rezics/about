import { step } from '../torii/framing';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Points,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
} from 'three';
import type { Frame } from '../torii/types';
import { seedRandom } from './ink';
import type { ChartView } from './route';

// At the crossing the two clouds line up on the same viewing rays.
// A tracking shot, with the focus plane held fixed, separates them again.
const vertex = /* glsl */ `
  attribute vec4 grain;
  uniform vec4 sky, sheet;
  uniform vec3 screenPx;
  uniform vec2 basis, hand;
  uniform float t, clock, bulk;
  varying vec4 colour;
  varying float kind;

  void main() {
    kind=grain.w;
    float seed=grain.y;
    float mass=grain.z;
    float d=position.z;
    float farBank=smoothstep(.36,3.1,d);
    float phase=seed*31.42;
    float arrive=1.-smoothstep(-.524,.0,t);
    // The nearest tips lead the move. Hold the distant bank for a
    // fraction of the crossing before bringing it down to the river.
    float depart=smoothstep(.117*farBank,.524+.057*farBank,t);
    vec2 camera=vec2(.47,-.105)*(depart-arrive)+.031*hand*(arrive+depart);
    vec2 p=(position.xy-camera)/d+camera*.62;
    vec2 field=position.xy/d;
    float wave=sin(clock*.46+field.x*15.+field.y*13.+5.*d);
    float beat=cos(clock*.55-field.x*10.+d*3.);
    float loose=(1.-step(1.5,kind))*(.003+.013*(arrive+depart));
    p+=loose*(vec2(wave,beat)+.26*vec2(sin(clock*.64+phase),cos(.39*clock+phase)));
    vec2 star=sky.xy+sky.z*vec2(p.x,-p.y);

    // In the crossing view each abscissa corresponds to a distance upstream.
    float along=225.+field.x*267.+(farBank-.5)*104.;
    float bank=9.*sin((along-186.)*.045)-6.*cos((along-197.)*.098)+2.*cos(.234*along)+4.+2.8*sin(along*.012);
    float cross=bank+field.y*63.+8.*sin(d*6.);
    vec2 ground=vec2(cross,along)-sheet.zw;
    vec2 pin=sheet.xy+vec2(dot(basis,ground),dot(vec2(basis.y,-basis.x),ground));
    float land=smoothstep(.21,.86,t+.111-.204*farBank-.06*field.x);
    float gather=1.-smoothstep(-.633,-.162,t+.091-.17*farBank-.105*field.x);
    vec2 st=mix(star,pin,land)/screenPx.xy;
    vec2 river=vec2(.61+.86*field.x+.21*(farBank-.5),
      .29-.44*field.x+.28*field.y+.09*(farBank-.5)+.041*beat);
    st=mix(st,river,gather);
    gl_Position=vec4((st-.5)*vec2(2.,-2.),0.,1.);

    float near=clamp(pow(sky.z/900.,.66),.52,1.35)*mix(1.16,.82,farBank);
    float reveal=smoothstep(-.741,-.269,t+.17*field.x+.15*(farBank-.5));
    float fall=1.-smoothstep(.32,.898,t+.127-.20*farBank+.064*seed);
    float quiet=1.-smoothstep(.20,.44,st.x);
    quiet=mix(quiet*(1.-smoothstep(.58,.81,st.y)),1.-smoothstep(.28,.474,st.y),sky.w);
    // Keep the lifted constellation luminous above the credits.
    float value=grain.x*reveal*fall*(1.-.95*quiet*(1.-smoothstep(.0,.038,t)));
    float flake=.5+.5*sin(clock*(.51+seed*.84)+3.*phase);
    float radius=(.87+1.12*mass+1.7*pow(flake,10.))*bulk;
    float light=.681+.317*flake+.099*beat;
    vec3 hue=mix(vec3(.11,.408,.971),vec3(.78,.955,1.),mass);
    hue=mix(hue,vec3(.529,.437,.99),farBank*.54);
    if(seed<.059)hue=vec3(1.,.744,.51);
    else if(seed>.929)hue=vec3(.96,.96,1.);
    if(kind>.5){
      radius=mass;
      if(kind>1.5) {
        light=.93+.07*wave;
        value*=smoothstep(-.58,-.10,t)*(1.-smoothstep(.132,.51,t-.115*farBank));
        hue=seed<.1?vec3(1.,.563,.219):vec3(.681,.864,1.);
      } else {
        hue=mix(vec3(.07,.24,.96),vec3(.46,.79,1.),.52+.47*beat);
      }
    }
    gl_PointSize=min(240.,max(1.,radius*near*screenPx.z));
    colour=vec4(hue,value*light);
  }
`;

const fragment = /* glsl */ `
  varying vec4 colour;
  varying float kind;
  void main() {
    vec2 d=abs(gl_PointCoord*2.-1.);
    float r=dot(d,d);
    float a=1.-smoothstep(.022,.982,r);
    vec3 tint=colour.rgb;
    if(kind>.5) a=exp(-5.4*r)*max(0.,1.-r);
    if(kind==2.) {
      float core=exp(-245.*r);
      a=1.92*core+.29*exp(-37.*r)+.074*a;
      a+=exp(-78.*min(d.x,d.y)-4.5*r)*(.93+.23*exp(-22.*r));
      tint=mix(tint,vec3(1.,.986,.935),core);
    }
    gl_FragColor=vec4(tint,a*colour.a);
  }
`;

// Each cloud follows a twisted ribbon. Coordinates and spread are in
// thousandths of the frame span. Depth is distance from the crossing.
type Knot = [x: number, y: number, depth: number, spread: number];
const currents: [strands: number, light: number, path: Knot[]][] = [
  // The distant wing rises behind the shoulder in a haze of violet.
  [
    90,
    1.04,
    [
      [-117, -111, 1.8, 41],
      [-68, -17, 2.08, 42],
      [-109, 87, 2.29, 52],
      [-115, 193, 2.7, 44],
      [-82, 286, 3.1, 41],
      [-93, 361, 3.4, 63],
    ],
  ],
  [
    48,
    1.22,
    [
      [-97, -113, 1.4, 27],
      [-101, -43, 1.73, 22],
      [-131, 49, 2.54, 17],
      [-143, 154, 2.86, 16],
      [-130, 260, 3.5, 39],
      [-165, 346, 3.7, 77],
    ],
  ],
  [
    39,
    0.67,
    [
      [-116, -122, 1.68, 26],
      [-67, 11, 1.73, 38],
      [-58, 147, 2.34, 57],
      [-45, 215, 3.06, 59],
      [-7, 310, 3.7, 67],
    ],
  ],
  // As the closer bank lifts, several eddies catch light at different depths.
  [
    75,
    1.36,
    [
      [-93, -127, 1.18, 44],
      [-1, -48, 0.906, 41],
      [18, 71, 0.78, 22],
      [53, 178, 0.653, 19],
      [116, 223, 0.55, 23],
      [157, 317, 0.408, 29],
      [154, 388, 0.476, 73],
    ],
  ],
  [
    49,
    1.09,
    [
      [-96, -138, 1.27, 41],
      [-31, -91, 0.977, 19],
      [23, 21, 0.88, 16],
      [33, 157, 0.731, 23],
      [74, 233, 0.6, 17],
      [55, 305, 0.44, 37],
      [49, 360, 0.38, 62],
    ],
  ],
  [
    88,
    1.05,
    [
      [-91, -142, 1.1, 41],
      [38, -72, 0.816, 52],
      [115, 24, 0.721, 61],
      [101, 121, 0.614, 74],
      [135, 212, 0.638, 71],
      [221, 320, 0.43, 87],
    ],
  ],
  [
    51,
    0.99,
    [
      [-64, -134, 0.91, 39],
      [41, -68, 0.88, 41],
      [98, 38, 0.66, 31],
      [106, 113, 0.61, 24],
      [148, 179, 0.525, 31],
      [272, 278, 0.43, 79],
    ],
  ],
  [
    60,
    1.14,
    [
      [-49, -124, 0.95, 36],
      [61, -74, 0.82, 19],
      [164, 27, 0.706, 26],
      [177, 103, 0.635, 21],
      [248, 158, 0.498, 44],
      [347, 238, 0.43, 88],
    ],
  ],
  [
    46,
    0.96,
    [
      [6, -113, 1.23, 52],
      [141, -57, 0.88, 26],
      [245, 1, 0.771, 42],
      [326, 48, 0.679, 55],
      [395, 139, 0.619, 91],
    ],
  ],
  // The lower S of the flight, from an amber star to a thinning blue wake.
  [
    115,
    1.11,
    [
      [-468, 75, 1.83, 13],
      [-413, 94, 1.13, 18],
      [-366, 116, 0.87, 26],
      [-296, 93, 1.24, 14],
      [-257, 32, 1.63, 12],
      [-222, -40, 1.33, 16],
      [-160, -108, 0.79, 27],
      [-27, -142, 1.34, 48],
      [93, -112, 1.63, 57],
      [265, -90, 1.86, 49],
      [402, -116, 2.84, 59],
      [504, -71, 3.31, 104],
    ],
  ],
  [
    64,
    0.717,
    [
      [-416, 88, 1.18, 21],
      [-366, 125, 1.31, 21],
      [-295, 83, 1.02, 14],
      [-250, -7, 0.85, 13],
      [-194, -110, 0.843, 16],
      [-94, -182, 0.8, 21],
      [25, -191, 1.23, 29],
      [141, -138, 1.57, 23],
      [260, -102, 1.88, 34],
      [382, -59, 2.57, 81],
    ],
  ],
  [
    41,
    0.98,
    [
      [48, -174, 1.39, 61],
      [196, -127, 1.44, 19],
      [335, -103, 1.84, 42],
      [464, -81, 2.27, 57],
      [526, -36, 3.07, 107],
    ],
  ],
  [
    58,
    0.56,
    [
      [-243, 124, 1.38, 54],
      [-202, -5, 1.45, 62],
      [-116, -119, 1.14, 88],
      [68, -113, 1.31, 110],
      [293, -61, 1.72, 93],
      [488, 4, 2.81, 142],
    ],
  ],
];
const stars = [
  [-0.421, 0.093, 1.34, 69],
  [-0.041, -0.119, 1.12, 73],
  [0.336, -0.102, 2.41, 59],
  [0.047, 0.167, 0.66, 54],
  [-0.141, 0.148, 2.72, 54],
  [0.146, 0.312, 0.46, 45],
  [-0.102, 0.279, 3.42, 31],
] as const;

export function* createCygnus(compact: boolean) {
  const random = seedRandom(9909);
  const noise = () => random() + random() + random() - 1.5;
  const { sin, cos, PI } = Math;
  const samples = compact ? 109 : 226;
  const halo = compact ? 291 : 605;
  const lanes = currents.reduce((sum, [n]) => sum + n, 0);
  const count = lanes * samples + stars.length * (halo + 2);
  const xyz = new Float32Array(count * 3);
  const values = new Float32Array(count * 4);
  let index = 0;
  function mark(x: number, y: number, d: number, light: number, hue: number, size: number, kind: number) {
    const shoulder = Math.max(0, y + 0.1);
    const sweep = shoulder * (0.59 - 0.71 * cos(6.3 * shoulder));
    const leaned = x + 0.51 * sweep - 0.026 + 0.06 * y;
    const raised = y - 0.116 * x - 0.006;
    // Distance along the viewing ray determines the parallax.
    const i = index * 3,
      j = index * 4;
    xyz[i] = leaned * d;
    xyz[i + 1] = raised * d;
    xyz[i + 2] = d;
    values[j] = light;
    values[j + 1] = hue;
    values[j + 2] = size;
    values[j + 3] = kind;
    index++;
  }

  for (const [strands, gain, path] of currents) {
    const last = path.length - 1;
    for (let i = 0; i < strands; ++i) {
      if (!(i % 6)) yield;
      const stray = random() ** 3;
      const cross = noise() * (0.69 + 1.87 * stray);
      const twist = 2 * PI * random();
      const air = noise();
      const power = gain * (0.19 + 0.8 * random() ** 2) * (1 - 0.64 * stray);
      const lag = 0.41 * noise();
      for (let j = 0; j < samples; ++j) {
        const u = random();
        // Sample the Catmull–Rom spine and its cross-section.
        const k = Math.floor(u * last);
        const a = path[Math.max(0, k - 1)]!,
          b = path[k]!,
          c = path[k + 1]!,
          e = path[Math.min(last, k + 2)]!;
        const g = u * last - k;
        const curve = (i: number) => {
          const v = b[i]!,
            w = c[i]!;
          return v + (w - v) * (3 - 2 * g) * g * g + 0.5 * g * (1 - g) * ((1 - g) * (w - a[i]!) - g * (e[i]! - v));
        };
        const width = curve(3) * 0.001;
        const slope = (i: number) => {
          const v = b[i]!,
            w = c[i]!;
          return (
            6 * g * (1 - g) * (w - v) + 0.5 * ((1 - 4 * g + 3 * g * g) * (w - a[i]!) + g * (3 * g - 2) * (e[i]! - v))
          );
        };
        const dx = slope(0),
          dy = slope(1);
        const r = 1 / Math.hypot(dx, dy);
        const tilt = 0.289 * sin(9 * u + twist) + 0.088 * sin(21 * u + 2 * twist);
        const drift = cross * (0.83 + 0.21 * cos(8.1 * u + twist)) + tilt;
        const rough = width * (0.077 + 0.66 * stray + 1.02 * random() ** 5);
        const x = curve(0) * 0.001 - dy * r * width * drift + noise() * rough;
        const y = curve(1) * 0.001 + dx * r * width * drift + noise() * rough;
        const d = Math.max(0.347, curve(2) * (1 + 0.16 * air + lag + 0.25 * cos(8.7 * u + twist) + 0.135 * noise()));
        const ray = sin(u * PI);
        const mist = j % 71 === 0;
        const mottling =
          0.74 + 0.22 * sin(69 * x + 94 * y) + 0.2 * cos(117 * x - 71 * y + 11 * d) + 0.14 * sin(204 * x + 97 * y);
        const energy = power * (0.23 + 0.84 * random() ** 2) * mottling * ray ** 0.38;
        if (mist) mark(x, y, d, 0.097 * energy, random(), 23 + random() * 96, 1);
        else mark(x, y, d, energy, random(), random(), 0);
      }
    }
  }

  for (const [x, y, d, r] of stars) {
    const hue = x < -0.3 ? 0.04 : 0.64;
    mark(x, y, d, 0.26, hue, r * 2.84, 3);
    mark(x, y, d, 1.56, hue, r * 1.21, 2);
    for (let i = 0; i < halo; ++i) {
      const a = random() * 2 * PI,
        s = random() ** 1.39 * 0.061;
      mark(x + s * cos(a), y + s * sin(a), d * (1 + 0.054 * noise()), 0.35 * (1 - s / 0.073), random(), random(), 0);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(xyz, 3));
  geometry.setAttribute('grain', new BufferAttribute(values, 4));
  const uniforms = {
    t: { value: 0 },
    clock: { value: 0 },
    bulk: { value: compact ? 1.32 : 1 },
    sky: { value: new Vector4() },
    sheet: { value: new Vector4() },
    basis: { value: new Vector2() },
    screenPx: { value: new Vector3() },
    hand: { value: new Vector2() },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: vertex,
    fragmentShader: fragment,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: AdditiveBlending,
  });
  const root = new Points(geometry, material);
  root.frustumCulled = false;
  return {
    root,
    update(frame: Frame, t: number, view: ChartView) {
      const { width, height, dpr, pointer, time } = frame;
      const rise = step(0, .3, t);
      const span = view.portrait ? Math.min(width * 0.971, height * 0.678) : Math.min(width * 0.611, height * 1.036);
      uniforms.sky.value.set(
        width * (view.portrait ? 0.5 : 0.697 - .197 * rise),
        height * (view.portrait ? 0.62 - .45 * rise : 0.421 - .315 * rise),
        span * (1 - rise * .65),
        +view.portrait,
      );
      uniforms.screenPx.value.set(width, height, dpr);
      uniforms.t.value = t > 0 ? Math.max(.18 * t, (t - .32) * 1.55) : t;
      uniforms.clock.value = time;
      uniforms.hand.value.set(pointer.x, pointer.y);
      uniforms.sheet.value.set(view.x, view.y, view.ox, view.os);
      uniforms.basis.value.set(view.east, view.south);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
