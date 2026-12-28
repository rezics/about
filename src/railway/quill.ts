import { Group, Matrix4, PerspectiveCamera, Vector2 } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom, type Ink } from './ink';
import { page, type Manuscript } from './manuscript';
import type { Hall } from './hall';
import { quillSpan, writing } from './layout';

type Print = [x: number, y: number, z: number, density: number, pigment: number];
type Rand = () => number;
const { sin, cos, PI, floor, pow } = Math;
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
  return [x, y, depth, ink, pigment];
}

function feather(r: Rand): Print {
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
  attribute vec3 nib;
  uniform mat4 track;
  uniform vec2 signal;
  uniform float opacity, bulk;
  ${page}
  void main() {
    vec3 p=position;
    float seed=nib.z;
    float t=phase+2.;
    float drift=fract(793.63*seed);
    float lift=smoothstep(1.235,1.644,t);
    float settle=smoothstep(.537,.725,t);
    float spine=clamp(dot(p.xy+vec2(.602,.484),vec2(.424,.344)),0.,1.);
    p.y+=spine*.021*sin(clock*.92+p.x);
    p.x+=spine*.048*sin(clock*.55)*(p.y+.28);
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 tip=projectionMatrix*modelViewMatrix*vec4(-.602,-.484,.056,1.);
    vec4 clip=projectionMatrix*eye;
    vec2 feather=clip.xy/clip.w-tip.xy/tip.w;
    // The filament at the vanishing point is the nib. It stays on the
    // opening line, even if the visitor reverses a stroke or turns the phone.
    vec4 word=nibPoint();
    vec2 writing=word.xy/word.w+framePage(word);
    float phone=1.-step(1.08,screenPx.x/screenPx.y);
    vec2 touch=mix(signal,writing,settle);
    touch+=vec2(-.097,-.042)*sin(3.14159*settle);
    touch+=vec2(.015,.029)*smoothstep(1.,1.197,t)+vec2(.93,.83)*lift;
    vec2 outPos=touch+feather;
    float weight=nib.x*(.84+.26*sin(clock*1.37+seed*140.))*(.68+.46*seed);
    float hot=step(1.,nib.y);
    vec3 day=mix(vec3(.284,.467,.692), vec3(.017,.074,.192),nib.y);
    vec3 shadeInk=mix(day,red,hot);
    float scale=.5*screenPx.y*projectionMatrix[1][1]*length(modelViewMatrix[0].xyz)/max(.05,-eye.z);
    float size=(1.17+.93*seed)*clamp(pow(scale/367.,.66),.66,1.42)*bulk;
    float shape=-1.;
    if(t<.86) {
      // Sample the physical rails under the last vault, then let each
      // grain lift off its own rail into one side of the feather.
      float side=seed<.5?-1.:1.;
      float age=(t-.236)*2.62+.041*(spine-.4)+.266*(drift-.54);
      float run=smoothstep(.0,.493,age);
      float air=smoothstep(.399,.913,age);
      float sideWind=fract(174.65*seed)-.5;
      float h=fract(71.9*seed)-.5;
      float depth=2.2/(1.-.955*run);
      vec3 rail=vec3(.852*side+.017*h,.18, -depth);
      rail.xy+=vec2(sideWind,h)*(.045+.78*run)*drift;
      vec4 road=track*vec4(rail,1.);
      vec2 railPos=mix(road.xy/road.w,signal,smoothstep(.242,.509,age));
      float wisp=sin(seed*43.+air*3.42);
      vec2 curl=vec2((.044*h+.012*wisp)*mix(1.,1.73,phone),.049*sideWind+.017*h);
      outPos=mix(railPos,outPos,air)+sin(3.14159*air)*curl;
      vec3 light=mix(vec3(.995,.967,.952),vec3(1.,.834,.62),drift);
      float dark=smoothstep(.492,.568,t+.087*h)*smoothstep(.15,.86,air);
      shadeInk=mix(light,shadeInk,dark);
      weight=mix(.052+.104*drift,weight,smoothstep(.05,.87,air));
      weight*=smoothstep(.01,.16,age);
      float star=step(.992,drift)*(1.-air);
      size+=star*9.;
      if(star>.7)shape=-2.;
    }
    gl_Position=vec4(outPos,0.,1.);
    paint(shadeInk,opacity*weight,size,shape,0.,.33);
  }
`;

export function* createQuill(compact: boolean, ink: Ink, script: Manuscript) {
  const count = compact ? 35_000 : 78_000;
  const pos: number[] = [],
    nib: number[] = [];
  const r = seedRandom(82639);
  for (let i = 0; i < count; i++) {
    if (i % 1200 === 0) yield;
    const p = feather(r);
    pos.push(p[0], p[1], p[2]);
    nib.push(p[3], p[4], r());
  }
  const strokes = ink.points(pos, { nib: [3, nib] }, vertex, 2);
  const opacity = { value: 1 },
    track = { value: new Matrix4() },
    signal = { value: new Vector2() };
  strokes.material.uniforms = {
    ...strokes.material.uniforms,
    ...script.uniforms,
    track,
    signal,
    opacity,
    bulk: { value: compact ? 1.32 : 1 },
  };
  const root = new Group();
  root.add(strokes);
  const camera = new PerspectiveCamera(38, 1, 0.015, 55);
  camera.position.z = 5;
  const focal = 0.5 / Math.tan((19 * PI) / 180);
  return {
    root,
    camera,
    update(frame: Frame, at: number, fade: number, station?: Hall) {
      const { width, height, pointer, time } = frame;
      const release = step(0.235, 0.644, at);
      const grow = 0.54 * step(-0.653, -0.369, at) + 0.46 * step(-0.44, -0.143, at);
      const land = step(-0.55, -0.163, at);
      const advance = writing(at + 6);
      const span = quillSpan(width, height, advance);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      root.scale.setScalar(((2.67 * span) / (height * focal)) * (0.067 + 0.933 * grow) * (1 - release * 0.44));
      root.rotation.set(
        pointer.y * 0.083 - 0.033 * sin(time * 0.27) + 0.25 * (1 - land),
        -pointer.x * 0.093 - 0.042 * cos(time * 0.33) + 0.6 * (1 - land) - release * 0.59,
        0.671 * (1 - land) + (0.015 + 0.243 * advance) * land - 0.496 * release,
      );
      if (station) {
        signal.value.set(station.signal.x, station.signal.y);
        track.value
          .makeTranslation(0, 0, station.camera.position.z)
          .premultiply(station.camera.matrixWorldInverse)
          .premultiply(station.camera.projectionMatrix);
      }
      opacity.value = fade;
      camera.updateMatrixWorld();
    },
    // Shared ink owns the glyph atlas, geometry and material.
    dispose() {
      root.clear();
    },
  };
}
