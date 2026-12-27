import { Group, Vector4 } from 'three';
import { halfGauge, trackX, trackHeight, type createFlight } from './flight';
import { seedRandom, type Ink } from './ink';
import { distanceFade, engrave } from './silver';

const route = /* glsl */ `
  attribute vec4 rail;
  attribute vec4 detail;
  uniform vec4 progress;
  ${distanceFade}
  void main(){
    float kind = detail.x;
    float rnd = detail.y;
    float width = detail.z;
    float s = -position.z;
    float light = progress.x;
    float overhead = progress.y;
    float d = light-s;
    float nearLamp = exp(-.45*abs(d));
    float stamped = smoothstep(2.48,2.85,page);
    float ties = step(.5,kind)*(1.-step(1.5,kind));
    float sparks = step(1.5,kind)*(1.-step(2.5,kind));
    float path = step(2.5,kind);
    float scale = 1.-.982*stamped;
    vec3 offset = vec3(rail.x,0.,rail.y)*rail.z*scale;
    offset.y = rail.w;
    vec3 p = position + offset;
    float glimmer = .5+.5*sin(clock*2.9+detail.y*32.+s*5.);
    if (sparks>.5) {
      p.y += .146*sin(clock*.87+rnd*6.28+s);
      p.x += .055*sin(clock+rnd*6.3);
    }
    if (path>.5) p.y += progress.w*exp(-d*d*.13);
    p.y *= 1.-overhead;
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
    if(ties>.5) {
      w *= .92;
      alpha *= (.52+sky*.26)*(1.-stamped);
      color *= mix(.97,.85,sky);
      if(detail.w>.5) {
        id=detail.w-1.;
        w = clamp(unit*.122,1.5,36.);
        alpha *= smoothstep(11.,43.,unit);
        angle = rail.z*.03;
      }
    } else if(sparks>.5) {
      color = mix(color,mix(red,gold,sky),step(.67,rnd));
      float spark = step(.944,rnd)*sky;
      alpha *= (.31+.45*glimmer+.36*nearLamp)*(1.-stamped);
      w *= mix(.96,4.+4.*glimmer,spark);
      if (spark>.5) id=-2.;
      else if (detail.w>.5) {
        w = clamp(unit*.164,1.,33.);
        id = detail.w-1.;
        angle = 2.4*rnd-.6+.44*sin(clock*.25+width);
      }
    } else if (path>.5) {
      alpha = smoothstep(0.,.56,d)*(1.-smoothstep(1.,8.+24.*overhead,d));
      alpha *= .76+.38*glimmer;
      w*=1.08;
      color = mix(vec3(.974,.346,.095),vec3(1.,.727,.274),sky);
    } else {
      color=mix(color,gold,stamped);
      alpha *= .99;
      w*=1.+.13*nearLamp;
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
  let rest = 0;
  const spacing = compact ? 0.049 : 0.031;
  for (let s = -4; s < 399;) {
    const dx = (trackX(s + 0.01) - trackX(s - 0.01)) / 0.02;
    const dz = 1 / Math.hypot(1, dx);
    const x = trackX(s),
      y = trackHeight(s);
    const put = (kind: number, side: number, high: number, glyph = false, jitter = 0) => {
      pos.push(x, y, -s + jitter);
      rail.push(dz, dx * dz, side, high);
      detail.push(kind, random(), random(), glyph ? chars[Math.floor(random() * chars.length)]!.id + 1 : 0);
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
    put(3, (random() - 0.5) * 0.177, (random() - 0.5) * 0.13);
    if (rest <= 0) {
      const n = s > 201 ? 0 : compact ? 45 : 86;
      for (let j = 0; j < n; j++) {
        put(1, 2.5 * (random() - 0.5), -0.073 - random() * 0.055, j % 4 === 0, (random() - 0.5) * 0.173);
      }
      rest += 0.689;
    }
    rest -= spacing;
    s += spacing * dz;
  }
  const dust = ink.points(pos, { rail: [4, rail], detail: [4, detail] }, route, 3);
  const progress = { value: new Vector4() };
  dust.material.uniforms = { ...dust.material.uniforms, progress };
  const steel = engrave(ink, progress);
  root.add(steel.line, dust);
  return {
    root,
    dispose: steel.dispose,
    update(field: ReturnType<typeof createFlight>['field']) {
      progress.value.set(field.s, field.flatten, field.horizon, field.focus);
    },
  };
}
