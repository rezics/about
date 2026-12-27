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
import { bend } from './layout';
import { relief } from './relief';
import { landmarks, type ChartView } from './route';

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
  const capacity = compact ? 105_000 : 255_000;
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
  // Gold and ice travel separately before they settle on the same river.
  // Keep the grains independent, even at the moment the pulses align.
  for (let i = 0; i < (compact ? 6400 : 14_300); i++) {
    if (i % 768 === 0) yield;
    const s = 38 + random() * 387;
    const lane = noise() * (random() < 0.67 ? 1.25 : 5.8);
    const grain = random();
    point(lane, s, 1.25 + grain ** 3 * 2.26, 1.16, 0.23 + 0.74 * grain, i % 2 ? -1 : -2, random());
  }
  // The three lights have the same projection as the labels in the page.
  for (const [i, pt] of landmarks.entries()) {
    point(pt.x, pt.s, 54, 1.2, 0.32, 3);
    point(pt.x, pt.s, 5.2, 1.2, 1);
    for (let j = 0; j < 96; j++) point(pt.x, pt.s, 1.25, 1.2, 0.64, 4 + i, j / 96);
  }
  yield* relief(compact, random, point);
  if (count > capacity) throw new Error('Atlas sampling exceeded the point budget');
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
  uniform float phase,alpha,clock,dpr;
  vec2 toSheet(vec2 pixel) {
    vec2 d=pixel-lens.xy;
    return lens.zw + vec2(dot(scale,d),dot(vec2(scale.y,-scale.x),d))/dot(scale,scale);
  }
  float quiet(vec2 st) {
    float page=(1.-smoothstep(.31,.51,st.x))*(1.-smoothstep(.57,.733,st.y));
    float narrow=1.-smoothstep(.26,.529,st.y);
    float cover=mix(page,narrow,paper.z);
    float openMap=smoothstep(2.55,2.96,phase)-smoothstep(3.21,3.66,phase);
    return 1.-cover*.83*(1.-openMap);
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
    c*=1.-.64*exp(-6.*dot(st-focus,st-focus));
    gl_FragColor=vec4(c,alpha*quiet(st)*vignette*smoothstep(2.29,2.87,phase));
  }
`;

const points = /* glsl */ `
  ${common}
  attribute vec4 etch;
  uniform float slip;
  varying vec4 tone;
  varying float kind;
  void main(){
    float s=-position.z;
    float x=position.x;
    kind=etch.w;
    float fixedSize=step(4.,kind);
    float chart=smoothstep(2.26,2.89,phase);
    float merge=smoothstep(2.17,2.83,phase);
    float beat=1.;
    if(kind<-.5) {
      float v=position.y;
      // Fade out at both edges of the survey before wrapping.
      s=38.+mod(s-38.+clock*(2.4+v*1.64)+phase*19.,387.);
      x+=9.*sin((s-186.)*.045)-6.*cos((s-197.)*.098)+2.*cos(.234*s)+4.+2.8*sin(s*.012);
      x+=2.74*sin(.134*s+v*.91+clock*.53)+1.24*sin(.315*s+1.4*v-clock*.46);
    }
    vec2 delta=vec2(x,s)-lens.zw;
    vec2 px=lens.xy+vec2(dot(scale,delta),dot(vec2(scale.y,-scale.x),delta));
    if(kind<-.5) {
      float stow=smoothstep(1.35,1.83,phase+.13*(position.y-.5));
      float w=(s-244.)/231.;
      float tide=paper.z*.085+.31-.61*w+.028*sin(w*11.+1.9)+.021*sin(w*6.87)+.008*x;
      vec2 galaxy=paper.xy*vec2(.60+w,tide);

      // Two performances of the same phrase. On the sight line through
      // Cygnus both the crests and the waves of light land on the same beat.
      float side=kind< -1.5?1.:-1.;
      float apart=abs(slip);
      float u=.5+(s-233.)/223.;
      float rhythm=side*slip;
      float h=u+.071*rhythm;
      float wave=.029*sin(12.5*h+.24*clock)+.016*sin(18.2*h+1.16-.32*clock);
      float lane=.018+apart*.027;
      float bank=.81-.064*(u-.47)+.026*sin(5.3*u-.73);
      float drift=.0021*position.x+.005*(position.y-.5);
      float y=bank+wave+side*lane+drift;
      y=mix(y,.842+.59*(y-.81),paper.z);
      vec2 current=paper.xy*vec2(u,y);
      float glint=.5+.5*cos(24.1*u-1.74*clock+3.4*rhythm);
      beat=mix(.55+.85*glint*glint+.16*(1.-apart),1.,merge);
      px=mix(galaxy,mix(current,px,merge),stow);
    }
    vec2 st=px/paper.xy;
    float brightness=etch.z;
    if(kind>=0.) brightness*=mix(kind==1.?.21:.09,1.,chart);
    if(kind<0.)brightness*=beat*(1.19-.61*chart)*smoothstep(1.32,1.65,phase-.16*abs((s-244.)/175.));
    if(kind>=0.&&etch.y>1.1)brightness*=chart;
    if(kind==7.){
      float height=position.y;
      float lift=smoothstep(2.23,2.95,phase-.14*sin(.07*s)-.0018*height);
      float above=1.-smoothstep(3.08,3.65,phase);
      float factor=clamp(paper.y/paper.x*.72,.85,1.89);
      vec2 foot=vec2(x+8.,s-281.);
      px.y-=lift*above*((factor-1.)*max(0.,-foot.x)+height*factor)*length(scale);
      px.y-=(1.-lift)*(s-181.)*.00049*paper.y;
      st=px/paper.xy;
      brightness=etch.z*lift*above*(etch.y>1.?1.52:1.16);
    }else if(kind>3.5){
      float past=smoothstep(2.56+(kind-4.)*.11,2.75+(kind-4.)*.11,phase);
      float radius=7.5+5.*past;
      float a=position.y*6.28318;
      px+=radius*vec2(cos(a),sin(a));
      brightness*=(.41+past*.59)*(1.-smoothstep(3.56,3.9,phase));
    }else{
      float seed=fract(s*18.79+x*13.);
      float wave=sin(clock*1.02+seed*6.28);
      if(kind==1.)px.y+=sin(clock*.63+x*.85+s*.43)*.98;
      if(kind<=1.) {
        float width=kind<0.?mix(.004+.019*seed,.003+.011*seed,paper.z):.004+.018*seed;
        px.y+=(1.-chart)*wave*width*paper.y;
      }
      brightness*=.85+.15*wave;
    }
    float fade=smoothstep(39.,91.,s)*(1.-smoothstep(390.,424.,s));
    float factor=clamp(pow(length(scale)/8.2,.56),.68,1.33);
    float v=brightness*fade*alpha;
    float w=etch.x*mix(factor,1.,fixedSize);
    vec3 color=etch.y>1.?vec3(1.,.686,.281):mix(vec3(.139,.487,.98),vec3(.91,.99,1.),etch.y);
    if(kind<0.) {
      vec3 honey=mix(vec3(1.,.325,.099),vec3(1.,.91,.49),position.y);
      vec3 ice=mix(vec3(.164,.542,1.),vec3(.46,1.,.936),position.y);
      color=kind< -1.5?mix(ice,honey,merge):honey;
    }
    gl_PointSize=max(1.,dpr*w);
    float compact=smoothstep(.81,1.8,paper.y/paper.x);
    tone=vec4(color,v*quiet(st)*(1.-.32*compact*chart));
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
    slip: { value: 0 },
    alpha: { value: 0 },
    clock: { value: 0 },
    dpr: { value: 1 },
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
      uniforms.focus.value.set(view.portrait ? 0.5 : 0.7, view.portrait ? 0.64 : 0.47);
      uniforms.phase.value = q;
      uniforms.slip.value = Math.tanh((q - 2) * 7.5);
      uniforms.alpha.value = (step(bend.gone, 1.63, q) - step(4.26, 5.04, q)) * (1 - 0.81 * step(3.47, 4.1, q));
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
