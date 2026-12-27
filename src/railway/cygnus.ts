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
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom } from './ink';
import type { ChartView } from './route';

// Only the stars are fixed. Two banks of dust briefly align on the way
// overhead, then slide past one another and become the river on the chart.
const vertex = /* glsl */ `
  attribute vec4 grain;
  uniform vec4 sky, sheet;
  uniform vec3 screenPx;
  uniform vec2 basis, hand;
  uniform float t, angle, clock, bulk;
  varying vec4 colour;
  varying float kind;
  mat2 turn(float a) {
    float c=cos(a), s=sin(a);
    return mat2(c,s,-s,c);
  }
  void main() {
    kind=grain.w;
    float a=grain.x;
    float seed=grain.y;
    float mass=grain.z;
    float onto=smoothstep(-.79,-.12,t);
    float past=smoothstep(.07,.95,t);
    float depth=position.z;
    float phi=seed*41.3;
    vec3 p=position;
    float breeze=sin(clock*.38+p.x*8.+p.y*7.+6.*depth);
    float beat=cos(clock*.55-p.x*10.+depth*3.);
    float loose=(1.-step(1.5,kind))*(.58+2.4*abs(depth));
    p.xy+=loose*(vec2(.007*breeze,.009*beat)+.0021*vec2(sin(clock*.64+phi),cos(.39*clock+phi)));
    p.xz=turn(angle-.084*hand.x)*p.xz;
    p.yz=turn(.59*(1.-onto)+.12*hand.y+.48*past)*p.yz;
    p.xy=turn(.27*(1.-onto)-.16*past)*p.xy;
    vec2 star=sky.xy+sky.z*vec2(1.,-1.)*(p.xy/(1.-.54*p.z)+hand*.043*depth);
    // The same horizontal co-ordinate becomes distance upstream. Clusters
    // reach the map at different depths, with the near bank arriving last.
    float along=225.+position.x*289.+depth*111.;
    float bank=9.*sin((along-186.)*.045)-6.*cos((along-197.)*.098)+2.*cos(.234*along)+4.+2.8*sin(along*.012);
    float cross=bank+position.y*59.+6.*sin(position.z*16.);
    vec2 ground=vec2(cross,along)-sheet.zw;
    vec2 pin=sheet.xy+vec2(dot(basis,ground),dot(vec2(basis.y,-basis.x),ground));
    float land=smoothstep(.115,.92,t+.45*depth-.11*position.x);
    float gather=1.-smoothstep(-.89,-.21,t-depth*.21-.13*position.x);
    vec2 px=mix(star,pin,land);
    vec2 st=px/screenPx.xy;
    vec2 river=vec2(.61+.93*position.x+.44*depth,
      .29-.49*position.x+.25*position.y+.16*depth+.044*beat);
    st=mix(st,river,gather);
    gl_Position=vec4((st-.5)*vec2(2.,-2.),0.,1.);
    float near=clamp(pow(sky.z/900.,.66),.66,1.28)/(1.-.49*p.z);
    float reveal=smoothstep(-.762,-.298,t+.22*position.x+.23*depth);
    float fall=1.-smoothstep(.23,.928,t+.59*depth+.1*seed);
    float quiet=1.-smoothstep(.04,.42,st.x);
    quiet=mix(quiet*(1.-smoothstep(.59,.81,st.y)),1.-smoothstep(.285,.485,st.y),sky.w);
    float value=a*reveal*fall*(1.-.88*quiet)*(1.+.32*(1.-step(1.5,kind)));
    float flake=.5+.5*sin(clock*(.51+seed*.84)+3.*phi);
    float radius=(.99+1.23*mass+1.11*pow(flake,12.))*bulk;
    float light=.72+.24*flake+.13*beat;
    vec3 hue=mix(vec3(.17,.41,.97),vec3(.61,.922,1.),mass);
    hue=mix(hue,vec3(.53,.39,.98),smoothstep(.02,.23,depth)*.83);
    if(seed<.077)hue=vec3(1.,.73,.41);
    else if(seed>.93)hue=vec3(.96,.96,1.);
    if(kind>.5){
      radius=mass;
      if(kind>1.5) {
        light=.93+.07*breeze;
        value*=smoothstep(-.56,-.06,t)*(1.-smoothstep(.08,.49,t));
        hue=seed<.1?vec3(1.,.616,.234):vec3(.68,.88,1.);
      } else {
        hue=mix(vec3(.16,.25,.93),vec3(.42,.87,.98),.52+.47*beat);
      }
    }
    float size=max(1.,radius*near*screenPx.z);
    if(kind==2.)size*=1.+.11*beat;
    gl_PointSize=min(240.,size);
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

export function* createCygnus(compact: boolean) {
  const random = seedRandom(9909);
  const noise = () => random() + random() + random() - 1.5;
  const { sin, cos, exp, PI } = Math;
  const xyz: number[] = [];
  const values: number[] = [];
  function mark(x: number, y: number, z: number, light: number, hue: number, size: number, kind: number) {
    xyz.push(x, y, z);
    values.push(light, hue, size, kind);
  }
  const amount = compact ? 0.48 : 1;
  function dust(x: number, y: number, z: number, width: number, light: number, mist: boolean) {
    const blur = width * (0.17 + 1.24 * random() ** 2);
    x += noise() * blur;
    y += noise() * blur;
    z += noise() * blur;
    const mottling =
      0.69 + 0.18 * sin(69 * x + 94 * y) + 0.15 * cos(104 * x - 71 * y + 24 * z) + 0.14 * sin(296 * x + 88 * y);
    const energy = (0.35 + 0.86 * random() ** 2) * light * mottling;
    if (mist) mark(x, y, z, 0.055 * energy, random(), 23 + random() * 81, 1);
    else mark(x, y, z, energy, random(), random(), 0);
  }

  // Fold the upper and lower currents around an empty space. The sheets
  // have no enclosing edges or bilateral feather pattern.
  for (const side of [-1, 1]) {
    for (let k = 0; k < 156; k++) {
      if (k % 8 === 0) yield;
      const f = random(),
        h = noise(),
        ripple = random() * 2 * PI;
      const depth = 0.105 * noise() + side * (f - 0.47) * 0.26;
      const reach = (0.38 + 0.21 * random()) * (side === 1 ? 1.07 : 0.99);
      const gap = k % 4 === 0;
      const power = (0.155 + 0.74 * random() ** 3) * (gap ? 0.51 : 1);
      const curl = 0.7 + 0.52 * random();
      for (let i = 0; i < 345 * amount; i++) {
        const u = random();
        const arc = sin(u * PI);
        const swale = 0.087 * sin(3.9 * u - 0.41) + 0.066 * sin(6.82 * u + 2.1);
        const fold = 0.077 * sin(u * 4.57 + 2.1 * f + 0.55 * side) + 0.044 * sin(u * 7.2 - 1.63 * f);
        const x = side * (reach * u + 0.016 + h * 0.029 + 0.032 * arc * sin(f * 5.7 + u * 6.7));
        const y =
          0.045 +
          0.25 * u * u -
          0.218 * x +
          swale * curl +
          0.57 * fold +
          (0.026 + 0.204 * arc) * (f - 0.57) +
          0.031 * h +
          0.011 * sin(18 * u + ripple) -
          (gap ? 0.104 * arc : 0.0) -
          0.026 * side;
        const z = depth + 0.079 * sin(5.4 * u + f * 3) + 0.073 * h + 0.038 * cos(9 * u + ripple);
        const width = 0.019 + 0.103 * u ** 2 + 0.035 * arc + 0.012 * random();
        const mass = 0.34 + 0.62 * exp(-22 * (u - 0.367) ** 2) + 0.19 * sin(15 * u + f * 4);
        dust(x, y, z, width, power * mass * (1 - u ** 2), i % 48 === 0);
      }
    }
  }
  // At a grazing angle a few folds of the mist catch much more light.
  // Each is a diffuse ribbon; let the long ends fray into space.
  for (const side of [-1, 1]) {
    for (let k = 0; k < 63; k++) {
      if (k % 7 === 0) yield;
      const v = random(),
        overlap = sin(v * PI),
        r = random(),
        splay = noise();
      const sweep = 0.358 + 0.161 * random() + 0.017 * side;
      const strength = (0.31 + 0.64 * random()) * (0.32 + 0.7 * overlap);
      for (let i = 0; i < 316 * amount; i++) {
        const u = random();
        const arc = sin(u * PI);
        const x = side * (0.016 + u * sweep + 0.028 * splay * arc);
        const y =
          0.081 -
          0.177 * x +
          0.17 * u ** 2 -
          0.104 * arc +
          (0.32 * v - 0.045) * arc +
          0.047 * sin(2 * PI * u + 3 * v) * arc +
          0.032 * splay +
          0.006 * sin(22 * u + 6 * r);
        const z = 0.084 * sin(5.21 * u + side) + 0.241 * (v - 0.5) + 0.025 * splay;
        const high = 0.18 + 0.84 * sin(PI * u) ** 0.52;
        dust(x, y, z, 0.01 + 0.024 * r + 0.034 * u ** 4, strength * high, i % 33 === 0);
      }
    }
  }
  // A long diagonal rift crosses both banks. Its sparse end at Albireo
  // has an amber fleck among the blue, just above the warmer river.
  for (let k = 0; k < 94; k++) {
    if (k % 5 === 0) yield;
    const f = noise(),
      wave = random() * 6.28,
      power = 0.34 + 0.72 * random() ** 3;
    for (let i = 0; i < 304 * amount; i++) {
      const u = random();
      const y = 0.248 - 0.58 * u;
      const x =
        0.077 -
        0.23 * u +
        0.051 * sin(7.21 * u - 0.25) +
        0.013 * sin(u * 11 + wave) +
        f * (0.013 + 0.052 * sin(PI * u) ** 2);
      const z = 0.065 * sin(u * 6.283 + wave) + 0.1 * f;
      const gap = 1 - 0.42 * exp(-94 * (u - 0.575) ** 2);
      dust(x, y, z, 0.028 + 0.05 * cos(5.4 * u) ** 2, power * gap * (0.24 + 0.78 * sin(PI * u)), i % 52 === 0);
    }
  }
  // Unconnected highlights. The brightest points remain independent as
  // the visible figure changes, like stars at different distances.
  for (const [x, y, z, r] of [
    [0.075, 0.239, 0.025, 61],
    [0.004, 0.066, 0.005, 74],
    [-0.161, -0.301, 0.038, 45],
    [-0.288, 0.15, 0.052, 41],
    [0.314, 0.016, -0.02, 48],
    [-0.409, 0.241, -0.08, 22],
    [0.426, 0.081, 0.075, 31],
  ] as const) {
    const hue = y < -0.25 ? 0.04 : 0.64;
    mark(x, y, z, 0.29, hue, r * 2.8, 3);
    mark(x, y, z, 1.55, hue, r * 1.23, 2);
    for (let i = 0; i < 610 * amount; i++) {
      const a = random() * 2 * PI,
        d = random() ** 1.38 * 0.065;
      mark(x + d * cos(a), y + d * sin(a), z + noise() * 0.032, 0.31 * (1 - d / 0.08), random(), random(), 0);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(xyz), 3));
  geometry.setAttribute('grain', new BufferAttribute(new Float32Array(values), 4));
  const uniforms = {
    t: { value: 0 },
    angle: { value: 0 },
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
      const span = view.portrait ? Math.min(width * 1.03, height * 0.655) : Math.min(width * 0.648, height * 0.963);
      uniforms.sky.value.set(
        width * (view.portrait ? 0.5 : 0.697),
        height * (view.portrait ? 0.619 : 0.406),
        span,
        +view.portrait,
      );
      uniforms.screenPx.value.set(width, height, dpr);
      uniforms.angle.value = 0.96 * step(-0.08, -0.84, t) - 0.87 * step(0.02, 0.84, t) + 0.073 * Math.sin(0.31 * time);
      uniforms.t.value = t;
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
