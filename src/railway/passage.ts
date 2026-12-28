import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Group,
  Mesh,
  PlaneGeometry,
  Points,
  ShaderMaterial,
  Vector2,
} from 'three';
import type { Frame } from '../torii/types';
import { seedRandom, type Ink } from './ink';
import { inkWindow, linesAt } from './layout';

// A page and its loose grains share their projection, including the slight
// bend as it passes the eye. Both directions of travel use the same clock.
const paper = /* glsl */ `
  uniform float age;
  uniform vec2 span;
  uniform vec3 screenPx;
  float approach() { return 1.-smoothstep(${inkWindow.first},${inkWindow.legible},age); }
  float leave() { return smoothstep(${inkWindow.release},${inkWindow.last},age); }
  vec4 projectInk(vec2 st,vec3 wind) {
    float a=approach(), b=leave();
    vec2 p=st-.5;
    float bend=(.07+.19*a+.45*b)*p.x*p.x;
    float depth=1.+1.82*a-.31*b-.31*age+bend+wind.z;
    vec2 pos=p*span+wind.xy;
    pos.y-=(.45*a-.29*b-.168*age-.082)*screenPx.y;
    pos.y+=screenPx.y*(.27*bend+p.x*.026*(a+b));
    return vec4(2.*pos/screenPx.xy,0.,depth);
  }
`;
const grain = /* glsl */ `
  float seed(vec2 uv) {
    vec3 v=fract(uv.xyx*vec3(.1031,.11369,.13787));
    v+=dot(v,v.yzx+19.19);
    return fract((v.x+v.y)*v.z);
  }
  float edge(vec2 st) {
    vec2 cell=st*vec2(1100.,210.);
    float noise=.46*seed(floor(cell))+.21*seed(floor(cell*.23));
    return .25*st.x+.08*st.y+noise+.038*sin(17.*st.x+4.*st.y);
  }
  float loosen(vec2 st,float arrive,float depart) {
    float e=edge(st);
    return max((e-.98)+1.31*arrive,1.22*depart-e);
  }
`;
const vertex = /* glsl */ `
  ${paper}
  varying vec2 coords;
  varying vec2 turn;
  void main() {
    coords=uv;
    turn=vec2(approach(),leave());
    gl_Position=projectInk(uv,vec3(0.));
  }
`;
const print = /* glsl */ `
  ${grain}
  uniform sampler2D line;
  varying vec2 coords;
  varying vec2 turn;
  void main(){
    float mask=texture2D(line,coords).a;
    if(mask<.003)discard;
    float loose=loosen(coords,turn.x,turn.y);
    vec3 ivory=mix(vec3(1.,.939,.817),vec3(1.,.993,.969),coords.y);
    vec3 gilt=mix(vec3(1.,.646,.26),ivory,1.-smoothstep(-.145,.035,loose));
    gl_FragColor=vec4(gilt,mask*(1.-smoothstep(-.025,.073,loose)));
  }
`;

const scatter = /* glsl */ `
  ${paper}
  ${grain}
  varying vec4 light;
  void main(){
    vec2 st=position.xy;
    float r=position.z;
    float a=approach(),b=leave();
    float free=loosen(st,a,b);
    float drift=pow(clamp(free+.017,0.,1.),1.37);
    vec3 dice=fract(vec3(11.93,47.71,134.1)*r)-.5;
    float arc=3.14159*(st.x+.4*st.y)+r*.42+drift;
    vec2 curl=vec2(sin(3.*arc),cos(4.*arc));
    vec3 wind=vec3(.38+dice.x,.35+dice.y*.62,dice.z*.64);
    wind.xy+=curl*.19;
    if(a>0.)wind.xy=vec2(-.19+.65*dice.x,-.39+.33*dice.y);
    wind.xy*=screenPx.xy;
    gl_Position=projectInk(st,drift*wind);
    float visible=smoothstep(-.093,.057,free)*(1.-smoothstep(.37,.99,free));
    visible*=1.-smoothstep(.82,1.,max(a,b));
    vec3 silver=mix(vec3(.348,.643,1.),vec3(1.,.96,.81),r);
    vec3 color=mix(silver,vec3(1.,.54,.143),step(.73,r));
    float size=(.83+1.58*r*r+6.*step(.988,r))*clamp(screenPx.y/920.,.77,1.47);
    gl_PointSize=clamp(size*screenPx.z/gl_Position.w,1.,34.);
    light=vec4(color,visible*(.427+.51*r));
  }
`;
const glint = /* glsl */ `
  varying vec4 light;
  void main(){
    vec2 p=gl_PointCoord-.5;
    gl_FragColor=vec4(light.rgb,light.a*exp(-13.*dot(p,p)));
  }
`;

const width = 2048,
  height = 384;
function* setLine(text: string, ink: Ink, compact: boolean) {
  const canvas =
    typeof OffscreenCanvas === 'undefined'
      ? Object.assign(document.createElement('canvas'), { width, height })
      : new OffscreenCanvas(width, height);
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
  const family = ink.text.font ? '"Railway Ink", serif' : '"Railway Display", Georgia, serif';
  ctx.font = '240px ' + family;
  const gap = ink.text.font ? 25 : 0;
  const glyphs = gap ? [...text] : [text];
  const advance = glyphs.map((g) => ctx.measureText(g).width);
  const length = advance.reduce((a, b) => a + b) + gap * (glyphs.length - 1);
  const scale = Math.min((width - 56) / length, 1.25);
  const metrics = ctx.measureText(text);
  const baseline = (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2;
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'white';
  let x = -length / 2;
  glyphs.forEach((g, i) => {
    ctx.fillText(g, x, baseline);
    x += advance[i]! + gap;
  });
  yield;
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const samples: number[] = [];
  const rand = seedRandom(1609);
  // Reservoir sampling gives every stroke equal density and a fixed GPU budget.
  const count = compact ? 8200 : 20200;
  let seen = 0;
  for (let i = 0; i < width * height; i++) {
    if (i % (width * 64) === 0) yield;
    if (pixels[4 * i + 3]! < 98) continue;
    const j = ++seen <= count ? seen - 1 : Math.floor(rand() * seen);
    if (j >= count) continue;
    samples[3 * j] = ((i % width) + 0.5) / width;
    samples[3 * j + 1] = 1 - (Math.floor(i / width) + 0.5) / height;
    samples[3 * j + 2] = rand();
  }
  const line = new CanvasTexture(canvas);
  const span = new Vector2();
  const uniforms = {
    line: { value: line },
    age: { value: 0 },
    span: { value: span },
    screenPx: ink.uniforms.screenPx,
  };
  const material = { uniforms, depthWrite: false, depthTest: false, transparent: true };
  const page = new Mesh(
    new PlaneGeometry(1, 1, 70, 5),
    new ShaderMaterial({
      ...material,
      vertexShader: vertex,
      fragmentShader: print,
    }),
  );
  const grains = new BufferGeometry();
  grains.setAttribute('position', new BufferAttribute(new Float32Array(samples), 3));
  const cloud = new Points(
    grains,
    new ShaderMaterial({
      ...material,
      vertexShader: scatter,
      fragmentShader: glint,
      blending: AdditiveBlending,
    }),
  );
  cloud.renderOrder = 1;
  page.frustumCulled = cloud.frustumCulled = false;
  return {
    page,
    cloud,
    update(frame: Frame, t: number) {
      page.visible = cloud.visible = t > inkWindow.first && t < inkWindow.last;
      if (!page.visible) return;
      cloud.visible = t < inkWindow.legible || t > inkWindow.release;
      uniforms.age.value = t;
      const w = Math.min(frame.width * 0.867, Math.max(0.64 * frame.width, 0.99 * frame.height), 1.29 * frame.height);
      const unit = Math.min(w / length, (frame.height * 0.201) / 240) / scale;
      span.set(width * unit, height * unit);
    },
    dispose() {
      line.dispose();
      for (const piece of [page, cloud]) {
        piece.material.dispose();
        piece.geometry.dispose();
      }
    },
  };
}

export function* createPassages(compact: boolean, ink: Ink) {
  const root = new Group();
  const pages: { update(frame: Frame, t: number): void; dispose(): void }[] = [];
  for (const line of ink.text.passages) {
    const page = yield* setLine(line, ink, compact);
    pages.push(page);
    root.add(page.page, page.cloud);
  }
  return {
    root,
    update(frame: Frame, q: number) {
      pages.forEach((page, i) => page.update(frame, q - linesAt[i]!));
    },
    dispose() {
      for (const page of pages) page.dispose();
    },
  };
}
