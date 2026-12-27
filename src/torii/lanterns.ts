import {
  AdditiveBlending, BoxGeometry, DoubleSide, InstancedMesh, Object3D, PlaneGeometry,
  ShaderMaterial, type Group,
} from 'three';
import { pageHeight } from './book';
import { ease } from './course';
import type { Sculpture } from './types';

const lanternVertex = /* glsl */ `
  varying vec3 vLocal;
  varying vec2 vCorner;
  varying vec3 vNormal;
  varying float vSeed;
  void main() {
    vLocal = position;
    vSeed = float(gl_InstanceID) * 5.2;
    vNormal = mat3(modelViewMatrix) * mat3(instanceMatrix) * normal;
    vCorner = uv;
    vec3 p = position;
    p.xz *= 1. + position.y*.105;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p,1.);
  }
`;
const lanternFragment = /* glsl */ `
  varying vec3 vLocal;
  varying vec2 vCorner;
  varying vec3 vNormal;
  varying float vSeed;
  uniform float clock;
  void main() {
    vec2 p = vCorner - .5;
    float post = min(.5 - abs(p.x), .5 - abs(p.y));
    float aa = min(.064,fwidth(post)*.39);
    float panel = smoothstep(.022-aa, .04+aa, post);
    float flicker = sin(clock*2.86+vSeed) * sin(clock*1.83+vSeed*1.11);
    vec2 wick = p - vec2(.021*flicker,-.067-.024*flicker);
    float light = .94 - 1.61*dot(wick,wick) + flicker*.052;
    float lint = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
    float distanceToLath = abs(abs(p.y)-.323);
    float rib = 1.-smoothstep(.006-aa*.4,.009+aa*.4,distanceToLath);
    float roundel = abs(length(p-vec2(0.,.03))-.142);
    float border = 1.-smoothstep(.006-aa*.4,.016+aa*.4,roundel);
    vec3 shade = mix(vec3(.995,.285,.023),vec3(1.,1.,.74),clamp(light*1.06+lint*.066,0.,1.));
    shade *= .62+.38*abs(normalize(vNormal).z);
    shade *= 1.-(.31*rib+.18*border)*(1.-smoothstep(.017,.048,aa));
    vec3 rim = vec3(.45,.083,.03) + .13*light;
    if (vLocal.y < -.378) {
      panel = 0.;
      rim = mix(vec3(.08,.05,.07),vec3(.98,.58,.15),smoothstep(-.44,-.38,vLocal.y));
    }
    vec3 colour = mix(rim, shade, panel);
    gl_FragColor = sRGBTransferEOTF(vec4(colour,1.));
    #include <colorspace_fragment>
  }
`;

const lightVertex = /* glsl */ `
  varying vec2 halo;
  void main() {
    halo = uv * 2. - 1.;
    vec4 p = modelViewMatrix * instanceMatrix[3];
    float size = length((modelViewMatrix * instanceMatrix)[0].xyz);
    p.xy += position.xy*size*5.8;
    gl_Position = projectionMatrix * p;
  }
`;
const lightFragment = /* glsl */ `
  varying vec2 halo;
  void main() {
    float r = length(halo);
    float glow = .37 * exp(-r*4.) * (1.-smoothstep(.58,1.,r));
    gl_FragColor = vec4(1.,.283,.029,glow);
    #include <colorspace_fragment>
  }
`;

/** Lit paper on the sea marks a winding approach. Beyond the front edge
 * of the book the remaining lights stand on the paper as it bends. */
export function createLanterns(parent: Group): Sculpture {
  const along = [
    // depth, channel centre, distance from centre, height
    [3.6, -.11, 2.2, .34], [6.19, -.51, 2.06, .413], [8.21, -.67, 1.85, .28],
    [10.84, -.65, 2.45, .364], [12.97, -.27, 2.14, .29],
    [15.71, .04, 2.61, .345], [18.91, .33, 1.99, .34], [21.6, .27, 1.64, .36],
    [23.85, .12, 1.37, .31], [25.32, .06, .97, .23], [27.4, .14, .92, .175],
  ] as const;
  const count = along.length * 2;
  const clock = { value: 0 };
  const lamps = new InstancedMesh(new BoxGeometry(), new ShaderMaterial({
    uniforms: { clock }, vertexShader: lanternVertex, fragmentShader: lanternFragment,
  }), count);
  const light = new InstancedMesh(new PlaneGeometry(), new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, forceSinglePass: true,
    vertexShader: lightVertex, fragmentShader: lightFragment,
  }), count);
  lamps.name = 'Paper lanterns';
  light.name = 'Candlelight';
  light.renderOrder = 3;
  lamps.frustumCulled = light.frustumCulled = false;
  parent.add(lamps, light);
  const transform = new Object3D();

  return {
    update({ progress: p, time, reduced }) {
      const t = reduced ? 0 : time;
      clock.value = t;
      const wind = 1.-ease(.54,.63,p);
      let i = 0;
      for (const [depth, centre, breadth, h] of along) {
        for (const sign of [-1,1]) {
          const seed = i * 7.37;
          const onPage = depth > 14;
          const scale = onPage ? 1 + .23*ease(.55,.72,p) : 1 - ease(.535,.59,p);
          const x = centre + sign*(breadth + .19 * Math.sin(seed)) + .04*wind*Math.sin(t*.8 + seed);
          const z = -depth + .32*Math.sin(seed*1.7) + .04*wind*Math.cos(t*.43+seed);
          const size = h * scale;
          transform.position.set(x, size * .48 + Math.cos(t*1.54+seed)*wind*.017 + (onPage ? pageHeight(x,p) : 0), z);
          transform.scale.set(size*.726, size, size*.726);
          transform.rotation.set(.047*Math.sin(seed+t)*wind, seed + .084*Math.cos(seed+.55*t)*wind, .07*wind*Math.cos(seed+t*.81));
          transform.updateMatrix();
          lamps.setMatrixAt(i,transform.matrix);
          light.setMatrixAt(i,transform.matrix);
          i++;
        }
      }
      lamps.instanceMatrix.needsUpdate = light.instanceMatrix.needsUpdate = true;
    },
    dispose() {
      parent.remove(lamps, light);
      for (const mesh of [lamps,light]) {
        mesh.dispose();
        mesh.material.dispose();
        mesh.geometry.dispose();
      }
    },
  };
}
