import { BufferAttribute, BufferGeometry, DoubleSide, Mesh, ShaderMaterial, type Vector4 } from 'three';
import { halfGauge, trackHeight, trackX } from './flight';
import type { Ink } from './ink';

// Project the cross-section normal before widening the rails. This preserves a
// hairline at astronomical distances without widening the gauge in world space.
export const distanceFade = /* glsl */ `
  float distanceFade(vec4 clip,float s, float depth) {
    float flatness = progress.y;
    float falloff = 1.-smoothstep(progress.z-mix(8.,31.,sky),progress.z,s);
    float edge = smoothstep(1.,37.,s)*(1.-smoothstep(422.,474.,s));
    float fold = smoothstep(3.187,3.36,page);
    float off = smoothstep(fold*1.16,fold*1.16+.08,(s-7.)/393.)*(1.-smoothstep(3.30,3.37,page));
    float a=screenPx.x/screenPx.y;
    vec2 screen=clip.xy/max(.01,clip.w)*.5+.5;
    float title=mix(.55,.43,step(1.08,a));
    float reserve=(1.-smoothstep(.39,.56,screen.x)*step(1.08,a))*smoothstep(1.-title-.14,1.-title+.05,screen.y);
    reserve *= smoothstep(1.46,1.74,page)*(1.-smoothstep(2.31,2.47,page));
    return (1.-reserve) * falloff * mix(1.,edge*off,flatness) * smoothstep(.33,2.,depth);
  }
`;

const vertexShader = /* glsl */ `
  attribute vec3 across;
  attribute vec3 tangent;
  uniform vec4 progress;
  uniform float sky, page;
  uniform vec3 screenPx;
  varying vec4 strip;
  varying vec4 run;
  ${distanceFade}
  void main() {
    float s=-position.z;
    float hand=across.x;
    float edge=across.y;
    float part=across.z;
    float tie=step(2.5,part);
    float trail=1.-step(.5,part);
    float brace=step(1.5,part)*(1.-tie);
    float stamped=smoothstep(2.46,2.85,page);
    float shrink=1.-smoothstep(2.48,2.85,page)*.985;
    float delta=progress.x-s;
    float lead=progress.w*exp(-delta*delta*.13);
    vec3 normal=normalize(vec3(-tangent.z,0.,tangent.x));
    vec3 p=position + normal*hand*shrink;
    p.y+=lead*trail-.11*brace-.102*tie;
    p.y*=1.-progress.y;
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*eye;
    float depth=max(.02,-eye.z);
    float px=.5*screenPx.y*projectionMatrix[1][1]/depth;
    vec3 direction=mix(tangent,normal,tie);
    direction.y*=1.-progress.y;
    vec4 axis=projectionMatrix*modelViewMatrix*vec4(direction,0.);
    vec2 along=(axis.xy*clip.w-clip.xy*axis.w)*screenPx.xy;
    vec2 face=vec2(-along.y,along.x)/max(.0001,length(along));
    float width=clamp(.027*px,.61,9.)+.29*stamped;
    if(brace>.5) width*=.54;
    if(tie>.5) width=clamp(.015*px,.37,4.8);
    if(trail>.5) width=clamp(.007*px,.7,2.05);
    float pad=width*2.2+(1.-tie)*(1.7+sky*4.);
    float aa=distanceFade(clip,s,depth);
    if(tie>.5||brace>.5) aa*=1.-stamped;
    if(part==1. && hand<0.) aa*=1.-smoothstep(2.78,2.88,page);
    if(trail>.5) aa*=smoothstep(-.04,.55,delta)*(1.-smoothstep(.17,8.3+11.*progress.y,delta))*(1.-stamped);
    clip.xy+=face*edge*pad*2.*clip.w/screenPx.xy;
    gl_Position=clip;
    strip=vec4(edge*pad,width,part,aa);
    run=vec4(s,hand,delta,px);
  }
`;
const fragmentShader = /* glsl */ `
  uniform float sky,page,clock;
  varying vec4 strip;
  varying vec4 run;
  float grain(vec2 uv){
    vec3 p = fract(uv.xyx * .1031);
    p += dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  void main() {
    if(strip.w<.003) discard;
    float s=run.x;
    float hand=run.y;
    float delta=run.z;
    float px=run.w;
    float r=abs(strip.x);
    float w=strip.y;
    float lamp=exp(-abs(delta)*.29);
    float glisten=.5+.5*sin(3.8*s+hand*4.+clock*.77);
    float fine=grain(gl_FragCoord.xy);
    float edge=1.-smoothstep(w*.66,w+.68,r);
    float haze=exp(-2.42*r/(w+1.6));
    float graininess=mix(.31,.61,smoothstep(31.,126.,px));
    float grainAlpha=mix(1.,.11+1.05*fine,graininess);
    vec3 tint=vec3(.066,.155,.254);
    vec3 silver=vec3(.805,.91,1.);
    vec3 amber=mix(vec3(.93,.25,.037),vec3(1.,.71,.285),sky);
    vec3 base=mix(tint,silver,sky);
    float alpha=1.;
    if(strip.z<.5) {
      base=amber;
      alpha=.74*edge+.55*haze;
    } else if(strip.z<1.5) {
      float seam=smoothstep(.02,.12,abs(fract((s+.27)*.17)-.5));
      float engraving=abs(strip.x/max(1.,w));
      float shine=smoothstep(.24,.64,engraving);
      vec3 steel=mix(vec3(.085,.176,.313),vec3(.31,.48,.775),sky);
      float ridge=.23+.49*shine+.27*glisten;
      base=mix(steel,base,ridge);
      base=mix(base,vec3(.998,.986,.887),sky*(.19+.41*(1.-smoothstep(.1,.47,engraving))));
      base=mix(base,amber,max(.64*lamp,smoothstep(2.41,2.83,page)));
      alpha=(.56+.39*sky)*edge*grainAlpha*(.71+.29*seam)+(.14+.38*sky)*haze;
      if(r>w) {
        float glow=smoothstep(w,w+1.,r);
        base=mix(base,mix(vec3(.023,.076,.168),vec3(.31,.60,1.),smoothstep(w+.47,w+2.,r)),glow);
      }
    } else if(strip.z<2.5) {
      alpha=.62*edge*grainAlpha;
      base=mix(tint,vec3(.318,.609,.983),sky);
    } else {
      float u=abs(hand);
      float plate=1.-smoothstep(.095,.137,abs(.8-u));
      float joint=1.-smoothstep(.012,.037,abs(1.046-u));
      float graze=.5+.5*sin(19.*hand+s*2.);
      float overhang=1.-smoothstep(1.025,1.245,u);
      alpha=(.17+.37*sky+.26*plate)*edge*grainAlpha*(.77+.23*graze)*overhang;
      alpha*=smoothstep(2.,18.,px);
      base=mix(base,amber,max(.61*plate,joint));
    }
    gl_FragColor=vec4(base,clamp(alpha*strip.w,0.,1.));
  }
`;

export function engrave(ink: Ink, progress: { value: Vector4 }) {
  const pos: number[] = [],
    tangent: number[] = [],
    across: number[] = [],
    indices: number[] = [];
  const places: number[] = [];
  const sleepers: number[] = [];
  let gap = 0;
  for (let s = -3; s < 480;) {
    const run = Math.hypot(1, (trackX(s + 0.01) - trackX(s - 0.01)) * 50);
    places.push(s);
    if (gap <= 0) {
      sleepers.push(s);
      gap += 0.69;
    }
    gap -= 0.138;
    s += 0.138 / run;
  }
  // Each pair of samples is one ruled cross-section. The visible surface
  // consists of ties, two lower flanges, two silver heads and a gold thread.
  function sample(part: number, s: number, side: number, first: boolean) {
    const x = trackX(s),
      y = trackHeight(s);
    const dx = (trackX(s + 0.01) - trackX(s - 0.01)) * 50;
    const dy = (trackHeight(s + 0.01) - trackHeight(s - 0.01)) * 50;
    const i = pos.length / 3;
    for (const edge of [-1, 1]) {
      pos.push(x, y, -s);
      tangent.push(dx, dy, -1);
      across.push(side, edge, part);
    }
    if (!first) indices.push(i - 2, i, i - 1, i - 1, i, i + 1);
  }
  for (const s of sleepers) {
    sample(3, s, -1.25, true);
    sample(3, s, 1.25, false);
  }
  for (const part of [2, 1, 0]) {
    for (const side of part ? [-halfGauge, halfGauge] : [0]) {
      for (let i = 0; i < places.length; i++) sample(part, places[i]!, side, !i);
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute('tangent', new BufferAttribute(new Float32Array(tangent), 3));
  geo.setAttribute('across', new BufferAttribute(new Float32Array(across), 3));
  geo.setIndex(indices);
  const material = new ShaderMaterial({
    uniforms: { ...ink.uniforms, progress },
    vertexShader,
    fragmentShader,
    transparent: true,
    side: DoubleSide,
    depthTest: false,
    depthWrite: false,
  });
  material.forceSinglePass = true;
  const line = new Mesh(geo, material);
  line.frustumCulled = false;
  line.renderOrder = 1;
  return {
    line,
    dispose() {
      geo.dispose();
      material.dispose();
    },
  };
}
