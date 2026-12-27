import { BufferAttribute, BufferGeometry, Points, ShaderMaterial, Vector2, type Vector3 } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom } from './ink';
import { nightAt } from './layout';

// A pair of inclined streams, each with a broad spray and a finer returning curl.
// The path and its wake are sampled from one clock, including on a reverse scrub.
const vertexShader = /* glsl */ `
  attribute vec4 grain;
  uniform vec2 center, companion, pixel, drift;
  uniform float size, dpr, clock, split, blue, night, count, opacity;
  varying vec4 glow;
  varying float spark;

  mat2 tilt(float a) {
    float s=sin(a), c=cos(a);
    return mat2(c,s,-s,c);
  }
  void main() {
    float twin=step(0.,grain.x);
    float mass=grain.y;
    float curl=grain.z;
    float wake=grain.w;
    float phase=position.x*6.283;
    float t=clock*(.041+.035*position.y);
    float age=fract(position.z+t-.026*wake);
    float scatter=position.y*position.y*position.y;
    float pulse=sin(phase+clock*(.94+1.8*position.y));
    float gleam=.74+.20*pulse+.11*sin(5.1*phase+clock*3.4);

    // Each star winds out from the track. The two streams turn through
    // different planes so their foreground and background grains trade places.
    float turn=age*(13.26-4.23*age)+.31*sin(6.*age+clock*.44);
    float angle=turn+curl*2.76+twin*2.83+clock*.145+scatter*(phase-3.14);
    float reach=.037+age*(.79+.32*age);
    reach*=1.+(.07+.21*scatter)*sin(phase*8.+age*6.)+.12*cos(2.*angle+clock*.37);
    float lift=.19*sin(3.*angle+clock*.51)+(.14+scatter*.63)*cos(phase*3.);
    vec3 p=reach*vec3(cos(angle),sin(angle),lift);
    p.yz=tilt(.85-1.31*curl+.21*sin(clock*.38+2.*twin))*p.yz;
    p.xy=tilt(.47-.68*curl-.86*twin*split)*p.xy;
    float depth=1./(1.-p.z*.32);

    // Separate in a loose procession, then catch the second anchor exactly.
    float bridge=split*(1.-split);
    float along=split-bridge*age*age;
    vec2 anchor=mix(center,companion,twin*along);
    vec2 tail=drift*age*age;
    vec2 xy=p.xy*depth*(1.-.71*length(tail))-2.51*tail;
    gl_Position=vec4(anchor+xy*size*pixel,0.,1.);

    float fade=smoothstep(0.,.09,age)*(1.-smoothstep(.69,1.,age));
    fade*=1.-smoothstep(.73,1.,abs(grain.x)/count);
    float power=mass*mass*mass;
    spark=smoothstep(.88,1.,mass)*(1.-step(.01,wake));
    float width=(1.05+.91*mass+1.93*power*power)*depth;
    width*=clamp(pow(size/54.,.24),.65,1.14)*(.72+.42*gleam)*(1.-.73*sqrt(wake));
    gl_PointSize=max(4.,width*dpr*6.);
    float alpha=fade*(.59+.74*mass)*gleam*depth*(1.-.93*sqrt(wake));
    float heat=.08+.51*mass+.21*gleam+.19*sin(phase*7.);
    vec3 ember=mix(vec3(.69,.046,.07),vec3(1.,.39,.04),heat);
    vec3 gold=mix(vec3(1.,.46,.07),vec3(1.,.98,.72),heat);
    vec3 ice=mix(vec3(.045,.44,1.),vec3(.64,1.,1.),heat);
    glow=vec4(mix(ember,mix(gold,ice,twin*blue),night),opacity*alpha);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float night;
  varying vec4 glow;
  varying float spark;
  void main() {
    vec2 d=abs(gl_PointCoord*2.-1.);
    float r=dot(d,d);
    float heart=1.27*exp(-44.*r);
    float rays=.91*exp(-52.*min(d.x,d.y)-3.3*r)*spark;
    float mist=exp(-4.7*r)*(.11+.177*spark)*(1.-smoothstep(.62,1.,r));
    vec3 light=mix(glow.rgb,vec3(1.,.99,.93),spark*heart*(.47+.12*night));
    gl_FragColor=vec4(light,min(1.,glow.a*(heart+rays+mist)));
  }
`;

export function createStar(compact = false) {
  const random = seedRandom(17071);
  const capacity = compact ? 1500 : 3400;
  const seeds: number[] = [];
  const grains: number[] = [];
  // Each prefix contains both colours and all their trail samples. Only the
  // full Albireo view needs the entire field of stars.
  const ends = new Uint16Array(capacity);
  for (let i = 0; i < capacity; i++) {
    for (let side = -1; side <= 1; side += 2) {
      const phase = random(),
        noise = random(),
        start = random();
      const mass = random();
      const curl = random() < 0.32 ? 1 : 0;
      // Sample a short trail behind just the brightest stars.
      for (let j = mass > 0.961 ? 8 : 0; j >= 0; j--) {
        seeds.push(phase, noise, start);
        grains.push(side * (i + 0.5), mass, curl, j / 8);
      }
    }
    ends[i] = seeds.length / 3;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(seeds), 3));
  geometry.setAttribute('grain', new BufferAttribute(new Float32Array(grains), 4));
  const uniforms = {
    center: { value: new Vector2() },
    companion: { value: new Vector2() },
    pixel: { value: new Vector2() },
    drift: { value: new Vector2() },
    split: { value: 0 },
    blue: { value: 0 },
    size: { value: 0 },
    count: { value: 0 },
    dpr: { value: 1 },
    night: { value: 0 },
    clock: { value: 0 },
    opacity: { value: 1 },
  };
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader,
    fragmentShader,
  });
  const root = new Points(geometry, material);
  root.frustumCulled = false;
  root.renderOrder = 100;
  return {
    root,
    update(frame: Frame, projected: Vector3, companion = projected, split = 0, blue = 0, driftX = 0, driftY = 0) {
      const { width, height, dpr, time } = frame;
      const t = frame.progress * 7;
      const unit = Math.max(0.66, Math.min(1.58, (Math.min(width * 1.36, height) / 900) ** 0.64));
      const sky = step(0.24, 1.9, t);
      const atlas = step(2.27, 2.76, t);
      const film = step(3.25, 3.81, t);
      const pen = step(5.36, 5.96, t);
      const radius = unit * (55 + 23 * sky - 40 * atlas + 4 * film - 28 * pen);
      const size = radius + (Math.min(width * 0.181, height * 0.189) - radius) * blue;
      const count = Math.min(capacity, 18 + 0.085 * size ** 2 * (1 + 0.5 * split));
      geometry.setDrawRange(0, ends[Math.ceil(count) - 1]!);
      uniforms.center.value.set(projected.x, projected.y);
      uniforms.companion.value.set(companion.x, companion.y);
      uniforms.pixel.value.set(2 / width, 2 / height);
      // Measure the wake in screen pixels to preserve its angle in portrait.
      const drift = uniforms.drift.value.set(driftX * width, driftY * height);
      drift.multiplyScalar(1 / Math.hypot(drift.x, drift.y, height * 0.74));
      uniforms.split.value = split;
      uniforms.blue.value = blue;
      uniforms.size.value = size;
      uniforms.count.value = count;
      uniforms.dpr.value = dpr;
      uniforms.night.value = nightAt(t);
      uniforms.clock.value = time;
      uniforms.opacity.value = 1 - step(6.4, 6.65, t);
      root.visible = t < 6.65;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
