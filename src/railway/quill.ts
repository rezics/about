import { Group, Matrix4, PerspectiveCamera, Vector3 } from 'three';
import { lines, openings } from '../content/railway.en';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom, type Ink } from './ink';
import { printArea } from './layout';

type Print = [x: number, y: number, z: number, density: number, pigment: number, mark: number];
type Rand = () => number;
const { sin, cos, PI, abs, floor, pow } = Math;
const centered = (r: Rand) => r() + r() + r() - 1.5;

function shaft(t: number, side: number, z: number) {
  const x = -0.602 + t * (0.97 + 0.455 * t);
  const y = -0.484 + t * (1.838 - 0.684 * t);
  const dx = 0.97 + t * 0.91;
  const dy = 1.838 - 1.368 * t;
  const w = side / Math.hypot(dx, dy);
  return [x - w * dy, y + w * dx, z + 0.178 * sin(PI * t) + 0.056 * cos(2 * PI * t)] as const;
}

function spine(t: number, side: number, z: number, ink: number, pigment: number): Print {
  const [x, y, depth] = shaft(t, side, z);
  return [x, y, depth, ink, pigment, 0];
}

function baseline(x: number, line: number) {
  return -0.513 + 0.065 * sin(4.4 * (x + 0.6) + line * 0.072) - 0.027 * sin(x * 7 + 4.2) - line * 0.039;
}

function typeset(ink: Ink, prompt: string) {
  const points: Print[] = [];
  for (let row = 0; row < lines.length; row++) {
    const text = row ? lines[(row + 1) % lines.length]! : prompt;
    let x = row ? -0.995 + 0.054 * sin(row * 1.41) : -0.6;
    for (const letter of text) {
      const type = ink.type.get(letter)!;
      const next = x + type.advance * (row === 0 ? 0.057 : 0.049);
      if (next > 1.03) break;
      if (letter !== ' ') {
        const center = (x + next) / 2;
        const strength = (1.34 - 0.092 * row) * (1 - 0.948 * abs(center) ** 3);
        points.push([
          center,
          baseline(center, row),
          0.042 + 0.029 * sin(x * 3),
          strength,
          row ? 0.64 : 1.37,
          type.id + 1,
        ]);
      }
      x = next;
    }
  }
  return points;
}

function feather(r: Rand, i: number): Print {
  if (i % 9 === 0) {
    const x = 2.08 * r() - 1.04;
    const row = 6.69 * r();
    const y = baseline(x, row);
    const scatter = centered(r) * (0.019 + r() ** 9 * 0.157);
    return [x, y + scatter, 0.042 * sin(4 * x + row * 0.31), 0.153 * (1 - abs(x) ** 4), row < 1.3 ? 1.28 : 0.2, 0];
  }
  const q = r();
  if (q < 0.09) {
    const t = 0.136 + 0.864 * r();
    const side = (r() < 0.5 ? 1 : -1) * (0.0057 + 0.009 * r()) * (1 - t);
    return spine(t, side, 0.016, 0.92, side > 0 ? 0.88 : 1.51);
  }
  if (q < 0.17) {
    const t = r();
    const tip = t * 0.145;
    const span = t < 0.81 ? pow(t, 0.8) : 0.87 - (t - 0.81) * 2;
    const side = 0.057 * span * (0.102 + r() * 0.875) * (r() < 0.5 ? -1 : 1);
    return spine(tip, side, 0.044, 0.85, t < 0.12 || t > 0.86 ? 1.37 : 0.89);
  }
  const next = r() < 0.515 ? 1 : -1;
  const index = floor(216 * r());
  const root = 0.217 + ((index + r() * 0.32) * 0.782) / 216;
  const t = (root - 0.217) / 0.783;
  const spread = pow(sin(PI * pow(t, 0.88)), 0.9 + 0.204 * t);
  const down = 1 - Math.min(1, t * 6);
  const gap = sin(index * 0.498 + next) + 0.3 * sin(index * 7.18);
  const edge = gap > 1.12 ? 0.61 : 1 + 0.071 * gap + 0.018 * sin(7 * t);
  const v = r();
  const drift = 0.012 * (1 - v) + 0.312 * spread + 0.156 * down;
  const side = (1 - t) * 0.012 + v * edge * drift * (next < 0 ? 0.71 : 1.1);
  const length = root + v * (0.21 + next * 0.084) * (1 - root) ** 1.02 - 0.002;
  const z = 0.149 * sin(v * PI) * spread + next * 0.19 * side;
  const tone = next < 0 ? 0.46 : 0.78;
  const density = 0.52 + 0.32 * sin(index * 2.4);
  const glint = (v > 0.72 && next < 0 && index % 22 < 6) || (t > 0.79 && v > 0.93);
  const tuft = 0.0014 + 0.032 * pow(r(), 16) + down * 0.031;
  const point = spine(length, next * side, z, density, glint ? 1.45 : tone);
  point[0] += centered(r) * tuft;
  point[1] += centered(r) * tuft;
  return point;
}

const vertex = /* glsl */ `
  attribute vec4 nib;
  uniform float phase, opacity, bulk;
  uniform mat4 station;
  void main() {
    vec3 p=position;
    float seed=nib.w;
    // Each barb has its place in an arch. Keep that order as the canopy
    // folds into a pen, then opens into the rails at the returning station.
    float arrival=1.-smoothstep(-.484,-.097,phase+.066*p.y-.026*seed);
    float departure=smoothstep(.182,.493,phase+.065*p.y+.015*seed);
    float s=arrival+departure;
    if(nib.z>.5) s*=smoothstep(.34,.48,phase)+1.-smoothstep(-.29,-.18,phase);
    float leaf=smoothstep(-.444,-.28,p.y);
    p.y+=mix(.012*sin(p.x*6.-clock),.022*sin(clock*.92+p.x),leaf);
    p.x+=.048*leaf*sin(clock*.55)*(p.y+.28);
    vec4 eye=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    float trace=fract(39.*seed);
    float strand=2.*(floor(seed*39.)+.5)/39.-1.;
    float fleck=fract(798.315*seed)-.5;
    float u=.423+.446*p.x+.317*p.y+.054*fleck;
    float x=2.34*u-1.107;
    float tall=1.-step(1.08,screenPx.x/screenPx.y);
    float drift=phase+sin(clock*.37+strand)*.058;
    float arch=1.-smoothstep(-.75,-.434,phase);
    float run=smoothstep(.381,.654,phase+.055*trace-.025*u);
    float flex=.7*x+.22*sin(5.17*x+5.13*drift+2.)+.13*cos(3.72*x);
    float incoming=mix(flex,.77-1.58*x*x,arch);
    float outgoing=-.32-.31*x+.225*sin(4.63*x+5.27*drift+.095);
    float y=mix(incoming,outgoing,step(0.,phase));
    float flutter=sin(x*4.+drift*6.37+strand*.8);
    y+=strand*(.21+.17*flutter)+.083*sin(strand*3.12+7.*drift-4.88*x);
    y+=fleck*(.005+.073*pow(trace,6.));
    y+=.03*sin(43.15*strand)*(.5+.5*flutter);
    vec2 skyPos=vec2(x,y*(1.-.47*tall)-.235*tall);
    if(run>0.){
      float d=clamp(u,0.,1.);
      vec4 rail=station*vec4(.852*sign(strand)+strand*.145,.18+.06*fleck,1.-62.*d*d,1.);
      skyPos=mix(skyPos,rail.xy/rail.w,run);
    }
    gl_Position.xy=mix(gl_Position.xy,skyPos*gl_Position.w,s);
    float scale=.5*screenPx.y*projectionMatrix[1][1]*length(modelViewMatrix[0].xyz)/max(.05,-eye.z);
    float hot=step(1.,nib.y);
    vec3 cold=mix(vec3(.23,.54,.93),vec3(.88,.98,1.),nib.y);
    vec3 day=mix(vec3(.284,.467,.692), vec3(.017,.074,.192),nib.y);
    vec3 shadeInk=mix(mix(day,red,hot),mix(cold,vec3(1.,.78,.38),hot),sky);
    float alpha=nib.x*(.84+.26*sin(clock*1.37+seed*140.))*(.68+.46*seed);
    float size=(1.17+.93*seed)*clamp(pow(scale/367.,.66),.59,1.42)*bulk;
    float letter=step(.5,nib.z)*(1.-smoothstep(.05,.35,s));
    float wave=smoothstep(0.,.78,s);
    float flare=step(.994,trace);
    float etched=step(.825,fract(14.86*strand));
    float rib=step(.70,fract(23.72*strand));
    vec3 blue=mix(vec3(.033,.105,.298),vec3(.17,.427,.774),.5+.5*strand);
    vec3 gold=mix(vec3(1.,.485,.15),vec3(1.,.912,.607),trace);
    vec3 luminous=mix(mix(vec3(.11,.468,1.),vec3(.954,.995,1.),min(1.,trace+.27*rib)),gold,etched);
    vec3 stroke=mix(mix(blue,red,etched),luminous,smoothstep(.19,.54,sky));
    shadeInk=mix(shadeInk,stroke,wave);
    size=mix(size,(1.-.25*tall)*bulk*(1.21+1.2*trace+.48*rib+14.*flare)*clamp(screenPx.y/900.,.73,1.49),wave);
    alpha=mix(alpha,(.31+.6*trace+.26*etched+.15*rib)*(.8+.2*sin(32.14*strand+clock*.8)),wave);
    alpha*=1.-.94*smoothstep(.19,.96,run+.133*seed);
    alpha*=1.-.32*tall*wave;
    float slope=.27*cos(4.4*(p.x+.6))-.19*cos(7.*p.x+4.2);
    if(letter>.1) size=clamp(scale*mix(.049,.057,hot),4.,32.)*letter;
    float shape=letter>.12?nib.z-1.:-1.-step(.61,wave)*flare;
    paint(shadeInk,opacity*alpha,size,shape,slope*letter,.33);
  }
`;

export function* createQuill(compact: boolean, ink: Ink) {
  const first = typeset(ink, openings[0]!);
  const second = typeset(ink, openings[1]!);
  const still = typeset(ink, lines[1].split('.')[0] + '.');
  const capacity = Math.max(first.length, second.length, still.length);
  const count = compact ? 35_000 : 78_000;
  const pos: number[] = [],
    nib: number[] = [];
  const r = seedRandom(82639);
  const blank: Print = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < count; i++) {
    if (i % 1200 === 0) yield;
    const p = i < capacity ? (still[i] ?? blank) : feather(r, i);
    pos.push(p[0], p[1], p[2]);
    nib.push(p[3], p[4], p[5], r());
  }
  const strokes = ink.points(pos, { nib: [4, nib] }, vertex, 2);
  const phase = { value: 0 },
    opacity = { value: 1 };
  const station = { value: new Matrix4() };
  strokes.material.uniforms = {
    ...strokes.material.uniforms,
    phase,
    opacity,
    station,
    bulk: { value: compact ? 1.32 : 1 },
  };
  let written = still;
  function write(next: Print[]) {
    if (next === written) return;
    written = next;
    const { position, nib } = strokes.geometry.attributes;
    for (let i = 0; i < capacity; i++) {
      const p = next[i] ?? blank;
      position!.setXYZ(i, p[0], p[1], p[2]);
      nib!.setXYZ(i, p[3], p[4], p[5]);
    }
    for (const attr of [position!, nib!]) {
      if ('addUpdateRange' in attr) attr.addUpdateRange(0, capacity * attr.itemSize);
      attr.needsUpdate = true;
    }
  }
  const root = new Group();
  root.add(strokes);
  const camera = new PerspectiveCamera(38, 1, 0.015, 55);
  const tip = new Vector3();
  camera.position.z = 5;
  const focal = 0.5 / Math.tan((19 * PI) / 180);
  return {
    root,
    camera,
    update(frame: Frame, at: number, fade: number, arrival?: PerspectiveCamera) {
      if (arrival) station.value.multiplyMatrices(arrival.projectionMatrix, arrival.matrixWorldInverse);
      const { width, height, pointer, time } = frame;
      const { x, y, span } = printArea(width, height);
      const end = step(0.15, 0.71, at);
      write(frame.place === undefined ? still : frame.place ? second : first);
      camera.setViewOffset(width, height, (width / 2 - x) * (1 - end), height / 2 - y, width, height);
      root.scale.setScalar(((2.67 * span) / (height * focal)) * (1 + end * 0.31));
      root.rotation.set(
        pointer.y * 0.116 - 0.033 * sin(time * 0.27),
        -pointer.x * 0.126 - 0.042 * cos(time * 0.33) + 0.75 * step(-0.09, -0.68, at),
        -0.19 * end,
      );
      phase.value = at;
      opacity.value = fade;
      camera.updateMatrixWorld();
      // Guide the light down the shaft, then across the first written line.
      const along = 0.94 * (1 - step(-0.56, 0.026, at));
      tip.set(...shaft(along, 0, 0.03));
      const writeLine = step(0.02, 0.49, at);
      tip.x += 0.977 * writeLine;
      tip.y += (baseline(tip.x, 0) + 0.036 - tip.y) * step(0.02, 0.11, at);
      root.localToWorld(tip).project(camera);
      return { x: 0.5 + 0.5 * tip.x, y: 0.5 - 0.5 * tip.y };
    },
    // Shared ink owns the glyph atlas, geometry and material.
    dispose() {
      root.clear();
    },
  };
}
