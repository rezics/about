import { Group, Vector3, Vector4 } from 'three';
import { crest, halfGauge, trackX, trackHeight, type createFlight } from './flight';
import { seedRandom, type Ink } from './ink';
import { stars } from './route';
import { distanceFade, engrave } from './silver';

const route = /* glsl */ `
  attribute vec4 rail;
  attribute vec4 detail;
  uniform vec3 progress;
  uniform vec4 destinations[${stars.length}];
  ${distanceFade}
  void main(){
    float kind = detail.x;
    float rnd = detail.y;
    float width = detail.z;
    float s = -position.z;
    float release = progress.x;
    float dust = step(2.5,kind)*(1.-step(3.5,kind));
    float stream = step(3.5,kind);
    float ties = step(.5,kind)*(1.-step(1.5,kind));
    float sparks = step(1.5,kind)*(1.-step(2.5,kind));
    vec3 offset = vec3(rail.x,0.,rail.y)*rail.z;
    offset.y = rail.w;
    vec3 p = position + offset;
    float glimmer = .5+.5*sin(clock*2.9+detail.y*32.+s*5.);
    if (sparks>.5) {
      p.y += .146*sin(clock*.87+rnd*6.28+s);
      p.x += .055*sin(clock+rnd*6.3);
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    float unit = screenPx.y*projectionMatrix[1][1]*.5/max(.01,-eye.z);
    vec4 clip = projectionMatrix*eye;
    float fade = distanceFade(clip,s,-eye.z);
    float angle = 0.;
    float id = -1.;
    float w = clamp(pow(unit/38.,.52),.76,2.3) * (1.04+1.13*rnd);
    float alpha = (.51+.24*rnd) * (1.-.18*glimmer);
    vec3 silver = mix(vec3(.42,.65,.95),vec3(.97,.99,1.),rnd);
    vec3 gold = vec3(1.,.687,.285);
    vec3 color = mix(mix(ink,vec3(.424,.568,.722),rnd*.68),silver,sky);
    if(stream>.5) {
      float side=abs(rail.z);
      float light=.44+.36*glimmer;
      w=clamp(unit*.069,1.5,52.);
      angle=sign(rail.z)*(.15+.09*sin(s*.35));
      id=detail.w-1.;
      color=mix(silver,gold,step(.83,rnd));
      alpha=sky*light*smoothstep(42.,154.,unit)*(1.-smoothstep(1.03,2.19,side));
    } else if(ties>.5) {
      w *= .92;
      alpha *= .52-sky*.26;
      color *= mix(.97,.85,sky);
      if(detail.w>.5) {
        id=detail.w-1.;
        w = clamp(unit*mix(.122,.065,sky),1.5,56.);
        alpha *= smoothstep(11.,43.,unit)*(1.+1.41*sky);
        angle = rail.z*.03;
      }
    } else if(sparks>.5) {
      color = mix(color,mix(red,gold,sky),step(.67,rnd));
      float spark = step(.944,rnd)*sky;
      alpha *= (.31+.45*glimmer);
      w *= mix(.96,4.+4.*glimmer,spark);
      if (spark>.5) id=-2.;
      else if (detail.w>.5) {
        w = clamp(unit*.164,1.,33.);
        id = detail.w-1.;
        angle = 2.4*rnd-.6+.44*sin(clock*.25+width);
      }
    } else {
      alpha *= 1.-.27*sky;
    }
    if(dust>.5) {
      alpha=(.32+.56*rnd)*smoothstep(.035,.198,release);
      w=(.89+width*1.41)*clamp(screenPx.y/930.,.87,1.32);
      color=mix(silver,gold,step(.84,width));
    }

    if(release>0. && fade>.0001) {
      // The steel, type and dust all leave from their own points on this
      // last view. Local eddies give neighbours a related, reversible drift.
      float start=.014+.10*width+.067*(.5+.5*sin(s*3.71+rail.z*1.4));
      float travel=clamp((release-start)/(.93-start),0.,1.);
      float free=smoothstep(.0,.32,travel);
      float glide=travel*travel*(2.-travel);
      float depth=-eye.z;
      vec3 seed=fract(vec3(rnd+width*3.1,rnd*31.1+width,width*1.414+rnd*12.73));
      vec3 wind=seed-.5+.56*(fract(seed.zxy*53.7)-.5);
      float knot=sin(.92*s+1.84*rail.z);
      float curve=6.28*seed.z+.27*s+glide*4.7;
      vec2 curl=vec2(sin(curve),cos(curve))*(.12+.21*width);
      float reach=mix(.76,1.15,1.-smoothstep(8.,27.,depth));
      float drift=reach*(.63*glide+.23*travel);
      float slide=wind.x*1.83+.11+.22*knot;
      vec3 sweep=vec3(slide,.38*slide+.64*wind.y+.22+.092*knot,wind.z);
      sweep.xy+=curl*(1.-glide);
      vec2 foot=clip.xy/clip.w*.5+.5;
      eye.xyz+=depth*drift*sweep;
      clip=projectionMatrix*eye;
      vec2 screen=clip.xy/max(.01,clip.w)*.5+.5;
      float avoid=1.-smoothstep(.08,.36,length((screen-vec2(.5,.7))*vec2(.64,1.)));
      float amber=step(.75,seed.y-.16*slide);
      vec3 tint=mix(vec3(.36,.66,.98),vec3(.92,.97,1.),width);
      tint=mix(tint,vec3(1.,.66,.257),amber);
      float star=step(.987,seed.x);
      color=mix(color,tint,free);
      // Finish shrinking the printed glyph before switching to a point.
      float size=(.85+1.14*rnd+star*(4.+5.*glimmer))*clamp(screenPx.y/870.,.8,1.38);
      w=mix(w,size,smoothstep(0.,.31,free));
      alpha*=1.-smoothstep(.49+.35*seed.y,1.,release);
      alpha*=(1.-.92*free*avoid)*mix(1.,.75+.51*glimmer,free);
      if(free>.31)id=star>.5?-2.:-1.;
      // Let the dots on the sleepers arrive at each destination just before
      // the corresponding stroke of the chart is drawn.
      if(dust>.5 && seed.x<.77) {
        int index=min(int(rnd*${stars.length}.),${stars.length - 1});
        vec4 places=destinations[index];
        vec2 end=(screenPx.x<1.08*screenPx.y?places.zw:places.xy)*vec2(1.,-1.)+vec2(0.,1.);
        float startAt=.074+.026*float(index)+seed.y*.321;
        float landAt=.612+.05*float(index)+seed.y*.172;
        float arc=smoothstep(startAt,landAt,release);
        float lift=smoothstep(.087,.527,release);
        vec2 origin=mix(foot,vec2(.51,.434)+.048*wind.xy,lift);
        vec2 delta=end-origin;
        vec2 bend=vec2(-delta.y,delta.x)*sin(arc*3.14159);
        float curl=.186*sin(float(index)*2.17+1.26)+.026*seed.x;
        vec2 path=origin+delta*arc+bend*curl;
        path+=vec2(.007*wind.x,.012*wind.y)*sin(arc*3.14159);
        clip.xy=2.*(path-.5)*clip.w;
        color=mix(color,vec3(1.,.71,.338),lift*.22+arc*.72);
        w*=1.+lift*(.24+.7*seed.z+.4*(1.-seed.y));
        alpha=mix(alpha,.24+.57*seed.x+.39*(1.-seed.y),lift)*(1.-smoothstep(.951,1.,arc));
      }
    }
    gl_Position=clip;
    paint(color,fade*alpha,w,id,angle,.24);
  }
`;

export function createRails(ink: Ink, compact: boolean) {
  const root = new Group();
  const random = seedRandom(3185);
  const pos: number[] = [],
    rail: number[] = [],
    detail: number[] = [];
  const chars = [...ink.type.values()];
  const letters = [...ink.text.lines.join('')].map((c) => ink.type.get(c)!.id + 1);
  let cursor = 0;
  let rest = 0;
  const spacing = compact ? 0.049 : 0.031;
  for (let s = -4; s < crest + 7;) {
    const dx = (trackX(s + 0.01) - trackX(s - 0.01)) / 0.02;
    const dz = 1 / Math.hypot(1, dx);
    const x = trackX(s),
      y = trackHeight(s);
    const put = (kind: number, side: number, high: number, glyph: boolean | number = false, jitter = 0) => {
      pos.push(x, y, -s + jitter);
      rail.push(dz, dx * dz, side, high);
      detail.push(
        kind,
        random(),
        random(),
        typeof glyph === 'number' ? glyph : glyph ? chars[Math.floor(random() * chars.length)]!.id + 1 : 0,
      );
    };
    for (const k of [-1, 1]) {
      put(0, k * (halfGauge + 0.077 * (random() - 0.5)), (random() - 0.64) * 0.105);
      const fuzz = random() ** 4;
      put(
        2,
        k * (halfGauge + (random() - 0.37) * (0.15 + 2.6 * fuzz)),
        (random() - 0.32) * (0.24 + 1.8 * fuzz),
        random() < 0.19,
      );
    }
    if (rest <= 0) {
      if (s > 68) {
        for (let j = -22; j <= 22; j++) put(1, j * 0.052, -0.078, letters[cursor++ % letters.length]);
      }
      const n = compact ? 34 : 61;
      for (let j = 0; j < n; j++) {
        put(1, 2.5 * (random() - 0.5), -0.073 - random() * 0.055, s <= 68 && j % 4 === 0, (random() - 0.5) * 0.173);
      }
      rest += 0.689;
    }
    rest -= spacing;
    s += spacing * dz;
  }
  // Rows of type peel away from the sleepers on either bank. Their pitch
  // comes from the same line of text that runs through the gate.
  for (const side of [-1, 1]) {
    for (let lane = 0; lane < (compact ? 3 : 5); lane++) {
      for (let s = 76; s < crest; s += 0.126) {
        const dx = (trackX(s + 0.01) - trackX(s - 0.01)) * 50;
        const dz = 1 / Math.hypot(1, dx);
        const distance = 0.96 + 0.162 * lane + 0.063 * Math.sin(0.88 * s + 1.1 * lane);
        const high = 0.039 * lane + (0.042 + 0.057 * lane) * Math.sin(0.403 * s + 0.9 * lane);
        pos.push(trackX(s), trackHeight(s), -s);
        rail.push(dz, dx * dz, side * distance, high);
        detail.push(4, random(), random(), letters[cursor++ % letters.length]!);
      }
    }
  }
  // Extra grains resolve the foreground sleepers as their engraving breaks up.
  // They are submitted only for the brief release, as the chart opens.
  const progress = { value: new Vector3() };
  const steel = engrave(ink, progress);
  const sleepers = steel.sleepers.filter((s) => s >= 133 && s < crest);
  const steelCount = pos.length / 3;
  const grains = compact ? 4800 : 12700;
  for (let i = 0; i < grains; i++) {
    const r = random();
    const tie = random() < 0.36;
    const s = tie ? sleepers[Math.floor(sleepers.length * r * r)]! : 133 + (crest - 133) * r * r;
    const dx = (trackX(s + 0.01) - trackX(s - 0.01)) * 50;
    const dz = 1 / Math.hypot(1, dx);
    const along = (i % 2 ? 1 : -1) * (halfGauge + 0.057 * (random() - 0.5));
    pos.push(trackX(s), trackHeight(s), -s);
    rail.push(dz, dx * dz, tie ? 2.4 * random() - 1.2 : along, (tie ? -0.1 : 0) + (random() - 0.5) * 0.077);
    detail.push(3, random(), random(), 0);
  }
  const dust = ink.points(pos, { rail: [4, rail], detail: [4, detail] }, route, 3);
  const destinations = stars.map(([, x, y, u, v]) => new Vector4(x, y, u, v).multiplyScalar(0.01));
  dust.material.uniforms = { ...dust.material.uniforms, progress, destinations: { value: destinations } };
  root.add(steel.line, dust);
  return {
    root,
    dispose: steel.dispose,
    update(field: ReturnType<typeof createFlight>['field']) {
      progress.value.set(field.release, field.horizon, field.reading);
      dust.geometry.setDrawRange(0, field.release > 0 ? steelCount + grains : steelCount);
      steel.line.visible = field.release < 0.31;
    },
  };
}
