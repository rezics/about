import { Group } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom, type Ink } from './ink';

const vertex = /* glsl */ `
  attribute vec4 grain;
  attribute vec4 run;
  void main() {
    vec3 spot=position;
    float seed=grain.x;
    float light=grain.y;
    float dust=grain.z;
    float drift=run.w;
    float breath=sin(clock*.42+spot.y*15.+spot.x*3.+seed*4.);
    float billow=sin(spot.x*7.+spot.y*11.-clock*.57);
    float scatter=dust*(.38+.38*billow+.26*breath);
    float fall=smoothstep(.018,.56,page+.051*breath-.075*spot.x);
    float lift=fall*(.032+.39*dust)*(.74+.53*seed);
    spot.x+=scatter*(.051+.031*sin(clock*.7+seed*26.))+lift*(.41+sin(seed*51.));
    spot.y+=scatter*(.055*drift+.021*breath)+lift*(.24+.81*cos(seed*61.));
    spot.z+=scatter*.046+lift*drift;
    vec4 eye=modelViewMatrix*vec4(spot,1.);
    vec4 clip=projectionMatrix*eye;
    vec2 d=clip.xy/max(.01,clip.w)-hand.xy;
    d.x*=screenPx.x/screenPx.y;
    float dist=length(d);
    float part=hand.z*(.3+.7*dust)*exp(-16.*dist*dist);
    clip.xy+=d*part*clip.w*.24;
    // Detached type from both eaves streams over the tracks while the
    // camera clears the lintel. The lower sweep follows the engine's smoke.
    float peel=step(.892,seed)*smoothstep(.14,.364,page+.023*drift);
    if(peel>0.){
      float lane=step(0.,position.x);
      float u=fract((seed-.892)*9.259+.11*drift+clock*.037);
      float roll=6.283185*u+clock*.19+page*8.;
      float x=mix(-1.18,1.17,u)+.075*drift;
      float gust=sin(roll+lane*1.75);
      float y=.32+.22*gust+.14*lane-.59*smoothstep(.29,.558,page);
      y+=(.055+.083*abs(gust)+.23*dust)*drift;
      clip=mix(clip,vec4(x,y,.25,1.),peel);
    }
    gl_Position=clip;
    float mag=1.452/max(.085,-eye.z);
    float unit=clamp(pow(screenPx.y/810.,.67),.65,1.55);
    float letter=step(.5,run.y);
    float size=mix((1.04+seed*1.15)*(.93+.5*dust),run.y,letter);
    size*=unit*pow(mag,.72);
    size=mix(size,(letter>.5?run.y*1.78:1.26+1.61*grain.y)*unit,peel);
    vec3 hue=mix(ink,vec3(.34,.46,.605),light*.77);
    hue=mix(hue,red,run.z);
    float alpha=grain.w*(.89+.11*breath)*(1.-smoothstep(.27,.68,page))*(1.-.75*lift);
    alpha*=1.-peel*(.02+.98*smoothstep(.338,.474,page));
    paint(hue,alpha,size,mix(-1.,run.x,letter),drift*(fall*.55+scatter*2.0),dust*.25);
  }
`;

// The eaves are stratified runs of type. Their edges are densest at the
// underside. Loose individual letters follow the wind off the two ends.
export function createThreshold(ink: Ink, compact: boolean) {
  const root = new Group();
  const random = seedRandom(5173);
  const signed = () => random() * 2 - 1;
  const pos: number[] = [],
    grains: number[] = [],
    runs: number[] = [];
  const density = compact ? 0.54 : 1;
  const text = 'Night on the Galactic Railroad  ·  REZICS  ·  Kenji Miyazawa  ·  ';
  const grain = (
    x: number,
    y: number,
    z: number,
    value: number,
    opacity: number,
    red: number,
    loose: number,
    line = 0,
  ) => {
    const wind = random() ** 4 * loose;
    const edge = Math.abs(x) + wind;
    const spill = random() ** 7 * (edge > 0.94 ? 1.56 : 0.74);
    const drift = signed();
    const word = random() < 0.064 + wind * 0.25 || line > 0;
    const width = line || (word ? 5.8 + 10 * random() ** 2 : 0);
    x += 0.008 * signed() * loose + (0.065 * signed() + 0.072) * wind + signed() * spill * 0.043;
    y += 0.007 * signed() * loose + (0.122 * drift + 0.027) * wind + spill * 0.021 * signed();
    z += (0.009 + 0.16 * wind) * signed();
    pos.push(x, y - 0.31, z);
    grains.push(random(), value, wind, opacity * (1 - 0.37 * wind) * (compact ? 1.25 : 1));
    const char = text[Math.floor(random() * text.length)]!;
    runs.push(ink.type.get(char)?.id ?? 0, width, red, drift);
  };
  for (const sign of [-1, 1]) {
    // The open centre remains entirely empty, even when seen from below.
    for (let i = 0; i < 19300 * density; i++) {
      const y = random() * 0.945;
      const angle = random() * Math.PI * 2;
      const u = Math.cos(angle);
      const radius = (0.034 - y * 0.006) * (random() < 0.57 ? 1 : Math.sqrt(random()));
      const x = sign * (0.616 - 0.036 * y) + u * radius;
      const cloud = 0.43 + 0.5 * Math.sin(37 * y + u * 2 + sign * 7) + 0.29 * Math.sin(83 * y);
      const alpha = (0.37 + 0.53 * random()) * (0.74 + cloud * 0.22) * step(0.021, 0.36, y);
      grain(
        x,
        y,
        Math.sin(angle) * radius,
        0.36 + 0.32 * u + 0.32 * random(),
        alpha,
        random() < 0.018 ? 0.85 : 0,
        random() < 0.65 ? 0.093 : 0.95 + 0.68 * cloud,
      );
    }
  }
  // Each course has its own curvature and cloud of escaped ink.
  for (const [count, half, level, depth, lift, band] of [
    [23800, 1, 0.956, 0.045, 0.081, 0],
    [15400, 0.977, 0.925, 0.026, 0.069, 1],
    [13100, 0.807, 0.803, 0.035, 0.001, 2],
  ] as const) {
    for (let i = 0; i < count * density; i++) {
      const x = signed() * half;
      const v = signed();
      const k = Math.abs(x) / half;
      const y = level + lift * Math.pow(k, 2.55) + v * (depth + lift * k ** 4 * 0.2) * 0.5;
      const patch = Math.sin(x * 17.37 + v + band) * 0.29 + Math.cos(x * 32) * 0.2;
      const loose = random() < 0.54 ? 0.083 : 0.68 + 0.4 * patch + 0.67 * k ** 3;
      const warm = band === 1 ? 0.54 + 0.46 * random() : random() < 0.046 ? 1 : 0;
      grain(
        x,
        y,
        signed() * 0.044,
        0.27 + 0.25 * v + 0.48 * random(),
        (0.34 + 0.59 * random()) * (0.92 + patch * 0.22),
        warm,
        loose,
      );
    }
  }
  for (let i = 0; i < 1600 * density; i++) {
    grain(signed() * 0.026, 0.809 + random() * 0.112, signed() * 0.022, random(), 0.61, random() < 0.12 ? 1 : 0, 0.11);
  }
  const gate = ink.points(pos, { grain: [4, grains], run: [4, runs] }, vertex, 12);
  root.add(gate);
  return {
    root,
    update(frame: Frame) {
      const t = frame.progress * 7;
      root.visible = t < 0.68;
      if (!root.visible) return;
      const a = frame.width / frame.height;
      const fold = step(0, 0.58, t);
      const portrait = step(0.7, 1.38, a);
      const half = Math.min(a * (0.574 - 0.121 * portrait), 0.976);
      const h = 0.654 - portrait * 0.023;
      // Unit height of the viewport is one world unit for this camera.
      const push = frame.pointer.x * 0.013;
      root.scale.set(half, h, half);
      root.position.set(
        -0.032 * step(1, 1.77, a) * Math.sin(0.19) + push * (1 - fold),
        -0.094 + frame.pointer.y * 0.008,
        fold * 1.68,
      );
      root.rotation.set(
        0.035 + 0.022 * fold,
        -0.099 * portrait + 0.034 * frame.pointer.x + fold * 0.09,
        0.012 * portrait,
      );
    },
  };
}
