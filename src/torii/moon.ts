import { Mesh, PlaneGeometry, ShaderMaterial, type Group } from 'three';
import { ease } from './course';
import type { Sculpture } from './types';

// A foil disc on a cut-paper sky. The aura falls away as the pages dry.
export function createMoon(parent: Group): Sculpture {
  const gold = { value: 0 };
  const geometry = new PlaneGeometry(10.45, 10.45);
  const material = new ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { gold },
    vertexShader: /* glsl */ `
      varying vec2 vMoon;
      void main() {
        vMoon = (uv - .5) * 5.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vMoon;
      uniform float gold;
      float fleck(vec2 p) {
        vec3 n = fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        n += dot(n,n.yzx+33.33);
        return fract((n.x+n.y)*n.z);
      }
      void main() {
        float r = length(vMoon);
        float feather = max(.0001, .65 * fwidth(r));
        float path = min(abs(r-1.077), abs(r-1.104));
        float line = 1.-smoothstep(.002-feather,.002+feather,path);
        float fill = 1. - smoothstep(1.-feather,1.+feather,r);
        float glow = (1.-smoothstep(1.,2.42,r)) * exp(-max(r-1., 0.) * 3.6);
        float dust = fleck(floor(vMoon * 328.));
        float leaf = fleck(floor(vMoon*vec2(19.,16.)));
        float v = smoothstep(-.89,.79,vMoon.y-vMoon.x*.36);
        vec3 disc = mix(vec3(1.,.632,.207),vec3(1.,.985,.818),v);
        disc += (dust-.5)*(.052+.048*gold) + (leaf-.5)*(.03+.07*gold);
        float etch = 1.-smoothstep(.021,.08,fwidth(vMoon.y));
        disc *= 1.-(.035+.093*gold)*etch*smoothstep(.88,.98,cos(vMoon.y*183.))*(1.-v);
        vec3 col = mix(vec3(1.,.748,.34),disc,fill);
        float a = max(fill, max((.42-.28*gold)*glow, line*(.4+.6*gold)));
        gl_FragColor = sRGBTransferEOTF(vec4(col,a));
        #include <colorspace_fragment>
      }
    `,
  });
  const moon = new Mesh(geometry, material);
  moon.name = 'Harvest moon';
  moon.position.set(1.4, 4.85, -29.85);
  moon.renderOrder = 2;
  parent.add(moon);
  return {
    update({ progress }) { gold.value = ease(.56, .74, progress); },
    dispose() {
      parent.remove(moon);
      geometry.dispose();
      material.dispose();
    },
  };
}
