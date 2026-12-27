import { Group, PerspectiveCamera } from 'three';
import { portrait, step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom, type Ink } from './ink';
import { ribbon } from './ribbon';
import { coverPoints, covers as coverCount } from './spread';

// The fore-edge of each leaf follows an arc of fixed length. Alter the
// angle at the binding and the curvature, keeping the type on the paper.
const leaf = /* glsl */ `
  ${ribbon}
  attribute vec4 mark;
  attribute vec3 sort;
  uniform vec2 covers[${coverCount}];
  uniform float phase, opacity, bulk, story;
  vec3 openPage(float u, float v, float lift, float side) {
    float turning=max(0.,lift);
    float stack=max(0.,-lift);
    float arrive=1.-smoothstep(-.687,-.034,phase);
    float release=smoothstep(.018,.691,phase);
    float flex=.057*sin(v*2.3+clock*.65+turning*3.8+side)*turning;
    float start=.661+turning*1.31+flex-.088*stack;
    start+=arrive*(.89-.6*turning)+release*(.61*turning-.26);
    float bend=.81-.299*turning+.032*side+.134*sin(v*2.2+turning*4.+side);
    float phi=start-bend*u;
    float x=(sin(start)-sin(phi))/bend;
    float y=(cos(phi)-cos(start))/bend;
    y-=.126*stack+.286;
    y+=.031*sin(u*3.1416)*cos(v*3.7+lift)+.04*turning;
    float corner=turning*u*u;
    y+=corner*(.122*sin(v*3.1+.41*clock+lift*4.)+.064*cos(v*1.76-side));
    x+=corner*(.113*sin(v*2.35+lift*6.1+1.1*side)+.051*cos(v*4.22+clock*.41));
    x+=.019*tanh(u*6.);
    return vec3(side*x,y,.762*v+.042*sin(u*3.7)*turning);
  }
  void main() {
    float u=position.x, v=position.y, lift=position.z;
    float side=mark.x;
    float seed=mark.w;
    float kind=sort.x;
    float text=step(-.5,sort.y);
    float fine=fract(seed*131.);
    float gather=1.-smoothstep(-.672,-.071,phase+.133*(.32-lift)+.025*v);
    float choice=abs(story-sort.x+3.);
    float leave=smoothstep(.185,.677,phase+.086*max(0.,lift)+.127*(seed-.45)+.033*v+.012*u);
    vec3 p=openPage(u,v,lift,side);
    if(kind==1.){
      float r=max(0.,v-.88);
      p.y-=.664*r+.023*sin(u*7.+v*13.);
      p.x+=.204*r*sin(v*7.4);
      p.z-=.245*r;
    }
    if(kind==2.){
      float rise=sort.z;
      p+=rise*vec3(.46*side+.24*sin(16.*seed+.71*clock),.9+.168*sin(4.*seed+.39*clock),.351*cos(27.*u+clock*.3));
      p.y+=.053*sin(clock*.77+seed*36.);
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*eye;
    float factor=screenPx.y*.5*projectionMatrix[1][1]*length(modelViewMatrix[0].xyz)/max(.05,-eye.z);
    float spread=.5+(.413*u+.041*v)*side;
    vec2 wave=manuscript(1.+phase,spread,seed);
    vec2 px=mix(clip.xy/clip.w,wave,gather);
    // Each fleck meets its matching cloud before the illustrated page opens.
    vec2 cover=covers[int(fract(seed*41.113)*${coverCount}.)];
    vec2 landing=cover+vec2((u-.51)*side*.63,.38*v)*(1.-.69*leave);
    vec2 billow=vec2(.216*u*side+.257*sin(v*2.4+u*2.),.126+.44*max(0.,lift)+.23*seed);
    billow+=vec2(.124*sin(131.*seed),.142*cos(44.*seed))*fine;
    px=mix(px,landing,leave)+billow*sin(3.14159*leave);
    gl_Position=vec4(px,0.,1.);
    float gleam=.81+.19*cos(seed*164.+clock*.94);
    float colour=mark.z;
    vec3 black=vec3(.014,.084,.221);
    vec3 blue=vec3(.153,.336,.551);
    vec3 gilt=vec3(.806,.369,.061);
    vec3 stroke=mix(black,blue,clamp(colour,0.,1.));
    if(colour>1.1)stroke=colour>1.8?red:gilt;
    if(kind==1.) stroke=mix(red,vec3(.651,.061,.018),fine);
    float vsize=clamp(pow(factor/327.,.66),.63,1.37);
    float diameter=(1.28+1.02*fine)*vsize*bulk;
    float alpha=mark.y*(.71+.43*fine)*gleam;
    float loose=smoothstep(.04,.82,lift);
    if(kind==0.){
      float turn=loose*smoothstep(.08,.86,u);
      px+=vec2(cos(17.*seed+clock*.5),sin(seed*11.+clock*.46))*.107*turn*fine;
      gl_Position.xy=px;
      alpha*=1.-.72*turn;
    }
    float letter=text*(1.-smoothstep(.24,.68,gather));
    float phi=0.;
    if(kind>=3.&&choice>.1) alpha=0.;
    if(text>.5) {
      vec3 along=openPage(u+side*.009,v,lift,side)-openPage(u,v,lift,side);
      vec4 shaft=projectionMatrix*modelViewMatrix*vec4(along,0.);
      vec2 dir=(shaft.xy*clip.w-clip.xy*shaft.w)*screenPx.xy;
      phi=atan(dir.y,dir.x);
      float size=kind==2.?.027+.034*fine+.031*sort.z:sort.z;
      if(kind==2.)phi+=sort.z*sin(seed*23.+clock*.58)*1.58;
      diameter=mix(diameter,clamp(size*factor,2.,43.),letter);
      float edge=length(dir)/max(.00001,clip.w*clip.w*screenPx.y);
      alpha*=kind==2.?1.:mix(.245,1.,smoothstep(.0009,.0047,edge));
    }
    if(kind==2.)alpha*=.938-.81*smoothstep(.15,1.,sort.z);
    alpha*=1.-.56*gather;
    alpha*=1.-smoothstep(.06,.97,leave+.112*fine);
    paint(stroke,opacity*alpha,diameter,letter>.33?sort.y:-1.,phi,.287);
  }
`;

export function* createVolume(compact: boolean, ink: Ink) {
  const { lines, starts } = ink.text;
  const random = seedRandom(91803);
  const density = compact ? 0.47 : 1;
  const pos: number[] = [],
    marks: number[] = [],
    sorts: number[] = [];
  const centered = () => random() + random() - 1;
  for (const side of [-1, 1]) {
    const put = (u: number, v: number, lift: number, alpha: number, color: number, kind = 0, letter = -1, size = 0) => {
      pos.push(u, v, lift);
      marks.push(side, alpha, color, random());
      sorts.push(kind, letter, size);
    };
    // Compressed leaves at the cut edge, then the blue boards with gold tooling.
    for (let edge = 0; edge <= 27; edge++) {
      const end = edge === 27;
      const level = -edge / 27;
      const l = end ? 1.042 : 1 + 0.008 * random();
      const z = end ? 1.041 : 1;
      const n = end ? 2600 : 576;
      const tint = end ? 0.012 : random() * 0.7 + 0.3;
      const power = end ? 0.91 : 0.235 + 0.27 * random();
      for (let i = 0; i < n * density; i++) {
        const t = i / (n * density);
        const shift = 0.004 * centered();
        put(l + shift, (2 * t - 1) * z, level, power, tint);
        put(t * l, z + shift, level, power, tint);
        if (end || edge % 3 === 0) put(t * l, -z + shift, level, power, tint);
        if (end) put(t * l, z - 0.043 + shift, level, 0.88, 1.5);
      }
      if (edge % 6 === 0) yield;
    }
    for (let k = 0; k < 1310 * density; k++) put(random() * 0.042, random() * 2 - 1, -random(), 0.61, 0.24);
    // The lighter leaves in the air contain the same words as the hills.
    for (const [index, fold] of [0, 0.038, 0.102, 0.256, 0.582, 0.91].entries()) {
      const lift = fold * (side < 0 ? 0.91 : 1) + 0.014 * random();
      const power = 1 - 0.35 * lift;
      const edge = 0.019 + 0.86 * Math.exp(-6.7 * lift);
      const n = 1065 * density;
      for (let i = 0; i < n; i++) {
        const t = i / n;
        put(1 + 0.005 * centered(), t * 2 - 1, lift, 0.694 * power * edge, 0.18);
        for (const z of [-1, 1]) put(t, z + 0.006 * centered(), lift, 0.643 * power * edge, 0.31);
      }
      yield;
      const first = index === 0;
      const lineCount = first ? 23 : 28;
      for (let j = 0; j < lineCount; j++) {
        const heading = j === 0 || j === 14;
        const v = -0.821 + (j * 1.62) / lineCount;
        const size = heading ? 0.057 : 0.044;
        let advance = 0.102 + 0.037 * (j % 7 === 1 ? 1 : 0);
        const end = heading ? 0.728 : j % 7 === 6 ? 0.595 : 0.927;
        const body = lines[(j + index * 4 + (side > 0 ? 2 : 0)) % lines.length]!;
        if (!heading && random() < 0.068) continue;
        for (const c of body) {
          const letter = ink.type.get(c)!;
          const w = letter.advance * size;
          const u = side > 0 ? advance : 1 - advance;
          if (c !== ' ' && !(side === 1 && j === 0 && index === 0)) {
            const alpha = (first ? 1 : 0.49) * power;
            put(u + side * w * 0.5, v, lift, heading ? alpha * 1.4 : alpha, heading ? 1.99 : 0.18, 0, letter.id, size);
          }
          advance += w;
          if (advance > end) break;
        }
      }
      if (first && side === 1)
        for (const [m, { line: sentence }] of starts.entries()) {
          const width = [...sentence].reduce((total, c) => total + ink.type.get(c)!.advance, 0);
          const size = Math.min(0.059, 0.81 / width);
          let x = 0.097;
          for (const c of sentence) {
            const type = ink.type.get(c)!;
            const w = type.advance * size;
            if (c !== ' ') put(x + w * 0.5, -0.821, lift, 1.36, 2, m + 3, type.id, size);
            x += w;
          }
        }
      for (let i = 0; i < 1144 * density; i++) {
        const u = random();
        put(u, random() * 2 - 1, lift, 0.241 * power * (0.45 + 0.55 * u), 0.54);
      }
      yield;
    }
    for (let i = 0; i < 6900 * density; i++) {
      const airborne = random() ** 1.38;
      const c = lines[1]![Math.floor(random() * lines[1]!.length)]!;
      const mark = i % 5 === 0 && c !== ' ' ? ink.type.get(c)!.id : -1;
      put(
        random(),
        random() * 2 - 1,
        random() ** 2 * 0.79,
        0.17 + 0.74 * random(),
        random() > 0.867 ? 2 : random(),
        2,
        mark,
        airborne,
      );
      if (i % 760 === 0) yield;
    }
    if (side === 1)
      for (let i = 0; i < 5898 * density; i++) {
        const across = random();
        const v = random() * 2.35 - 1;
        put(0.247 + across * 0.094 + 0.031 * Math.sin(v * 3.22), v + 0.141 * Math.abs(0.5 - across), 0.008, 0.94, 2, 1);
      }
    yield;
  }
  const root = new Group();
  const volume = ink.points(pos, { mark: [4, marks], sort: [3, sorts] }, leaf, 2);
  const phase = { value: 0 },
    opacity = { value: 1 },
    story = { value: 0 },
    covers = coverPoints();
  volume.material.uniforms = { ...ink.uniforms, phase, opacity, story, covers, bulk: { value: compact ? 1.36 : 1 } };
  root.add(volume);
  const camera = new PerspectiveCamera(36, 1, 0.09, 86);
  const focal = 0.5 / Math.tan(Math.PI * 0.1);
  camera.position.z = 5;
  return {
    root,
    camera,
    update(frame: Frame, at: number, alpha: number) {
      const { width, height, time, pointer } = frame;
      const aspect = width / height;
      const tall = portrait(aspect);
      const exit = step(0.119, 0.669, at);
      const arrive = 1 - step(-0.6, -0.066, at);
      const cx = tall ? 0.5 : 0.313 + 0.172 * exit + 0.079 * arrive;
      const cy = tall ? 0.656 : 0.513;
      const span = tall ? Math.min(width * 0.382, height * 0.223) : Math.min(width * 0.223, height * 0.37);
      camera.setViewOffset(width, height, (0.5 - cx) * width, (0.5 - cy) * height, width, height);
      root.scale.setScalar(((5 * span) / (focal * height)) * (1 + 0.314 * exit));
      root.rotation.set(
        0.395 + 0.074 * pointer.y - 0.398 * arrive + 0.21 * exit + 0.033 * Math.cos(time * 0.38),
        -0.376 - 0.72 * arrive + 0.565 * exit - 0.108 * pointer.x + 0.041 * Math.sin(time * 0.28),
        0.062 + 0.085 * exit - 0.14 * arrive,
        'YXZ',
      );
      phase.value = at;
      opacity.value = alpha;
      story.value = frame.start ?? -1;
      covers.resize(width);
    },
    dispose() {
      root.clear();
    },
  };
}
