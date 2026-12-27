import { AdditiveBlending, Group, PerspectiveCamera } from 'three';
import { footage, pressing } from '../content/railway.en';
import { portrait, step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { ribbon } from './ribbon';
import { seedRandom, type Ink } from './ink';

const { PI, sin, cos } = Math;
const tau = 2 * PI;

// The red star on the far bank settles in the paper label. The grooves and
// spool are sampled on the same spindle, so either choice gets the same shot.
const plate = /* glsl */ `
  ${ribbon}
  attribute vec4 mark;
  uniform float phase, opacity, bulk, reel;
  void main() {
    float part = mark.x;
    float a = mark.y;
    float seed = mark.z;
    float dust = mark.w;
    float r = length(position.xy);
    float time = .076*clock;
    float label = 1.-smoothstep(.336,.35,r);
    float letter = step(9.,part);
    float hue = .5+.5*sin(a*7.+r*93.+seed*11.);
    float arrive=1.-smoothstep(-.75,-.064,phase+.086*(.5-r)+.05*seed);
    float depart=smoothstep(.115,.69,phase+.107*r-.04*seed);
    float spin = (reel>.5 ? .046 : .085) * clock;
    float rot = .058*sin(time*3.)+1.67*arrive-.95*depart;
    if(part<.5&&r>.349)rot+=spin;
    if(reel>.5&&part>=3.&&part<7.)rot+=spin;
    vec3 p=position;
    float phaseAngle=rot+a;
    float jitter=sin(clock*.35+seed*23.);
    p.xy = mat2(cos(rot),sin(rot),-sin(rot),cos(rot))*p.xy;
    p.z+=.0017*jitter;
    // Dissolve the station's dust into a loose spiral before it settles.
    float opening=(1.-letter)*arrive;
    float yaw=2.45*opening*(r-.4)+opening*1.82*dust;
    p.xy=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw))*p.xy;
    p.xy*=1.+opening*(.19+1.9*dust);
    p.z+=opening*((seed-.47)*1.24+.44*sin(a*3.+r*8.+jitter*.13));
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*eye;
    float tall=1.-step(1.08,screenPx.x/screenPx.y);
    float loosen=depart*(1.-letter);
    vec2 stream=manuscript(phase-1.,fract(a*.159155+.125*r),seed);
    clip.xy=mix(clip.xy,stream*clip.w,loosen);
    gl_Position=clip;

    float px=screenPx.y*.5*projectionMatrix[1][1]*length(modelViewMatrix[0].xyz)/max(.03,-eye.z);
    float pulse=.87+.13*sin(clock*1.31+seed*76.);
    float sheen=.5+.5*cos(phaseAngle*2.-.76+.25*sin(.27*clock)+.24*sin(4.*r));
    float bright=pow(sheen,14.);
    float accent=smoothstep(.31,.91,sheen);
    float groove=fract(r*27.);
    float rays=pow(.5+.5*sin(phaseAngle*2.0+.11),38.);
    float grain=.35+.7*dust;
    vec3 pearl=vec3(.912,.956,1.);
    vec3 cobalt=vec3(.132,.37,.84);
    vec3 fire=vec3(.997,.25,.091);
    vec3 brass=vec3(1.,.705,.291);
    vec3 tone=mix(cobalt,pearl,.14+.57*bright+.27*hue);
    float alpha=(.154+.64*bright+.159*groove+.12*rays)*grain;
    float size=(1.4+1.24*pow(seed,3.))*clamp(pow(px/338.,.55),.69,1.28)*bulk;
    float symbol=-1.;
    float tilt=0.;
    float lit=.15+.67*bright+.21*accent;
    if(part<.5){
      if(reel>.5) {
        float spokes=abs(fract(phaseAngle*.95493-spin*.95493+.5)-.5);
        if(r<.806&&r>.28) {
          alpha*=.37;
          if(spokes<.29) alpha=0.;
        }
        if(r<.285) {tone=mix(vec3(.11,.37,.54),cobalt,seed);alpha*=.72;}
      }else if(label>.5){
        tone=mix(fire,brass,.11*hue+.08*rays);
        alpha=(.45+.17*sheen)*grain;
      }
      if(seed>.9984&&r>.36){size=(13.+18.*hue)*bulk;symbol=-2.;alpha+=.439;}
    }else if(part==1.) {
      tone=mix(pearl,brass,step(.999,r));
      alpha=(.47+.45*bright)*grain;
    }else if(part==2.) {
      tone=mix(cobalt,pearl,accent);
      alpha=grain*(.16+.62*lit);
      if(r<.44){tone=mix(brass,pearl,hue*.32);alpha*=1.33;}
      if(reel>.5&&r<.806&&r>.279)alpha=0.;
    }else if(part<7.){
      tone=mix(cobalt,pearl,.39+.55*accent);
      alpha=(.69+.66*bright)*grain*reel;
      if(part==4.){tone=brass;alpha*=.76;}
      if(part==5.) {alpha*=.84; tone=vec3(.36,.659,.99);}
    }else if(part<9.) {
      alpha=(part==8.?reel:1.-reel)*grain;
      tone=mix(brass,pearl,seed*.22);
    }else{
      symbol=part-9.;
      size=px*dust*.97;
      // Project the tangent of the same baseline as the type.
      vec4 along=projectionMatrix*modelViewMatrix*vec4(cos(rot),sin(rot),0.,0.);
      vec2 dir=(along.xy*clip.w-clip.xy*along.w)*screenPx.xy;
      tilt=atan(dir.y,dir.x);
      tone=vec3(1.,.943,.733);
      alpha=(a<.5?1.-reel:reel)*1.56*(1.-smoothstep(.02,.22,arrive+depart));
    }
    if(letter<.5) {
      alpha*=1.-.77*arrive;
      alpha=mix(alpha,.203+.32*dust,loosen);
      tone=mix(tone,mix(vec3(.099,.279,.53),vec3(.798,.17,.06),step(.89,seed)),loosen*(1.-sky));
      float field=1.-smoothstep(.24,.5,clip.x/clip.w+.82);
      alpha*=1.-.8*field*(1.-tall);
      alpha*=1.-.84*tall*smoothstep(.148,.41,clip.y/clip.w);
    }
    paint(tone,opacity*alpha*pulse,size,symbol,tilt,.316);
  }
`;

export function* createArchive(compact: boolean, ink: Ink) {
  const random = seedRandom(8152);
  const density = compact ? 0.42 : 1;
  const positions: number[] = [],
    values: number[] = [];
  function grain(r: number, a: number, z: number, part: number, cx = 0, cy = 0) {
    const rr = r + (random() + random() - 1) * 0.0033;
    positions.push(cx + rr * cos(a), cy + rr * sin(a), z + 0.003 * (random() - 0.5));
    values.push(part, a, random(), random());
  }
  function ring(radius: number, z: number, part: number, cx = 0, cy = 0) {
    const count = Math.ceil(3120 * density * radius);
    for (let i = 0; i < count; i++) grain(radius, ((i + random()) / count) * tau, z, part, cx, cy);
  }
  // One spiral, with occasional gaps separating the tracks.
  for (let lap = 0; lap < 124; lap++) {
    if (lap % 5 === 0) yield;
    const r = 0.029 + lap * 0.00782;
    if ([47, 48, 66, 89, 90, 111, 112].includes(lap)) continue;
    const n = Math.round((332 + 1040 * r) * density);
    for (let i = 0; i < n; i++) {
      const u = (i + random()) / n;
      grain(r + 0.00782 * u, tau * u, 0.0, 0);
    }
  }
  for (const r of [0.029, 0.054, 0.34, 0.362, 0.394, 0.547, 0.724, 0.89, 0.948]) ring(r, 0.002, 2);
  for (const z of [-0.044, -0.025, 0]) ring(1, z, 1);
  for (let k = 0; k < 7600 * density; k++) grain(0.9994, random() * tau, -0.047 * random(), 0);
  yield;
  // Twin flanges around the film, six punched openings and a brass hub.
  for (const r of [0.253, 0.277, 0.782, 0.812, 0.868, 0.979]) ring(r, 0.063, 3);
  for (const z of [-0.135, -0.086]) ring(1, z, 3);
  for (let k = 0; k < 6; k++) {
    const a = (k * PI) / 3;
    const x = 0.536 * cos(a),
      y = 0.536 * sin(a);
    ring(0.217, 0.067, 3, x, y);
    ring(0.212, 0.041, 5, x, y);
    for (let i = 0; i < 1530 * density; i++) {
      const t = random() * tau;
      grain(0.217, t, -0.044 + 0.101 * random(), 5, x, y);
    }
    ring(0.019, 0.063, 4, 0.751 * cos(a + 0.52), 0.751 * sin(a + 0.52));
    yield;
  }
  for (let i = 0; i < 66; i++) {
    const angle = (i * tau) / 66;
    for (let j = 0; j < 34 * density; j++) grain(0.902 + random() * 0.036, angle + 0.012 * (random() - 0.5), 0.063, 4);
  }
  for (const [part, r] of [
    [7, 0.313],
    [7, 0.323],
    [8, 0.245],
    [8, 0.078],
    [8, 0.047],
  ] as const)
    ring(r, 0.073, part);
  for (const mode of [0, 1]) {
    const text = mode ? footage : pressing;
    for (const [row, line] of text.entries()) {
      const glyphs = [...line].map((c) => ink.type.get(c)!);
      const size = (mode ? 0.425 : 0.548) / glyphs.reduce((s, g) => s + g.advance, 0);
      let x = mode ? -0.2125 : -0.274;
      for (const glyph of glyphs) {
        const w = size * glyph.advance;
        positions.push(x + w / 2, (row === 0 ? 1 : -1) * (mode ? 0.138 : 0.121), 0.075);
        values.push(glyph.id + 9, mode, random(), size);
        x += w;
      }
    }
  }
  const root = new Group();
  const disc = ink.points(positions, { mark: [4, values] }, plate, 1);
  const phase = { value: 0 },
    opacity = { value: 1 },
    reel = { value: 0 };
  disc.material.uniforms = { ...ink.uniforms, phase, opacity, reel, bulk: { value: compact ? 1.31 : 1 } };
  disc.material.blending = AdditiveBlending;
  root.add(disc);
  const camera = new PerspectiveCamera(36, 1, 0.06, 50);
  camera.position.z = 5;
  const focal = 0.5 / Math.tan(PI * 0.1);
  return {
    root,
    camera,
    update(frame: Frame, at: number, fade: number) {
      const { width, height, time, pointer } = frame;
      const tall = portrait(width / height);
      const enter = step(-0.754, -0.075, at);
      const exit = step(0.045, 0.69, at);
      const travel = step(-0.78, -0.21, at);
      const x = tall ? 0.5 : 0.465 + 0.239 * travel - 0.171 * exit;
      const y = (tall ? 0.64 : 0.467) + 0.151 * (1 - travel);
      const scale = tall ? Math.min(width * 0.87, height * 0.456) : Math.min(width * 0.454, height * 0.818);
      camera.setViewOffset(width, height, (0.5 - x) * width, (0.5 - y) * height, width, height);
      root.scale.setScalar(((2.5 * scale) / (height * focal)) * (0.497 + 0.503 * enter + exit * 0.77));
      root.rotation.set(
        -0.369 - 0.77 * (1 - enter) + 0.31 * exit + 0.041 * sin(0.37 * time) + 0.11 * pointer.y,
        -0.463 + 0.63 * (1 - enter) + 0.43 * exit - 0.091 * pointer.x,
        -0.116 - 0.43 * (1 - enter) + 0.092 * exit,
        'ZXY',
      );
      phase.value = at;
      opacity.value = fade;
      reel.value = frame.place ? 1 : 0;
    },
    dispose() {
      root.clear();
    },
  };
}
