import { BufferAttribute, BufferGeometry, Points, ShaderMaterial, Vector2, type Vector3, Vector4 } from 'three';
import { coverOrigin, step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom } from './ink';
import { nightAt } from './layout';

// Breath has its own clock. Only distance along the line changes the framing.
const vertexShader = /* glsl */ `
  attribute vec4 grain;
  attribute vec4 route;
  uniform vec4 covers;
  uniform vec2 center, pixel;
  uniform float size, dpr, clock, night, count, opacity, release, openSky;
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
    float depth=1./(1.-p.z*.24);
    float start=.14*grain.w+.14*(1.-min(1.,radius));
    float spread=smoothstep(start,start+.7,release);
    vec2 projected=center+p.xy*depth*size*pixel;
    vec2 anchor=route.z<0.?covers.xy:covers.zw;
    vec2 path=mix(vec2(0.,-.107),anchor,abs(route.z));
    vec2 strand=route.xy;
    if(route.w<0.) {
      strand*=pixel/max(pixel.x,pixel.y);
    } else {
      strand.y+=.037*sin(strand.x*4.+.39*clock)*length(strand);
    }
    path+=strand;
    vec2 screen=mix(projected,path,spread);
    gl_Position=vec4(screen,0.,1.);

    float shimmer=.65+.32*pulse+.16*sin(5.*phase+clock*3.4);
    float fire=smoothstep(.926,1.,weight);
    float mass=weight*weight;
    float gain=clamp(pow(size/35.,.23),.58,1.4);
    float diameter=(1.14+1.31*mass+fire*1.75)*gain*depth*(.74+.36*pulse);
    spark=fire*(.53+.47*pulse);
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

// At the end the words in the open volume drift towards the two covers.
function branch(random: () => number) {
  const side = random() < 0.5 ? -1 : 1;
  if (random() < 0.15) {
    const radius = 0.206 * random() ** 1.49;
    const theta = 2 * Math.PI * random();
    return [radius * Math.cos(theta), radius * Math.sin(theta), side, -1.32];
  }
  const stream = Math.floor(random() * 17);
  const bend = (stream / 16) * 2 - 1;
  const t = random();
  const angle = Math.PI * t;
  const drift = random() ** 5;
  const width = 0.003 + 0.063 * drift;
  const dx = width * (random() - 0.5);
  const dy = width * (random() - 0.5);
  // The first arcs meet at the covers. A second family continues beyond
  // the edge of the page so there is no visible cut across the sky.
  if (random() < 0.44) {
    const lift = (0.225 + 0.49 * bend * bend) * bend * Math.sin(angle);
    const tilt = 0.092 * Math.sin(angle * 2) * Math.sin(stream * 1.21 + side);
    return [dx + 0.041 * bend * Math.sin(2 * angle), dy + lift + tilt, side * t, 1.12 - 0.61 * drift];
  }
  const x = 0.79 * t * (1 - 0.63 * bend * bend) + 0.07 * Math.sin(angle) * Math.sin(2.5 * stream);
  const y = t * bend * (0.79 + 0.66 * Math.abs(bend)) + t * 0.3 * Math.sin(4 * t + stream * 2.19);
  return [dx + side * x, dy + y, side, 0.98 - 0.44 * drift];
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
    const r = 0.89 * random() ** 0.78 + 0.32 * random() ** 7;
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
    covers: { value: new Vector4() },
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
      const release = step(9.09, 9.68, q);
      const distance = step(0.93, 1.31, q);
      const size = unit * (q < 2 ? 21 + 7 * step(0.31, 0.95, q) - 23 * distance : 4 + 120 * release);
      const count = Math.min(capacity, 27 + 0.43 * size ** 2 + release * 6200);
      geometry.setDrawRange(0, Math.ceil(count));
      uniforms.center.value.set(projected.x, projected.y);
      if (release > 0) {
        const a = coverOrigin(width / height, true, -1);
        const b = coverOrigin(width / height, true, 1);
        uniforms.covers.value.set(2 * a.x - 1, 1 - 2 * a.y, 2 * b.x - 1, 1 - 2 * b.y);
      }
      uniforms.pixel.value.set(2 / width, 2 / height);
      uniforms.size.value = size;
      uniforms.count.value = count;
      uniforms.dpr.value = dpr;
      uniforms.night.value = nightAt(frame.progress * 7);
      uniforms.clock.value = time;
      uniforms.opacity.value = q < 2 ? 0.94 * (1 - step(1.13, 1.37, q)) : step(9.11, 9.38, q) - step(9.65, 9.99, q);
      uniforms.release.value = release;
      uniforms.openSky.value = step(9.14, 9.47, q);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
