import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  DataTexture,
  Group,
  LinearFilter,
  Mesh,
  PlaneGeometry,
  Points,
  RepeatWrapping,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
} from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom } from './ink';
import { footpath, landmarks, walkAt, type ChartView } from './route';

// This river and its banks live in the survey coordinates of the railway.
// The half-tone stipple is sampled once. The contour plate below is continuous
// far past its margins, even when the lens takes in a very wide panorama.
function bank(s: number) {
  return (
    9 * Math.sin((s - 186) * 0.045) -
    6 * Math.cos((s - 197) * 0.098) +
    2 * Math.cos(s * 0.234) +
    4 +
    2.8 * Math.sin(s * 0.012)
  );
}
const channel = (s: number) => 5.1 + 1.87 * Math.sin(0.109 * s) + 1.18 * Math.cos(0.28 * s);

function* survey(compact: boolean) {
  const random = seedRandom(3467);
  const capacity = compact ? 55_000 : 125_000;
  const pos = new Float32Array(capacity * 3);
  const etch = new Float32Array(capacity * 4);
  const noise = () => random() + random() + random() - 1.5;
  let count = 0;
  function point(x: number, s: number, weight: number, hue: number, light: number, kind = 0, length = 0) {
    const i = count * 3,
      j = count * 4;
    pos[i] = x;
    pos[i + 1] = length;
    pos[i + 2] = -s;
    etch[j] = weight;
    etch[j + 1] = hue;
    etch[j + 2] = light;
    etch[j + 3] = kind;
    count++;
  }
  // Vary the density across each thread of the current. An eddy moves the
  // inner lines and leaves the coast fixed.
  const lanes = compact ? 33 : 58;
  const along = compact ? 882 : 1270;
  for (let k = 0; k < lanes; k++) {
    const side = k % 2 ? -1 : 1;
    const f = (2 * Math.floor(k / 2)) / lanes;
    const atEdge = k < 2;
    const tint = random() * 0.87;
    const shift = random();
    for (let i = 0; i < along; i++) {
      const s = 47 + ((i + random()) / along) * 380;
      const core = Math.sin(0.33 * s + f * 5) + 0.41 * Math.cos(0.72 * s + 1.9 * f);
      const extent = channel(s) * (1 - f) + 0.13 * noise() + f * (1 - f) * 5.3 * core;
      const x = bank(s) + side * extent;
      const grain = 0.38 + 0.62 * random() ** 2;
      const glow = 0.6 + 0.36 * Math.cos(0.18 * s + shift * 11.2);
      point(
        x,
        s,
        atEdge ? 2.8 : 1.02 + 1.78 * random(),
        atEdge ? 0.77 : tint,
        (atEdge ? 0.88 : 0.96 * glow) * grain,
        1,
      );
    }
    yield;
  }
  for (let i = 0; i < (compact ? 18400 : 39800); i++) {
    if (!(i % 768)) yield;
    const s = 37 + random() * 389;
    const x = bank(s) + noise() * (random() < 0.55 ? 25 : 134);
    const rare = random() ** 11;
    point(x, s, 1.25 + rare * 1.77, random() < 0.086 ? 1.2 : random(), 0.19 + 0.66 * random(), 0);
    if (rare > 0.917) point(x, s, 9 + random() * 23, 0.97, 0.6, 2);
    if (rare > 0.973) point(x, s, 42 + random() * 53, 0.73, 0.087, 3);
  }
  // Pinpricks give a name to each place already visited. The walking path
  // is interrupted in pairs like a trail of footprints, never another rail.
  for (const [i, pt] of landmarks.entries()) {
    point(pt.x, pt.s, 54, 1.2, 0.32, 3);
    point(pt.x, pt.s, 5.2, 1.2, 1);
    for (let j = 0; j < 96; j++) point(pt.x, pt.s, 1.25, 1.2, 0.64, 4 + i, j / 96);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i <= 450; i++) {
      const u = i / 450;
      const { x, s } = footpath(u, side);
      point(x, s, 2.025, side > 0 ? 1.2 : 0.78, i % 18 < 9 ? 1 : 0.12, 8, u);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos.subarray(0, count * 3), 3));
  g.setAttribute('etch', new BufferAttribute(etch.subarray(0, count * 4), 4));
  return g;
}

const common = /* glsl */ `
  uniform vec4 lens;
  uniform vec3 paper;
  uniform vec2 focus;
  uniform vec2 scale;
  uniform float phase,alpha,clock,dpr,walk;
  vec2 toSheet(vec2 pixel) {
    vec2 d=pixel-lens.xy;
    return lens.zw + vec2(dot(scale,d),dot(vec2(scale.y,-scale.x),d))/dot(scale,scale);
  }
  float quiet(vec2 st) {
    float side=smoothstep(3.33,3.64,phase)*(1.-smoothstep(4.29,4.71,phase));
    float left=1.-smoothstep(.265,.55,st.x);
    float right=smoothstep(.48,.72,st.x);
    float page=mix(left,right,side)*(1.-smoothstep(.43,.739,st.y));
    float narrow=1.-smoothstep(.26,.529,st.y);
    float cover=mix(page,narrow,paper.z);
    return 1.-cover*.83;
  }
`;

const chart = /* glsl */ `
  ${common}
  uniform sampler2D field;
  float river(float s) {
    return 9.*sin((s-186.)*.045)-6.*cos((s-197.)*.098)+2.*cos(.234*s)+4.+2.8*sin(.012*s);
  }
  float stroke(float f, float w) {
    return 1.-smoothstep(0.,max(.0001,fwidth(f))*w,abs(fract(f+.5)-.5));
  }
  void main(){
    vec2 xy=vec2(gl_FragCoord.x, paper.y*dpr-gl_FragCoord.y)/dpr;
    vec2 st=xy/paper.xy;
    vec2 p=toSheet(xy);
    float s=p.y;
    vec4 hills=texture2D(field,p*.00043);
    vec4 folds=texture2D(field,p*.00125+hills.zx*.013);
    vec4 grit=texture2D(field,p*.004+folds.zw*.007);
    float fx=folds.r-.5;
    float dev=(grit.x-.5)*.82+(folds.x-.5)*2.;
    float r=river(s);
    float bank=5.1+1.87*sin(.109*s)+1.18*cos(.28*s);
    float u=p.x-r;
    float dist=abs(u)-bank;
    float d=dist+dev*smoothstep(0.,3.3,dist);
    float mass=smoothstep(0.,22.,dist);
    float high=30.*(hills.r-.5)+6.6*fx+dev*.33;
    float contour=d+mass*(1.25*high+5.3*sin(s*.16+p.x*.13));
    float inner=stroke(.635*contour,.91);
    float major=stroke(.127*contour,.96);
    float land=exp(-.017*max(0.,d));
    float mist=exp(-.006*u*u);
    float foam=exp(-.54*abs(dist));
    vec3 tint=vec3(.035,.135,.31);
    float shore=smoothstep(-.11,.77,d);
    float sun=.25+.75*smoothstep(.22,.76,hills.z*.48+folds.w*.52);
    vec3 c=vec3(.034,.16,.28)*(inner*.47+major*.73)*shore*land*sun;
    c+=vec3(.018,.059,.108)*land*sun*(.27+.73*hills.g);
    c+=vec3(.01,.159,.355)*mist*(.15+.77*hills.x)+vec3(.05,.29,.45)*foam*.41;
    float rib=stroke((u-.98*sin(s*.265+u*.63))*1.19,.81);
    c+=vec3(.052,.236,.395)*rib*(1.-shore)*(.21+grit.z*.56);
    c+=vec3(.045,.20,.28)*exp(-.0034*d*d)*(.19+fx*.17);
    // Graticule of a celestial chart. Faint arcs spread beyond all four edges.
    vec2 polar=p-vec2(-179.,227.);
    float rad=length(polar);
    float angle=atan(polar.y,polar.x);
    float graticule=max(stroke(rad*.0416667,.86),stroke(angle*8.5944,.82));
    float rule=stroke(rad/216.,1.28);
    float ticks=stroke(angle*85.944,1.08)*(1.-smoothstep(.05,1.,abs(rad-214.6)));
    c+=tint*graticule*.47+vec3(.91,.72,.43)*(.17*rule+.28*ticks);
    float vignette=.82+.18*cos(st.y*4.-1.);
    float scene=smoothstep(2.52,2.96,phase)*(1.-smoothstep(4.35,4.7,phase))+
      smoothstep(4.48,4.84,phase)*(1.-smoothstep(5.27,5.61,phase));
    c*=1.-(scene*.61+.48*smoothstep(5.54,5.98,phase))*exp(-6.*dot(st-focus,st-focus));
    gl_FragColor=vec4(c,alpha*quiet(st)*vignette);
  }
`;

const points = /* glsl */ `
  ${common}
  attribute vec4 etch;
  varying vec4 tone;
  varying float kind;
  void main(){
    float s=-position.z;
    float x=position.x;
    kind=etch.w;
    float fixedSize=step(4.,kind);
    vec2 delta=vec2(x,s)-lens.zw;
    vec2 px=lens.xy+vec2(dot(scale,delta),dot(vec2(scale.y,-scale.x),delta));
    vec2 st=px/paper.xy;
    float brightness=etch.z;
    if(kind>7.5){
      float line=step(position.y,walk);
      brightness*=smoothstep(3.86,4.14,phase)*(1.-smoothstep(5.55,5.89,phase))*(.32+.74*line);
    }else if(kind>3.5){
      float past=smoothstep(kind-1.2,kind-1.,phase);
      float radius=7.5+5.*past;
      float a=position.y*6.28318;
      px+=radius*vec2(cos(a),sin(a));
      brightness*=.41+past*.59;
    }else{
      float seed=fract(s*18.79+x*13.);
      float wave=sin(clock*1.02+seed*6.28);
      if(kind==1.)px.y+=sin(clock*.63+x*.85+s*.43)*.98;
      brightness*=.85+.15*wave;
    }
    float fade=smoothstep(39.,91.,s)*(1.-smoothstep(390.,424.,s));
    float factor=clamp(pow(length(scale)/8.2,.56),.68,1.33);
    float v=brightness*fade*alpha;
    float w=etch.x*mix(factor,1.,fixedSize);
    vec3 color=etch.y>1.?vec3(1.,.686,.281):mix(vec3(.139,.487,.98),vec3(.91,.99,1.),etch.y);
    gl_PointSize=max(1.,dpr*w);
    tone=vec4(color,v*quiet(st));
    gl_Position=vec4((px/paper.xy-.5)*vec2(2.,-2.),0.,1.);
  }
`;

const ink = /* glsl */ `
  varying vec4 tone;
  varying float kind;
  void main(){
    vec2 d=abs(gl_PointCoord-.5)*2.;
    float r=dot(d,d);
    float a=1.-smoothstep(.07,.96,r);
    if(kind==3.) a=exp(-5.3*r)*(1.-min(1.,r));
    if(kind==2.) a=exp(-46.*min(d.x,d.y))*(1.-min(r,1.))+exp(-64.*r)+.096*exp(-7.*r);
    gl_FragColor=vec4(tone.rgb,tone.a*a);
  }
`;

export function* createAtlas(compact = false) {
  const root = new Group();
  const random = seedRandom(42903);
  const pixels = new Uint8Array(128 * 128 * 4);
  for (let i = 0; i < pixels.length; i++) pixels[i] = random() * 256;
  const texture = new DataTexture(pixels, 128, 128);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.magFilter = texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  const uniforms = {
    lens: { value: new Vector4() },
    scale: { value: new Vector2() },
    paper: { value: new Vector3() },
    focus: { value: new Vector2() },
    phase: { value: 0 },
    alpha: { value: 0 },
    clock: { value: 0 },
    dpr: { value: 1 },
    walk: { value: 0 },
    field: { value: texture },
  };
  const shared = { depthWrite: false, depthTest: false, transparent: true, blending: AdditiveBlending, uniforms };
  const plate = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      ...shared,
      vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: chart,
    }),
  );
  const marks = new Points(
    yield* survey(compact),
    new ShaderMaterial({ ...shared, vertexShader: points, fragmentShader: ink }),
  );
  marks.frustumCulled = plate.frustumCulled = false;
  root.add(plate, marks);
  return {
    root,
    update(frame: Frame, view: ChartView, q: number) {
      const { width, height, dpr, time } = frame;
      uniforms.lens.value.set(view.x, view.y, view.ox, view.os);
      uniforms.scale.value.set(view.east, view.south);
      uniforms.paper.value.set(width, height, Number(view.portrait));
      const spots = [view.cross, view.station, view.fossil, view];
      const i = Math.max(0, Math.min(2, Math.floor(q) - 3));
      const from = spots[i]!,
        to = spots[i + 1]!;
      const shift = step(i + 3.22, i + 3.75, q);
      uniforms.focus.value.set((from.x + (to.x - from.x) * shift) / width, (from.y + (to.y - from.y) * shift) / height);
      uniforms.phase.value = q;
      uniforms.alpha.value = step(2.491, 2.84, q) - step(6.24, 6.69, q);
      uniforms.walk.value = walkAt(q);
      uniforms.clock.value = time;
      uniforms.dpr.value = dpr;
    },
    dispose() {
      texture.dispose();
      for (const item of [plate, marks]) {
        item.geometry.dispose();
        item.material.dispose();
      }
    },
  };
}
