import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter, Vector3 } from 'three';
import type { Frame } from './types';

// A small glyph atlas shared by the type on the waves, the gate and
// the loose lines of type that settle on the leaves. One upload per visit.
const latin = '0123456789[]()<>+-=*/.:;|&?#%{}@REZICS01abcde!~_^7f2g≡mwχ∞9β+×⋆';
const type = ['銀河鉄道の夜　宮沢賢治', '北十字　白鳥座　天の川', '九　ジョバンニの切符', 'アルビレオの観測所']
  .map((line) => line.padEnd(16, '　'))
  .join('');
// Four lines from the search example at the end of the spread.
const code = ['POST /v1/subjects:search', '{ "text": "銀河鉄道の夜",', '"languages": ["ja"],', '"limit": 5 }'];
const text = latin.padEnd(64).slice(0, 64) + type + code.map((line) => line.padEnd(32)).join('');
const cols = 16,
  rows = 16,
  tile = 48;
function letters() {
  const width = tile * cols,
    height = tile * rows;
  const canvas =
    typeof OffscreenCanvas === 'undefined'
      ? Object.assign(document.createElement('canvas'), { width, height })
      : new OffscreenCanvas(width, height);
  const context = canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
  context.fillStyle = 'black';
  context.fillRect(0, 0, width, height);
  context.fillStyle = 'white';
  context.textBaseline = 'middle';
  context.textAlign = 'center';
  for (let i = 0; i < rows * cols; i++) {
    const row = Math.floor(i / cols);
    const glyph = text[i]!;
    context.font = glyph.charCodeAt(0) < 128 ? '500 42px monospace' : '500 36px "Noto Serif CJK JP",serif';
    context.fillText(glyph, ((i % cols) + 0.5) * tile, (row + 0.53) * tile);
  }
  const texture = new CanvasTexture(canvas);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  return texture;
}

export function createScript() {
  const atlas = letters();
  const uniforms = {
    glyphs: { value: atlas },
    clock: { value: 0 },
    progress: { value: 0 },
    windowSize: { value: new Vector3() },
    pointer: { value: new Vector3() },
  };
  return {
    uniforms,
    update(frame: Frame) {
      uniforms.progress.value = frame.progress;
      uniforms.clock.value = frame.time;
      uniforms.windowSize.value.set(frame.width, frame.height, frame.dpr);
      uniforms.pointer.value.set(frame.pointer.x, frame.pointer.y, frame.pointer.pressure);
    },
    dispose() {
      atlas.dispose();
    },
  };
}
export type TypeUniforms = ReturnType<typeof createScript>['uniforms'];

export const shared = /* glsl */ `
  uniform sampler2D glyphs;
  uniform float progress, clock;
  uniform vec3 windowSize, pointer;
  float hash21(vec2 v) {
    vec3 p = fract(v.xyx*vec3(.1031,.1030,.0973));
    p += dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float letter(vec2 p, float id) {
    vec2 slot = vec2(mod(id,16.),floor(id/16.));
    vec2 uv = (slot + clamp(p,.045,.955)) / vec2(16.);
    return texture2D(glyphs,vec2(uv.x,1.-uv.y)).r;
  }
  float swell(vec2 s) {
    float a = sin(dot(s,vec2(.624,1.544))-clock*.6);
    float b = sin(dot(s,vec2(-.91,.81))+clock*.39+1.74);
    float c = sin(dot(s,vec2(1.05,2.27))+clock*.331);
    float d = sin(dot(s,vec2(.254,-.48))+.25*a-.434*c + clock*.21);
    return a*.144 + b*.134 + c*.071 + d*.217;
  }
  float easePaper(float p) {
    return smoothstep(.18,.267,p);
  }
`;
