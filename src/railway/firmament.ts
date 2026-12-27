import { DataTexture, LinearFilter, RepeatWrapping, Vector4 } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom, type Ink } from './ink';

// The glow and the stars use the same curved, split galactic plane. Each channel
// of a tiny tile supplies independent random values for the folds in the dust.
const river = /* glsl */ `
  uniform sampler2D flecks;
  uniform vec4 drift;
  float spine(float x) {
    if(page>4.)return x*mix(.78,.45,drift.w)+.064*sin(5.3*x+.27)-.032*cos(10.*x);
    return x*mix(.58,.27,drift.w)+.047*sin(5.7*x+.43)+.02*sin(11.*x-1.6);
  }
  float shelter(vec2 p) {
    float reader=1.-smoothstep(2.28,2.47,page);
    float atlas=smoothstep(2.47,2.63,page);
    float left=1.-smoothstep(-.045,.085,p.x);
    float upper=smoothstep(.012,.13,p.y);
    float cover=left*(reader*upper+atlas);
    if(screenPx.x<1.08*screenPx.y) {
      float shortPage=1.-smoothstep(560.,840.,screenPx.y);
      cover=(reader+atlas)*smoothstep(.066,.183,p.y+.067*shortPage);
    }
    if(page>4.) {
      float right=smoothstep(.015,.215,p.x)*(1.-smoothstep(.26,.48,p.y));
      float phone=smoothstep(.029,.209,p.y);
      float protection=mix(right,phone,step(screenPx.x,1.08*screenPx.y));
      cover=protection*(1.-smoothstep(4.92,5.04,page));
    }
    return 1.-.968*cover;
  }
  vec3 nebula(vec2 p) {
    vec2 q=p*vec2(7.4,12.7)/64.;
    mat2 curl=mat2(1.91,1.36,-1.36,1.91);
    vec3 a=texture2D(flecks,q).rgb-.5;
    q=curl*q+a.xy*.009;
    vec3 b=texture2D(flecks,q).rgb-.5;
    q=curl*q+b.xy*.007;
    vec3 c=texture2D(flecks,q).rgb-.5;
    q=curl*q;
    vec3 d=texture2D(flecks,q).rgb-.5;
    vec3 e=texture2D(flecks,curl*q).rgb-.5;
    vec3 cloud=a*.49+b*.33+c*.24+d*.16+e*.12;
    float y=p.y+cloud.x*.137;
    float arm=y+.025*sin(17.*p.x+.9)+.063*cloud.y;
    float lane=1.-smoothstep(.001,max(.006,.028+cloud.z*.046),abs(arm));
    float rift=1.-smoothstep(.001,.023,abs(arm+.054*cos(9.*p.x)+.031*cloud.z));
    float core=exp(-18.*(p.x-.218)*(p.x-.218));
    float mass=exp(-82.*y*y)*(.68+.65*core);
    float light=mass*(1.-.8*lane)*(1.-.49*rift)*max(.0,.68+cloud.y*2.34);
    return vec3(light,core,cloud.z);
  }
`;

export const milkyWay = /* glsl */ `
  ${river}
  vec3 starlight(vec2 p, float grain) {
    vec2 k=(p-drift.xy)/drift.z;
    k.y-=spine(k.x);
    float gap=abs(k.y);
    vec3 haze=vec3(.035,.092,.207)*exp(-12.*gap*gap);
    if(gap<.37) {
      vec3 dust=nebula(k);
      vec3 inkBlue=vec3(.135,.276,.43);
      vec3 pearl=vec3(.61,.463,.354);
      if(page>4.) {
        inkBlue=vec3(.163,.335,.727);
        pearl=vec3(.65,.459,.615);
      }
      vec3 light=mix(inkBlue,pearl,smoothstep(.1,.9,dust.y)*clamp(.59+1.77*dust.z,0.,1.));
      float stipple=.62+.4*grain+.88*pow(grain,13.);
      haze+=light*dust.x*stipple;
    }
    return haze*shelter(p);
  }
`;

const stars = /* glsl */ `
  ${river}
  attribute vec3 light;
  void main() {
    float z=position.z;
    float front=z*z*z;
    float mass=light.x;
    float seed=light.y;
    bool field=light.z<0.;
    bool cluster=light.z==0.;
    vec2 p=position.xy;
    float density=1.;
    if(cluster) {
      p.x*=screenPx.y/screenPx.x;
      p+=vec2(.365,-.079);
      density=.96;
    } else if(!field) {
      density=.43+1.55*nebula(p).x;
      p.y+=spine(p.x);
    }
    // Nearby lights overtake the threads of the river as the camera advances.
    float travel=smoothstep(1.44,2.71,page);
    float zoom=1./(1.-front*(travel-.35)*.72);
    p=p*(drift.z*zoom)+drift.xy;
    p+=front*(hand.xy*.037+vec2(-.105,.025)*(travel-.4));
    p+=front*.008*vec2(cos(.28*clock+seed*71.),sin(.31*clock+seed*97.));
    gl_Position=vec4(p*2.,.87,1.);
    float spark=mass*mass;
    spark*=spark;
    spark*=spark;
    float pulse=.81+.19*sin(.91*clock+seed*231.);
    float reveal=smoothstep(1.38,1.81,page+.16*p.y);
    float fade=1.-smoothstep(2.5,2.93,page);
    if(page>4.)fade=smoothstep(4.45,4.824,page)*(1.-smoothstep(4.955,5.197,page));
    float bright=(.27+1.19*spark)*pulse*min(1.8,density);
    bright*=reveal*fade*shelter(p)*smoothstep(-.48,-.32,p.y);
    float size=(field?1.26:1.03)+.58*z+.83*spark;
    size*=clamp(screenPx.y/940.,.87,1.31)*mix(1.,.83,drift.w);
    float id=-1.;
    if(cluster) {
      size*=.92;
      bright*=.89;
    } else if(mass>.995) {
      id=-2.;
      size=(12.+(mass-.995)*5330.)*pulse;
      bright*=1.11+front*.39;
    } else if(front>.8 && seed>.923) {
      id=abs(light.z);
      size=(8.+8.*mass)*zoom;
      bright*=.9;
    }
    vec3 color=mix(vec3(.46,.712,1.),vec3(.94,.979,1.),mass);
    if(seed<.157) color=vec3(1.,.78,.46);
    paint(color,bright,size,id,.93*seed-.44,.28);
  }
`;

export function createFirmament(ink: Ink, compact: boolean) {
  const rand = seedRandom(71283);
  const noise = new Uint8Array(64 * 64 * 4);
  for (let i = 0; i < noise.length; i++) noise[i] = rand() * 256;
  const flecks = new DataTexture(noise, 64, 64);
  flecks.wrapS = flecks.wrapT = RepeatWrapping;
  flecks.magFilter = flecks.minFilter = LinearFilter;
  flecks.needsUpdate = true;
  const drift = new Vector4();
  const uniforms = { ...ink.uniforms, flecks: { value: flecks }, drift: { value: drift } };

  const positions: number[] = [];
  const lights: number[] = [];
  for (let i = 0; i < (compact ? 14000 : 34000); i++) {
    const field = i % 3 === 0;
    const width = field ? 1.53 : 0.16 + 0.44 * rand() ** 2;
    positions.push(1.48 * (rand() - 0.5), width * (rand() - 0.5), rand());
    const glyph = Math.floor(1 + rand() * (ink.type.size - 1));
    lights.push(rand(), rand(), field ? -glyph : glyph);
  }
  // One small, inclined spiral floats beyond the near bank of stars.
  for (let i = 0; i < (compact ? 610 : 1400); i++) {
    const radius = 0.092 * rand() ** 1.42;
    const phi = radius * 60 + Math.PI * (i % 2) + 1.12 * (rand() - 0.5);
    const x = radius * Math.cos(phi);
    const y = radius * 0.29 * Math.sin(phi) + (rand() - 0.5) * 0.006;
    positions.push(0.87 * x - 0.49 * y, 0.49 * x + 0.87 * y, 0.24);
    lights.push(0.23 + 0.62 * rand(), rand(), 0);
  }
  const cloud = ink.points(positions, { light: [3, lights] }, stars, 2);
  cloud.material.uniforms = uniforms;
  let firstFrame = true;
  return {
    cloud,
    uniforms,
    update({ progress, width, height, pointer, time }: Frame) {
      const t = progress * 7;
      const platform = t > 4.425 && t < 5.2;
      const inView = (t > 1.29 && t < 2.93) || platform;
      // Warm the point shader with the opening frame, before any scroll input.
      cloud.visible = inView || firstFrame;
      firstFrame = false;
      if (!cloud.visible) return;
      cloud.geometry.setDrawRange(0, inView ? Infinity : 0);
      if (!inView) return;
      const portrait = 1 - step(0.85, 1.23, width / height);
      if (platform) {
        const enter = step(4.45, 4.905, t);
        const leave = step(4.917, 5.175, t);
        drift.set(
          -0.289 + 0.124 * portrait + 0.17 * leave + 0.012 * pointer.x,
          -0.118 + 0.153 * enter - 0.172 * portrait + 0.113 * leave + 0.012 * pointer.y,
          0.81 + 0.225 * enter + 0.6 * leave,
          portrait,
        );
        return;
      }
      const approach = step(1.44, 2.78, t);
      const opening = step(2.21, 2.62, t);
      drift.set(
        0.101 - approach * 0.222 - 0.077 * opening * (1 - portrait) + 0.012 * pointer.x + 0.006 * Math.sin(0.14 * time),
        0.054 - portrait * 0.086 + 0.033 * approach + opening * (0.025 + 0.094 * portrait) + 0.009 * pointer.y,
        0.948 + 0.19 * approach,
        portrait,
      );
    },
    dispose() {
      flecks.dispose();
    },
  };
}
