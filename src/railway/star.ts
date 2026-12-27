import { BufferAttribute, BufferGeometry, Points, ShaderMaterial, Vector2, type Vector3, Vector4 } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom } from './ink';
import { bend, nightAt } from './layout';
import { coverPoints, covers } from './spread';

// Breath has its own clock. Only distance along the line changes the framing.
const vertexShader = /* glsl */ `
  attribute vec4 grain;
  attribute vec4 route;
  uniform vec2 covers[${covers}];
  uniform vec2 center, pixel;
  uniform vec4 touch;
  uniform float size, dpr, clock, night, count, opacity, release, openSky, approach;
  varying vec4 glow;
  varying float spark;

  mat2 tilt(float a) {
    float s=sin(a), c=cos(a);
    return mat2(c,s,-s,c);
  }
  void main() {
    float weight=grain.y;
    float phase=6.283*grain.z;
    float radius=length(position);
    float breath=.64*sin(clock*1.41+radius*2.)+.36*sin(clock*2.39+radius*3.2);
    float pulse=.5+.5*sin(phase+clock*(.93+1.3*grain.w));
    vec3 p=position;
    p.xz=tilt(.29*clock+.26*sin(p.y*3.+clock*.51))*p.xz;
    p.yz=tilt(.132*clock+.31*sin(p.x*2.-clock*.43))*p.yz;
    p+=vec3(sin(clock*.7+phase),cos(clock*.49+phase),cos(clock+phase))*.036;
    p.xy+=.075*vec2(sin(clock*.86+4.*p.x-2.*p.y),cos(clock*1.08+3.5*p.z+2.3*p.x));
    p*=1.+.094*breath+.116*sin(4.*p.x+clock*.74+p.z*5.);
    // The outer grains lean towards a nearby hand. A tap sends a short
    // wave through the volume. Its timing is independent of travel.
    float loose=smoothstep(.04,.83,radius);
    vec2 reach=touch.xy-p.xy;
    float pull=touch.z*(.15+.85*loose)*exp(-.42*dot(reach,reach));
    p.xy+=pull*(.88*reach+.28*vec2(-reach.y,reach.x));
    float age=touch.w-.112*radius-.062*grain.w;
    float bloom=approach*smoothstep(0.,.24,age)*(1.-smoothstep(.23,1.06,age));
    p.xy=tilt(bloom*(.26-.54*grain.z))*p.xy;
    p*=1.+bloom*(.32+1.18*grain.w+.36*loose);
    float depth=1./(1.-p.z*.24);
    float start=.14*grain.w+.14*(1.-min(1.,radius));
    float spread=smoothstep(start,start+.7,release);
    vec2 projected=center+p.xy*depth*size*pixel;
    vec2 origin=vec2(0.,-.107);
    vec2 arm=covers[int(route.z)]-origin;
    vec2 path;
    if(route.w<0.) {
      path=origin+arm+route.xy*pixel/max(pixel.x,pixel.y);
    } else {
      float t=route.x;
      vec2 normal=vec2(-arm.y,arm.x);
      float splay=route.y*sin(t*3.14159)+.043*sin(clock*.67+route.z*2.+t*3.14);
      path=origin+t*arm+normal*splay;
      path+=.05*(1.-abs(route.w))*vec2(cos(phase),sin(phase));
    }
    vec2 screen=mix(projected,path,spread);
    gl_Position=vec4(screen,0.,1.);

    float shimmer=.65+.32*pulse+.16*sin(5.*phase+clock*3.4);
    float fire=smoothstep(.926,1.,weight);
    float mass=weight*weight;
    float gain=clamp(pow(size/35.,.23),.58,1.4);
    float diameter=(1.14+1.31*mass+fire*1.75)*gain*depth*(.74+.36*pulse);
    spark=fire*(.53+.47*pulse);
    diameter*=1.+.21*pull+.27*bloom;
    diameter=mix(diameter,abs(route.w)*(1.2+1.6*mass+fire*2.2),spread);
    gl_PointSize=max(3.,diameter*dpr*5.6);

    float frost=smoothstep(.40,.96,.32*radius+.71*grain.w+.12*breath+.14*p.z);
    vec3 vermilion=mix(vec3(.76,.04,.015),vec3(1.,.41,.06),pulse);
    vec3 day=mix(vermilion,vec3(.015,.21,.48),frost*.83);
    vec3 dusk=mix(mix(vec3(1.,.58,.14),vec3(1.,.97,.75),pulse),vec3(.44,.8,1.),frost);
    vec3 ink=mix(day,dusk,night);
    ink=mix(ink,mix(vec3(.09,.27,.57),vermilion,step(.78,grain.w)),spread);
    float fade=1.-smoothstep(.83,1.,grain.x/count);
    float alpha=opacity*fade*(.61+.56*weight)*shimmer;
    alpha*=mix(depth*(1.-.43*smoothstep(.7,1.27,radius)),.74+.17*abs(route.w),spread);
    // Only the original grains are still in the centre during the release.
    alpha*=mix(1.,.063+.937*spread,openSky);
    glow=vec4(ink,alpha);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec4 glow;
  varying float spark;
  void main() {
    vec2 d=abs(gl_PointCoord*2.-1.);
    float r=dot(d,d);
    float heart=1.4*exp(-39.*r);
    float rays=exp(-45.*min(d.x,d.y)-3.8*r)*spark;
    float mist=exp(-5.6*r)*(.063+.179*spark)*(1.-smoothstep(.58,.96,r));
    vec3 light=mix(glow.rgb,vec3(1.,.99,.94),spark*heart*.46);
    gl_FragColor=vec4(light,min(1.,glow.a*(heart+rays+mist)));
  }
`;

// Threads of ink join the islands of colour. Some drift past the prints
// and out of the frame, keeping the edges of the burst open.
function branch(random: () => number) {
  const print = Math.floor(random() * covers);
  if (random() < 0.21) {
    const r = 0.171 * random() ** 1.04;
    const a = 2 * Math.PI * random();
    return [r * Math.cos(a), r * Math.sin(a), print, -1.23];
  }
  const strand = Math.floor(random() * 11);
  const t = random() * (random() < 0.53 ? 1 : 2.26);
  const drift = random() ** 3;
  const bend = (strand - 5) * 0.068 + 0.12 * Math.sin(print * 2.37);
  const flutter = 0.048 * Math.sin(7.52 * t + strand * 2.79);
  return [t, bend + flutter + (0.019 + 0.137 * drift) * (random() - 0.5), print, 1.02 - 0.58 * drift];
}

export function createStar(compact = false) {
  const random = seedRandom(17071);
  const capacity = compact ? 5800 : 12600;
  const pos: number[] = [];
  const grains: number[] = [];
  const routes: number[] = [];
  for (let i = 0; i < capacity; i++) {
    // Sample a volume with a denser ember at its heart and a porous edge.
    const z = random() * 2 - 1;
    const theta = random() * Math.PI * 2;
    const r = 0.89 * random() ** 0.62 + 0.32 * random() ** 7;
    const xy = r * Math.sqrt(1 - z * z);
    pos.push(Math.sin(theta) * xy, Math.cos(theta) * xy, z * r);
    grains.push(i, random(), random(), random());
    routes.push(...branch(random));
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geometry.setAttribute('grain', new BufferAttribute(new Float32Array(grains), 4));
  geometry.setAttribute('route', new BufferAttribute(new Float32Array(routes), 4));
  const uniforms = {
    center: { value: new Vector2() },
    touch: { value: new Vector4() },
    approach: { value: 0 },
    covers: coverPoints(),
    pixel: { value: new Vector2() },
    size: { value: 0 },
    count: { value: 0 },
    dpr: { value: 1 },
    night: { value: 0 },
    clock: { value: 0 },
    opacity: { value: 1 },
    release: { value: 0 },
    openSky: { value: 0 },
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
  return {
    root,
    update(frame: Frame, q: number, projected: Vector3) {
      const { width, height, dpr, time } = frame;
      const unit = Math.max(0.65, Math.min(1.55, (Math.min(width * 1.39, height) / 900) ** 0.65));
      const release = step(7.09, 7.68, q);
      const distance = step(0.99, bend.arrival, q);
      const size = unit * (q < 2 ? 29 + 9 * step(0.31, 0.95, q) - 31 * distance : 4 + 120 * release);
      // Grow the envelope without packing its centre with more particles.
      const count = Math.min(capacity, 27 + (q < 2 ? 0.23 : 0.43) * size ** 2 + release * 6200);
      const hand = frame.light;
      const near = 1 - step(1.11, 1.275, q);
      uniforms.approach.value = near;
      uniforms.touch.value.set(
        ((frame.pointer.x - projected.x) * width) / (2 * size),
        ((frame.pointer.y - projected.y) * height) / (2 * size),
        (hand?.hover ?? 0) * near,
        Math.min(2, time - (hand?.tappedAt ?? -2)),
      );
      geometry.setDrawRange(0, Math.ceil(count));
      uniforms.center.value.set(projected.x, projected.y);
      if (release > 0) uniforms.covers.resize(width);
      uniforms.pixel.value.set(2 / width, 2 / height);
      uniforms.size.value = size;
      uniforms.count.value = count;
      uniforms.dpr.value = dpr;
      uniforms.night.value = nightAt(frame.progress * 7);
      uniforms.clock.value = time;
      uniforms.opacity.value = q < 2 ? 0.94 * (1 - step(bend.arrival - 0.018, bend.gone, q)) : step(7.11, 7.38, q) - step(7.65, 7.99, q);
      uniforms.release.value = release;
      uniforms.openSky.value = step(7.14, 7.47, q);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
