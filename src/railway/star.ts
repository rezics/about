import { Mesh, PlaneGeometry, ShaderMaterial, Vector2, type Vector3 } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { nightAt } from './layout';

// One light follows the projected rail and then the pen. A small screen-aligned
// quad lets the diffraction rays extend beyond the GPU's point-size limit.
export function createStar() {
  const uniforms = {
    center: { value: new Vector2() },
    radius: { value: new Vector2() },
    night: { value: 0 },
    clock: { value: 0 },
    strength: { value: 1 },
  };
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader: /* glsl */ `
      uniform vec2 center, radius;
      varying vec2 spot;
      void main(){
        spot = position.xy;
        gl_Position = vec4(center + spot * radius, 0., 1.);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float night, clock, strength;
      varying vec2 spot;
      void main(){
        float radius = length(spot);
        float r = radius * (1. + .042*sin(3.16*clock) + .024*sin(1.27*clock));
        float edge = 1. - smoothstep(.62, .98, radius);
        vec2 d = abs(spot);
        vec2 minor = abs(vec2(d.x-d.y,d.x+d.y))*.7071;
        float beam = exp(-201.*d.x - 5.3*d.y) + exp(-270.*d.y - 3.5*d.x);
        beam += .43*exp(-231.*minor.x - 10.2*r);
        float sun = 1.-smoothstep(.033,.057,r);
        float flash = .53 * exp(-161.*r*r) + .27 * exp(-38.*r*r);
        float bloom = exp(-6.4*r);
        float sparks = beam * (.9 + .10*sin(clock*2.42));
        vec3 gold = mix(vec3(.982,.42,.064),vec3(1.,.68,.21),night);
        vec3 inner = mix(vec3(1.,.89,.47),vec3(1.,.99,.85),night);
        vec3 c = mix(mix(vec3(.92,.18,.035),vec3(.98,.37,.045),night), gold, smoothstep(.0,.61,flash+bloom));
        c = mix(c,inner,clamp(.4*flash+sparks+.8*sun,0.,1.));
        c = mix(c,vec3(1.,.999,.951),sun);
        float alpha = sun + flash + .53*bloom + sparks;
        gl_FragColor = vec4(c, min(1.,alpha)*strength*edge);
      }
    `,
  });
  const root = new Mesh(new PlaneGeometry(2, 2), material);
  root.frustumCulled = false;
  root.renderOrder = 100;
  return {
    root,
    update(frame: Frame, projected: Vector3) {
      const { width, height, time } = frame;
      const t = frame.progress * 7;
      const draw = step(0, 1.8, t) - step(2.19, 2.86, t);
      const small = step(2.39, 2.96, t);
      const unit = Math.max(0.67, Math.min(1.7, Math.pow(Math.min(width * 1.36, height) / 850, 0.64)));
      const radius = unit * (91 + 41 * draw - 37 * small);
      uniforms.center.value.set(projected.x, projected.y);
      uniforms.radius.value.set((2 * radius) / width, (2 * radius) / height);
      uniforms.night.value = nightAt(t);
      uniforms.clock.value = time;
      uniforms.strength.value = 1 - step(6.4, 6.65, t);
      root.visible = t < 6.65;
    },
    dispose() {
      root.geometry.dispose();
      material.dispose();
    },
  };
}
