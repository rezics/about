import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  Points,
  ShaderMaterial,
  Vector3,
  Vector4,
} from 'three';
import { inscription, lines, starts } from '../content/railway.en';
import type { Frame } from '../torii/types';
import { nightAt } from './layout';

export function seedRandom(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const letters = [
  ...new Set(
    lines.join('') +
      starts.map(({ opening, line }) => opening + line).join('') +
      inscription +
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789[],.;!*/#_={}<>|&%',
  ),
];
const tile = 64;
const tiles = 12;
export function createInk() {
  const side = tiles * tile;
  const canvas =
    typeof OffscreenCanvas === 'undefined'
      ? Object.assign(document.createElement('canvas'), { width: side, height: side })
      : new OffscreenCanvas(side, side);
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, side, side);
  ctx.font = '46px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  const type = new Map<string, { id: number; advance: number }>();
  letters.forEach((letter, id) => {
    ctx.fillText(letter, ((id % tiles) + 0.5) * tile, (Math.floor(id / tiles) + 0.735) * tile);
    type.set(letter, { id, advance: ctx.measureText(letter).width / tile + 0.028 });
  });
  const glyphs = new CanvasTexture(canvas);
  glyphs.magFilter = LinearFilter;
  glyphs.minFilter = LinearMipmapLinearFilter;
  const uniforms = {
    glyphs: { value: glyphs },
    page: { value: 0 },
    clock: { value: 0 },
    sky: { value: 0 },
    screenPx: { value: new Vector3() },
    hand: { value: new Vector3() },
    trackWidth: { value: new Vector4(0.01, 0.04, 0.08, 0.14) },
    trackBend: { value: new Vector4(0.5, 0.5, 0.5, 0.5) },
  };
  const pieces: Points<BufferGeometry, ShaderMaterial>[] = [];
  function points(pos: number[], attributes: Record<string, [number, number[]]>, vertex: string, order: number) {
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    for (const [key, [len, values]] of Object.entries(attributes)) {
      geo.setAttribute(key, new BufferAttribute(new Float32Array(values), len));
    }
    const material = new ShaderMaterial({
      vertexShader: shared + vertex,
      fragmentShader: print,
      uniforms,
      depthTest: false,
      depthWrite: false,
      transparent: true,
    });
    const piece = new Points(geo, material);
    piece.renderOrder = order;
    piece.frustumCulled = false;
    pieces.push(piece);
    return piece;
  }
  return {
    uniforms,
    points,
    type,
    update(frame: Frame) {
      const { width, height, dpr, time, progress, pointer } = frame;
      uniforms.screenPx.value.set(width, height, dpr);
      uniforms.page.value = progress * 7;
      uniforms.sky.value = nightAt(progress * 7);
      uniforms.clock.value = time;
      uniforms.hand.value.set(pointer.x, pointer.y, pointer.pressure);
    },
    dispose() {
      for (const item of pieces) {
        item.geometry.dispose();
        item.material.dispose();
      }
      glyphs.dispose();
    },
  };
}

export type Ink = ReturnType<typeof createInk>;

export const shared = /* glsl */ `
  uniform float page, clock, sky;
  uniform vec3 screenPx, hand;
  uniform vec4 trackWidth, trackBend;
  varying vec4 shade;
  varying vec3 symbol;
  const vec3 ink = vec3(.051,.137,.254);
  const vec3 red = vec3(.811,.204,.134);
  float wave(float x) {return sin(x)*.5+.5;}
  void paint(vec3 color,float alpha,float size,float glyph,float angle,float softness) {
    gl_PointSize = clamp(size*screenPx.z, 1., 98.);
    shade = vec4(color,alpha*min(1.,size*screenPx.z));
    symbol = vec3(glyph,angle,softness);
  }
`;

const print = /* glsl */ `
  uniform sampler2D glyphs;
  varying vec4 shade;
  varying vec3 symbol;
  void main() {
    if(shade.a < .004) discard;
    vec2 p=gl_PointCoord-.5;
    float r=length(p);
    float softness=clamp(symbol.z,0.,1.);
    float alpha=1.-smoothstep(.30-.30*softness,.485,r);
    if(symbol.x>-.5) {
      float turn=symbol.y;
      vec2 local=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p+.5;
      if(any(greaterThan(abs(local-.5),vec2(.485)))) discard;
      float glyph=floor(symbol.x+.5);
      vec2 cell=vec2(mod(glyph,12.),floor(glyph/12.));
      vec2 atlas=(cell+local)/12.;
      alpha=texture2D(glyphs,vec2(atlas.x,1.-atlas.y),softness*2.5).r;
    } else if(symbol.x < -1.5) {
      vec2 f=abs(p);
      alpha=.16*exp(-22.*r*r)+.84*exp(-580.*r*r)+.7*exp(-128.*min(f.x,f.y))*max(0.,1.-r*2.);
    }
    gl_FragColor=vec4(shade.rgb,alpha*shade.a);
  }
`;
