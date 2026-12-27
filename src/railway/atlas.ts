import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, Points, ShaderMaterial, Vector2 } from 'three';
import { step as ramp } from '../torii/framing';
import { seedRandom } from './ink';
import { stations } from './layout';

interface View {
  phase: number;
  opacity: number;
  flatten: number;
  time: number;
  dpr: number;
  width: number;
  height: number;
  pointerX: number;
  pointerY: number;
  selected: number;
}

type Pair = readonly [number, number];
type Colour = readonly [number, number, number];
const pearl: Colour = [0.82, 0.97, 1],
  ice: Colour = [0.29, 0.68, 0.89],
  indigo: Colour = [0.23, 0.42, 0.86];
const gold: Colour = [1, 0.65, 0.28],
  amber: Colour = [1, 0.4, 0.09],
  mint: Colour = [0.32, 0.87, 0.77];
const mix = (a: number, b: number, t: number) => a + t * (b - a);
function tint(a: Colour, b: Colour, t: number): Colour {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
}

function river(y: number) {
  return (
    0.164 * Math.sin(4.95 * y + 0.6) + 0.042 * Math.cos(8.3 * y + 2.5) + 0.052 * Math.sin(11 * y + 0.7) - 0.19 * y ** 3
  );
}
function breadth(y: number) {
  return 0.128 + 0.028 * Math.sin(y * 19 + 0.7) + 0.02 * Math.sin(y * 35) + 0.009 * Math.cos(y * 94);
}

function* survey(compact: boolean) {
  const random = seedRandom(9476);
  const noise = () => random() + random() + random() - 1.5;
  const limit = compact ? 42000 : 96000;
  const positions = new Float32Array(limit * 3),
    colours = new Float32Array(limit * 4),
    marks = new Float32Array(limit * 4);
  let count = 0;
  // mark packs size, brush index, twinkle seed and distance along the railway.
  // Brushes are 0 terrain, 1 current, 2 flare and 3 mist.
  function point(x: number, y: number, z: number, ink: Colour, a: number, w: number, kind = 0, station = -20) {
    if (a < 0.006) return;
    const k = count * 3,
      i = count * 4;
    positions[k] = x;
    positions[k + 1] = y;
    positions[k + 2] = z;
    colours[i] = ink[0];
    colours[i + 1] = ink[1];
    colours[i + 2] = ink[2];
    colours[i + 3] = a;
    marks[i] = w;
    marks[i + 1] = kind;
    marks[i + 2] = random();
    marks[i + 3] = station;
    count++;
  }
  function room(x: number, y: number) {
    let value = 1;
    // Negative space on the outside banks for the station names.
    for (const [tx, ty] of stations) {
      if ((x - tx) * Math.sign(tx) > 0) value *= 0.12 + 0.88 * ramp(0.028, 0.114, Math.abs(y - ty));
    }
    return value;
  }
  function ridge(x: number, y: number, riverEdge: number) {
    // Layer ridges at three different wavelengths to break up the contours.
    const cup = ramp(-0.003, 0.29, riverEdge) * ramp(1, 0.45, Math.abs(x)) * ramp(0.87, 0.55, Math.abs(y));
    const b = x * 4.4 - y * 0.85,
      t = y * 6.7 + x * 2.1;
    const peaks = Math.abs(
      Math.cos(1.32 * b + Math.sin(t * 0.72)) * 0.49 + Math.sin(1.73 * t - b * 0.4) * 0.36 + 0.21 * Math.cos(2 * b + t),
    );
    const fan = t + Math.sin(1.15 * b) + 0.22 * Math.cos(4 * t - b) + 0.075 * Math.sin(6 * b + t * 8);
    const ridge =
      0.5 + Math.cos(fan * 3.5) * 0.26 + 0.17 * Math.sin(9 * b + fan * 4.2) + 0.07 * Math.sin(fan * 13.2 + b * 9.1);
    return cup * (0.041 + 0.326 * (1 - peaks) ** 2 * ridge);
  }

  // A side-lit relief, read as rows of samples from a star survey.
  const rows = compact ? 116 : 198,
    cols = compact ? 174 : 278;
  for (let j = 0; j < rows; j++) {
    if (j % 3 === 0) yield;
    const v = 1.72 * (j / rows - 0.5),
      bank = river(v),
      margin = breadth(v);
    let previous = 0;
    for (let i = 0; i < cols; i++) {
      const x = 2.05 * ((i + 0.24 * noise()) / cols - 0.5);
      const dist = Math.abs(x - bank) - margin;
      if (dist < 0) continue;
      const y = v + 0.006 * Math.sin(x * 11 + v * 17) + 0.0018 * noise();
      const elevation = ridge(x, y, dist);
      const dx = ((previous - elevation) * cols) / 2.05;
      previous = elevation;
      const signal = 0.16 + 0.84 * ramp(-0.85, 1.1, dx);
      const alt = y + elevation;
      const edge =
        ramp(1.06, 0.61, Math.abs(x) + 0.29 * y * y + 0.075 * Math.sin(y * 12 + x)) * ramp(0.85, 0.64, Math.abs(alt));
      const grain = (0.2 + random() * 0.8) * (j % 4 === 0 ? 1.14 : 0.78);
      const near = 1 - ramp(0, 0.05, dist);
      const a = (0.34 + 4.2 * elevation + 0.54 * near) * signal * grain * edge * room(x, alt / (1 - 0.27 * elevation));
      const colour = tint(x < 0 ? indigo : ice, pearl, ramp(0.0, 0.24, elevation + 0.042 * dx));
      point(x, alt, elevation, colour, a, 1.64 + random() * 1.28);
    }
  }

  // A woven river of stars. Individual threads follow the current and
  // form banks, islands and whorls instead of a solid luminous ribbon.
  const threads = compact ? 37 : 64,
    length = compact ? 136 : 222;
  for (let i = 0; i < threads; i++) {
    if (i % 4 === 0) yield;
    const offset = (i / (threads - 1)) * 2 - 1;
    const weight = (0.21 + random() ** 2 * 0.61) * (0.65 + 0.35 * Math.abs(offset));
    const highlight = Math.abs(offset) > 0.976;
    const hue = random() < 0.18 ? mint : random() < 0.52 ? ice : pearl;
    for (let j = 0; j < length; j++) {
      const y = ((j + random()) / length - 0.5) * 1.83;
      const eddy = Math.sin(y * 12 + offset * 3) * 0.037 + Math.sin(y * 27 + offset * 5) * 0.013;
      const x = river(y) + offset * breadth(y) + eddy * (1 - offset * offset) + noise() * 0.003;
      const a = ramp(0.91, 0.61, Math.abs(y)) * room(x, y);
      point(x, y, 0.008, hue, (highlight ? 0.88 : weight) * (0.4 + 0.8 * random()) * a, highlight ? 3 : 2.31, 1);
    }
  }
  for (let i = 0; i < (compact ? 3120 : 7350); i++) {
    if (i % 768 === 0) yield;
    const y = (random() - 0.5) * 1.8;
    const x = river(y) + noise() * 0.39;
    const a = ramp(0.9, 0.58, Math.abs(y)) * room(x, y);
    const r = random();
    const hue = r > 0.95 ? gold : r > 0.57 ? pearl : r > 0.13 ? ice : indigo;
    point(x, y, random() * 0.11, hue, a * (0.1 + 0.66 * random() ** 2), 1.2 + 2.4 * r ** 1.7, 1);
    if (i % 33 === 0) point(x, y, 0, ice, 0.085 * a, 48 + random() * 39, 3);
  }

  for (const [i, [x, y]] of stations.entries()) {
    point(x, y, 0, amber, 0.74, 68, 3, i);
    point(x, y, 0, gold, 1, 39, 2, i);
    point(x, y, 0, pearl, 1, 6, 0, i);
  }

  // Celestial engravings on the margins of the river. A hairline is made
  // of the same flecks as the hills so that it scatters with the terrain.
  function stroke([x, y]: Pair, [u, v]: Pair, hue: Colour, a: number, weight = 1.4) {
    const count = Math.ceil(Math.hypot(x - u, y - v) * (compact ? 185 : 435));
    for (let i = 0; i < count; i++) {
      point(mix(x, u, i / count), mix(y, v, i / count), 0, hue, a, weight);
    }
  }
  function compass(cx: number, cy: number, r: number, rose: boolean) {
    const cart = (angle: number, length: number): Pair => [
      cx + r * length * Math.sin(angle),
      cy + r * length * Math.cos(angle),
    ];
    const tau = 2 * Math.PI;
    const ink = rose ? gold : ice;
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * tau;
      const span = i % 10 === 0 ? 0.098 : i % 5 === 0 ? 0.064 : 0.026;
      stroke(cart(a, 1 - span), cart(a, 1), ink, i % 5 === 0 ? 0.84 : 0.36);
      if (rose || i % 2 === 1) stroke(cart(a, 1.08), cart(a + tau / 120, 1.08), ink, rose ? 0.32 : 0.26);
    }
    if (rose) {
      for (let j = 0; j < 8; j++) {
        const a = (j * tau) / 8;
        const tip = cart(a, j % 2 === 0 ? 0.91 : 0.44);
        for (const s of [-1, 1]) stroke(tip, cart(a + (tau / 16) * s, 0.133), gold, 0.71);
        stroke([cx, cy], tip, pearl, j % 2 === 0 ? 0.48 : 0.24);
      }
      point(cx, cy, 0, gold, 0.62, 25, 2);
    }
  }
  yield;
  compass(-0.666, -0.31, 0.128, true);
  compass(0.545, 0.52, 0.25, false);
  // The long axis of the Northern Cross runs from Deneb through Sadr to Albireo.
  function stars(nodes: Pair[], edges: Pair[]) {
    for (const [from, to] of edges) stroke(nodes[from]!, nodes[to]!, pearl, 0.61, 1.25);
    for (const [i, [x, y]] of nodes.entries()) {
      point(x, y, 0, ice, 0.32, 39, 3);
      point(x, y, 0, pearl, 1, i === 0 ? 27 : 20, 2);
      point(x, y, 0, pearl, 1, i === 0 ? 4.4 : 3.5);
    }
  }
  stars(
    [
      [0.618, 0.703],
      [0.569, 0.57],
      [0.507, 0.451],
      [0.452, 0.348],
      [0.476, 0.616],
      [0.376, 0.657],
      [0.698, 0.506],
      [0.781, 0.437],
    ],
    [
      [0, 1],
      [1, 2],
      [2, 3],
      [5, 4],
      [4, 1],
      [1, 6],
      [6, 7],
    ],
  );
  for (let i = 0; i < (compact ? 12 : 24); i++) {
    const x = (random() - 0.5) * 1.8,
      y = (random() - 0.5) * 1.56;
    const hue = random() < 0.76 ? pearl : gold;
    const a = room(x, y) * ramp(0.11, 0.45, Math.abs(x)) * (0.23 + random() * 0.65);
    point(x, y, 0, hue, a, 10 + random() * 7, 2);
    point(x, y, 0, hue, 0.23 * a, 29, 3);
  }

  // At the top of the climb a relief survey becomes a two-dimensional
  // celestial chart. Trace the river's changing banks like contour plates.
  const countAcross = compact ? 310 : 585;
  for (const sign of [-1, 1]) {
    for (let n = 0; n < (compact ? 9 : 14); n++) {
      yield;
      const band = n / (compact ? 9 : 14);
      for (let j = 0; j < countAcross; j++) {
        const y = 1.72 * (j / countAcross - 0.5);
        const bank = breadth(y);
        const spur = (0.32 + 0.125 * Math.sin(y * 11.1 + sign) + 0.071 * Math.cos(26 * y + band * 4.1)) * band;
        const x = river(y) + sign * (bank + 0.012 + spur + 0.008 * Math.cos(y * 57 + 9 * band));
        const end = ramp(0.879, 0.546, Math.abs(y)) * room(x, y);
        const v = (0.68 + 0.32 * Math.cos(y * 31 + sign + n)) * (1 - 0.81 * band);
        if (x * x + y * y > 0.776) continue;
        point(x, y, 0.009, n % 5 === 0 ? ice : indigo, end * v * (n === 0 ? 0.94 : 0.52), n === 0 ? 1.91 : 1.35);
      }
    }
  }
  // Gradations frame the survey without interrupting the station names.
  for (let i = 0; i < 180; i++) {
    const a = (i * Math.PI) / 90;
    const b = a + 0.015;
    const r = 0.883;
    const tick = i % 15 === 0 ? 0.044 : i % 5 === 0 ? 0.024 : 0.012;
    const x = Math.cos(a),
      y = Math.sin(a);
    const alpha = 0.6 * room(x * r, y * r);
    stroke([x * r, y * r], [x * (r - tick), y * (r - tick)], i % 15 === 0 ? gold : ice, alpha, 1.26);
    stroke([x * r, y * r], [r * Math.cos(b), r * Math.sin(b)], ice, 0.38 * alpha, 1.14);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(positions.subarray(0, count * 3), 3));
  geo.setAttribute('tint', new BufferAttribute(colours.subarray(0, count * 4), 4));
  geo.setAttribute('mark', new BufferAttribute(marks.subarray(0, count * 4), 4));
  return geo;
}

const vertexShader = /* glsl */ `
  attribute vec4 tint;
  attribute vec4 mark;
  uniform float phase,time,dpr,pixels,selected,opacity,flatten;
  uniform vec2 pointer;
  varying vec4 tone;
  varying float kind;

  void main(){
    vec3 p=position;
    float rnd=mark.z;
    kind=mark.y;
    float star=float(kind==2.);
    float mist=float(kind==3.);
    float water=float(kind==1.);
    // Recede into a flat chart, then wind the very same survey up as film.
    float departure=smoothstep(0.,1.,phase);
    float arc=sin(3.14159*departure);
    float angle=departure*1.32;
    vec2 rot=vec2(cos(angle),sin(angle));
    p.z*=1.-flatten;
    p.xy=mat2(rot.x,rot.y,-rot.y,rot.x)*p.xy;
    float distanceUp=position.y*1.36;
    p.x=mix(p.x,-distanceUp,departure);
    p.y=mix(p.y,.22*sin(distanceUp*5.)+position.x*.24,departure);
    p.y+=sin(3.14159*departure)*position.x*.38;
    p.z+=arc*(.46*cos(3.*position.y)+.74*position.x);
    p.xy+=pointer*p.z*.142;
    p.y+=water*.004*sin(time*.82+position.x*22.+position.y*31.);
    float ripple=.84+.16*sin(time*1.04+49.*rnd+position.y*14.);
    float w=mark.x;
    float intensity=tint.a*opacity;
    if(mark.w> -4.){
      float gap=selected-mark.w;
      float activePin=exp(-32.*gap*gap);
      w*=1.+.27*star*activePin+.22*mist*activePin;
      intensity*=.79+activePin*.66;
    }else{
      intensity*=mix(.91,ripple,water+.43*star);
    }
    vec4 pos=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*pos;
    float scale=length(modelViewMatrix[0].xyz)*projectionMatrix[1][1]*pixels*.5/max(.03,-pos.z);
    float size=mix(clamp(pow(scale/386.,.53),.81,1.78),clamp(scale/386.,.44,1.85),max(star,mist));
    intensity*=mix(.64,1.,smoothstep(146.,340.,scale));
    gl_PointSize=max(1.,dpr*size*w);
    tone=vec4(tint.rgb,intensity);
  }
`;
const fragmentShader = /* glsl */ `
  varying vec4 tone;
  varying float kind;
  void main(){
    vec2 a=abs(gl_PointCoord-.5)*2.;
    float r=dot(a,a);
    float cover=1.-smoothstep(.03,.99,r);
    if(kind>2.5 && kind<3.5) cover=exp(-5.8*r)*(1.-min(1.,r));
    if(kind>1.5 && kind<2.5){
      float ray=exp(-47.*min(a.x,a.y))*(1.-min(r,1.));
      cover=exp(-r*84.)+ray+.13*exp(-r*6.);
    }
    gl_FragColor=vec4(tone.rgb,min(1.,cover*tone.a));
  }
`;

export function* createAtlas(compact = false) {
  const root = new Group();
  const uniforms = {
    phase: { value: 0 },
    flatten: { value: 0 },
    time: { value: 0 },
    dpr: { value: 1 },
    pixels: { value: 0 },
    selected: { value: 0 },
    opacity: { value: 1 },
    pointer: { value: new Vector2() },
  };
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
    vertexShader,
    fragmentShader,
    uniforms,
  });
  const geometry = yield* survey(compact);
  const map = new Points(geometry, material);
  map.frustumCulled = false;
  root.add(map);
  return {
    root,
    update(view: View) {
      map.visible = view.opacity > 0;
      uniforms.phase.value = view.phase;
      uniforms.flatten.value = view.flatten;
      uniforms.dpr.value = view.dpr;
      uniforms.time.value = view.time;
      uniforms.pixels.value = view.height;
      uniforms.selected.value = view.selected;
      uniforms.opacity.value = view.opacity;
      uniforms.pointer.value.set(view.pointerX, view.pointerY);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
