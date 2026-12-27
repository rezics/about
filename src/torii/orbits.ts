import { AdditiveBlending, BufferAttribute, BufferGeometry, Points, ShaderMaterial, Vector3, type Scene } from 'three';
import { composition } from './framing';
import { shared, type TypeUniforms } from './characters';
import type { Sculpture } from './types';

// The two moving lights pull fine strands of type out of the chart.
// Each strand starts at the full-size lens and leaves with a different depth.
const vertexShader = /* glsl */ `
  ${shared}
  uniform vec3 chart;
  varying vec4 glow;
  varying float shape;
  void main() {
    float aspect = windowSize.x/windowSize.y;
    float run = position.x;
    float side = position.y;
    float index = position.z;
    vec2 random = vec2(hash21(position.xz), hash21(position.zy*33.+run));
    float seed = hash21(random);
    float spread = smoothstep(.784,.95,progress);
    float gap = .092*spread;
    float release = smoothstep(.747,.875,progress);
    float trail = smoothstep(.775,.854,progress -.049*run + .014*(seed-.5));
    float pull = run*trail;
    float dust = pow(seed,3.);
    float angle = 6.283*(index*.33 + pull*.77 + release*.38 + .013*clock);
    float size = chart.z*(.16+.095*index)*(1.2-.34*release);
    float disperse = (.12 + .54*spread)*dust;
    vec2 drift = (random-.5)*disperse;
    float beta = side*.5+.5;
    float reach = mix(chart.x,1.-chart.x,beta);
    vec2 star = vec2(side*(.14 + .085*release),-side*(.046+.044*release))*chart.z;
    vec2 halo = vec2(cos(angle), sin(angle))*size*side;
    vec2 delta = vec2(
      (aspect*reach+chart.z*.24)*pull*side,
      chart.z*(.64*sin(pull*5.21+index*.42+spread*3.6)-.095)*pull*side
    );
    vec2 path = star + halo*(1.-sqrt(pull)) + drift*chart.z + delta;
    float dep = 1. - spread*(.36*random.x+gap+.27*pull);
    vec2 point = chart.xy + (path/dep)/vec2(aspect,1.);
    gl_Position = vec4(point*2.-1.,0.,1.);
    float focus = pow(random.y,6.);
    float glyph = step(.953,random.x);
    gl_PointSize = windowSize.z*(mix(.84+1.67*focus,5.+6.*focus,glyph)/dep);
    shape = glyph>0. ? floor(128.*seed) : -1.;
    float light = smoothstep(.776,.839,progress-.026*run+.01*seed)*(1.-smoothstep(.871,.953,progress-.03*run+.02*seed));
    vec3 hue = mix(vec3(.33,.63,1.),vec3(.99,.58,.17),beta);
    glow = vec4(hue+focus*.48,light*(.17+.33*random.x+.28*focus)*(.52+.48*trail));
  }
`;
const fragmentShader = /* glsl */ `
  ${shared}
  varying vec4 glow;
  varying float shape;
  void main() {
    vec2 v = gl_PointCoord-.5;
    float a = shape < 0. ? 1.-smoothstep(.012,.25,dot(v,v)) : letter(gl_PointCoord,shape);
    gl_FragColor = sRGBTransferEOTF(vec4(glow.rgb,glow.a*a));
    #include <colorspace_fragment>
  }
`;

export function createOrbits(scene: Scene, script: TypeUniforms, compact: boolean): Sculpture {
  const count = compact ? 8600 : 21000;
  const strands = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    strands[i * 3] = i / count;
    strands[i * 3 + 1] = i % 2 ? 1 : -1;
    strands[i * 3 + 2] = (Math.floor(i / 2) % 13) / 13;
  }
  const geometry = new BufferGeometry().setAttribute('position', new BufferAttribute(strands, 3));
  const chart = new Vector3();
  const material = new ShaderMaterial({
    uniforms: { ...script, chart: { value: chart } },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);
  return {
    update({ width, height, progress }) {
      points.visible = progress > 0.765 && progress < 0.98;
      const { x, y, span } = composition(width / height);
      chart.set(x, 1 - y, span);
    },
    dispose() {
      points.removeFromParent();
      geometry.dispose();
      material.dispose();
    },
  };
}
