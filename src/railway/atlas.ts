import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  Mesh,
  PlaneGeometry,
  Points,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
} from 'three';
import { portrait, step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { seedRandom } from './ink';
import { bend } from './layout';
import { centre, tall, wide } from './route';

// A tilted star wheel. The luminous arms turn at different depths around
// the fixed brass scale that carries the five reading destinations.
function* sample(compact: boolean) {
  const random = seedRandom(3467);
  const normal = () => random() + random() + random() - 1.5;
  const count = compact ? 43_000 : 107_000;
  const pos = new Float32Array(count * 3);
  const grain = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    if (i % 1024 === 0) yield;
    const u = random();
    const band = i % 13;
    const tight = band < 2;
    const near = i % 2;
    const angle = (near ? 0.76 : 3.84) + (u - 0.5) * 4.3;
    // A narrow edge melts into a wider cloud. Vary the width along
    // each filament so that the two banks disappear at different longitudes.
    const filigree = random() ** 4;
    const swell = 0.54 + 0.46 * Math.sin(angle * 4.1 + band);
    const arm = 0.89 + 0.74 * u + band * 0.009 + 0.051 * Math.sin(4 * angle + 0.37 * band);
    const spread = (0.039 + 0.071 * swell + 0.615 * filigree) * normal();
    const radius = tight ? 1.015 + normal() * (0.019 + 0.14 * filigree) : arm + spread;
    const heat = random();
    const p = i * 3;
    pos[p] = angle;
    pos[p + 1] = radius;
    pos[p + 2] = normal() * (tight ? 0.005 : 0.045 + 0.13 * filigree);
    const j = i * 4;
    grain[j] = random();
    grain[j + 1] = heat;
    grain[j + 2] = Math.sin(Math.PI * u) ** 1.61 * (tight ? 0.5 : 0.28 + 0.72 * swell);
    grain[j + 3] = tight ? 1 : 0;
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(pos, 3));
  geo.setAttribute('grain', new BufferAttribute(grain, 4));
  return geo;
}

const common = /* glsl */ `
  uniform vec4 axes;
  uniform vec3 screenPx;
  uniform vec2 origin;
  uniform float time, opacity, unfold, turn, density;
  mat2 chart() {
    return mat2(axes.xy,axes.zw);
  }
`;

const engraving = /* glsl */ `
  ${common}
  float pen(float distance, float width) {
    return 1.-smoothstep(0.,width,abs(distance));
  }
  float division(float turns,float count,float width) {
    float tick=turns*count;
    return pen(fract(tick+.5)-.5,max(.00002,fwidth(tick)*width));
  }
  void main() {
    vec2 screen=gl_FragCoord.xy/(screenPx.xy*screenPx.z);
    vec2 p=vec2(screen.x,1.-screen.y)-origin;
    vec2 dial=inverse(chart())*p;
    float r=length(dial);
    float a=atan(dial.y,dial.x);
    float v=a/6.2831853;
    float dx=max(.00001,fwidth(r));
    float sweep=.5+.5*cos(a*2.-.18);
    float edge=.49+.51*sweep;
    float gleam=pow(.5+.5*sin(a*4.-time*.26),6.);
    float rule=pen(r-1.,dx*1.08)+.41*pen(r-.987,dx);
    float ticks=division(v,360.,.83)*pen(r-.966,.006);
    ticks+=division(v,72.,1.)*pen(r-.96,.016);
    ticks+=division(v,12.,1.08)*pen(r-.943,.041);
    float rim=pen(r-1.207,dx)+.58*pen(r-1.222,dx);
    vec3 c=vec3(.98,.76,.48)*(rule*(.42+.32*gleam)+ticks*.4)*edge;
    c+=vec3(.278,.502,.806)*rim*edge*.37;
    // Fine, broken lines of celestial latitude move past the field stop.
    float field=length(dial+vec2(.17,-.29)*sin(a-.45));
    float stellar=division(field,4.,.85)+.39*division(field,16.,.85);
    float limit=smoothstep(.73,1.4,r)*(1.-smoothstep(1.61,2.35,r));
    c+=vec3(.108,.28,.49)*limit*stellar*.25;
    float amber=.5+.5*sin(a*3.+1.4);
    vec3 palette=mix(vec3(.071,.223,.55),vec3(.54,.255,.153),amber*.69);
    float y=r-1.21;
    c+=palette*(.13*exp(-12.*y*y)+.043*exp(-1.5*y*y))*sweep;
    c+=vec3(.035,.13,.29)*exp(-32.*(r-1.)*(r-1.))*.3;
    gl_FragColor=vec4(c,opacity*unfold);
  }
`;
const points = /* glsl */ `
  ${common}
  attribute vec4 grain;
  varying vec4 tint;
  varying float spark;
  void main() {
    float seed=grain.x;
    float fi=grain.y;
    float rare=pow(fi,15.);
    float fine=grain.w;
    float angle=position.x;
    float arrive=(1.-unfold);
    float dist=position.y;
    float z=position.z;
    float flutter=sin(.31*time+seed*78.+3.*angle);
    float spin=mix(.014,.028,seed)*time;
    angle+=.031*flutter*abs(z)+.083*sin(spin+dist*.75);
    angle+=arrive*(.44+.76*seed)+turn*(.47+.41*dist);
    dist+=.004*flutter+z*sin(4.19*angle+time*.22)*.53;
    dist*=1.+arrive*(-.9+.68*seed)+turn*1.51*z;
    vec2 plane=vec2(cos(angle),sin(angle))*dist;
    vec2 p=origin+chart()*plane;
    p.y+=z*.45;
    p+=z*.018*vec2(cos(seed+time*.25),sin(seed*33.+time*.31));
    gl_Position=vec4((p-.5)*vec2(2.,-2.),0.,1.);
    float light=.37+.64*seed;
    float twinkle=.84+.16*flutter;
    float warmth=smoothstep(.39,.98,.55+.43*cos(2.6*angle-2.1)+z+.34*(seed-.5));
    vec3 ice=mix(vec3(.073,.354,.92),vec3(.85,.91,1.),fi);
    vec3 brass=mix(vec3(.97,.399,.103),vec3(1.,.941,.764),fi);
    vec3 color=mix(ice,brass,mix(warmth,.92,fine));
    spark=step(.9982,fi);
    float size=(.92+1.08*fi+.79*rare+spark*(10.+21.*seed))*clamp(screenPx.y/960.,.76,1.6);
    gl_PointSize=max(1.,size*screenPx.z);
    float intensity=grain.z*light*twinkle*(.37+.88*rare)*density;
    tint=vec4(color,opacity*intensity*smoothstep(.69,.88,dist));
  }
`;
const shine = /* glsl */ `
  varying vec4 tint;
  varying float spark;
  void main(){
    vec2 d=abs(gl_PointCoord-.5)*2.;
    float r=dot(d,d);
    float a=1.-smoothstep(.035,1.,r);
    if(spark>.5) a=exp(-47.*min(d.x,d.y))*max(0.,1.-r)+exp(-61.*r)+.074*exp(-6.*r);
    gl_FragColor=vec4(tint.rgb,tint.a*a);
  }
`;

export function* createAtlas(compact: boolean) {
  const root = new Group();
  const uniforms = {
    axes: { value: new Vector4() },
    screenPx: { value: new Vector3() },
    origin: { value: new Vector2() },
    time: { value: 0 },
    opacity: { value: 0 },
    unfold: { value: 0 },
    turn: { value: 0 },
    density: { value: 0 },
  };
  const shared = { depthWrite: false, depthTest: false, transparent: true, blending: AdditiveBlending, uniforms };
  const plate = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      ...shared,
      vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: engraving,
    }),
  );
  const sparks = new Points(
    yield* sample(compact),
    new ShaderMaterial({ ...shared, vertexShader: points, fragmentShader: shine }),
  );
  sparks.frustumCulled = plate.frustumCulled = false;
  root.add(plate, sparks);
  return {
    root,
    update({ width, height, dpr, time }: Frame, q: number) {
      const phone = portrait(width / height);
      const [a, b, c, d] = phone ? tall : wide;
      const unfold = step(bend.release, 1.905, q);
      const turn = step(2.33, 3.11, q);
      const zoom = step(3.08, 3.55, q);
      const spread = (0.64 + 0.36 * unfold) * (1 - 0.36 * turn + 1.42 * zoom);
      const flatten = 0.17 + 0.83 * unfold;
      uniforms.axes.value.set(a, b - 0.091 * turn, c + 0.087 * turn, d * flatten).multiplyScalar(spread);
      uniforms.origin.value.set(
        0.5 + (phone ? 0 : 0.192 * turn),
        centre + (phone ? 0.17 * turn : 0) + (1 - unfold) * 0.09,
      );
      uniforms.screenPx.value.set(width, height, dpr);
      uniforms.unfold.value = unfold;
      uniforms.density.value = (compact ? 1.41 : 1) * (0.39 + 0.84 * step(245_000, 1_450_000, width * height));
      uniforms.turn.value = turn;
      uniforms.opacity.value = step(1.63, 1.91, q) * (1 - 0.71 * turn - 0.29 * zoom);
      uniforms.time.value = time;
    },
    dispose() {
      for (const item of [plate, sparks]) {
        item.geometry.dispose();
        item.material.dispose();
      }
    },
  };
}
