import { MeshPhysicalMaterial, MeshStandardMaterial, Vector3 } from 'three';

const surface = /* glsl */ `
  varying vec3 vCut;
  uniform float progress;
  uniform float clock;
  uniform float night;

  // The crack runs out from the keystone and down both uprights.
  float fracture(vec3 p) {
    float edge = 0.46 + 0.052*abs(p.x)/3.95 + 0.072*(1.0-p.y/6.0);
    vec2 cell = p.xy * vec2(4.5,6.2);
    cell.x += 0.56*cell.y;
    float fault = fract(cell.x) + fract(cell.y) > 1.0 ? 1.0 : 0.0;
    return edge + (fault - 0.5) * 0.007 - progress;
  }
`;

const cut = /* glsl */ `
  float distanceToCut = fracture(vCut);
  if (distanceToCut < 0.0) discard;
  outgoingLight += vec3(0.25,0.84,1.0) * (1.0 - smoothstep(0.0,0.014,distanceToCut));
`;

const lens = /* glsl */ `
  // Cylinder, plate or bent lintel. The last two have their own rolled
  // edges, so even a front-on view bends the scene across their width.
  vec3 pos = vCut;
  float arch = 0.51 * pow(abs(pos.x)/3.95, 2.55) * step(1.5, profile.z);
  float level = clamp((pos.y - profile.x - arch)/profile.y, 0.0, 1.0);
  float plane = step(0.5,profile.z);
  float axis = mix(normal.x,level*2.0-1.0,plane);
  float fibre = mix(pos.y, pos.x, plane);
  float stria = sin(7.3*axis + 1.27*sin(fibre*2.8)) + 0.54*sin(15.2*axis - fibre*3.5);
  float grain = sin(53.0*axis + stria*0.68 + sin(fibre*8.1)) * 0.24;
  float flow = sin(pos.y*18.5 + pos.x*5.2 + 1.36*stria + 1.8*clock);
  float edge = abs(axis + 0.018*stria);
  float shoulder = pow(min(edge,1.0), 4.0);
  float fold = sin(2.4*axis) * shoulder;
  vec3 opticalNormal = normal;
  opticalNormal.xy += mix(vec2(0.084*stria,0.075*flow), vec2(0.12*flow,0.61*axis),plane);
  opticalNormal.xy += vec2(grain*0.15, grain*0.24 + fold*0.24);
  opticalNormal = normalize(opticalNormal);

  // Trace red, green and blue through slightly different indices of
  // refraction into Three's live colour buffer behind the glass.
  vec3 towardsEye = normalize(vViewPosition);
  float travel = (1.4 + 1.55*edge + 0.3*stria) * (1.0 + 0.42*plane);
  vec3 through;
  for (int channel = 0; channel < 3; channel++) {
    float index = 1.49 + (float(channel)-1.0)*0.027;
    vec3 refracted = refract(-towardsEye, opticalNormal, 1.0/index);
    vec4 screen = projectionMatrix * vec4(refracted * travel - vViewPosition, 1.0);
    through[channel] = textureLod(transmissionSamplerMap, screen.xy / screen.w * 0.5 + 0.5, 0.52)[channel];
  }

  float fresnel = pow(1.0-clamp(dot(normal,towardsEye),0.0,1.0), 1.4);
  float phase = 13.1*axis + 0.62*stria + 0.3*flow;
  float filigree = smoothstep(0.80,1.0,sin(phase)) * (1.0-smoothstep(1.6,4.1,fwidth(phase)));
  float band = smoothstep(0.23,0.81,edge) * (1.0-smoothstep(0.78,0.97,edge));
  float path = 0.77 + 1.97*band + 0.15*stria + 0.15*flow;
  vec3 absorb = mix(vec3(2.46,0.79,0.69), vec3(3.72,2.58,1.56),smoke);
  vec3 mineral = through * exp(-path*absorb) * (1.0 - 0.62*smoke);
  vec3 cold = vec3(0.28,0.94,1.0);
  vec3 caustic = cold * (filigree * (0.06+0.47*band) + 0.32*shoulder*shoulder);
  totalDiffuse = mineral * (1.0-0.83*fresnel)
    + caustic*(1.0-0.72*smoke) * (1.0+night)
    + vec3(0.003,0.075,0.107) * (0.11+0.89*night)*(1.0-0.78*smoke);
  totalSpecular *= (1.25+1.6*night)*(1.0-0.36*smoke);
  material.transmissionAlpha = 1.0;
`;

export function makeOptics() {
  const uniforms = { clock: { value: 0 }, progress: { value: 0 }, night: { value: 0 } };
  function cast(y: number, height: number, shape: number, smoked = false) {
    const material = new MeshPhysicalMaterial({
      transmission: 1, roughness: .078, ior: 1.49, specularIntensity: 1,
    });
    material.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, uniforms, {
        profile: { value: new Vector3(y, height, shape) },
        smoke: { value: +smoked },
      });
      shader.vertexShader = 'varying vec3 vCut;\n' + shader.vertexShader
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n vCut = position;');
      shader.fragmentShader = surface + 'uniform vec3 profile; uniform float smoke;\n' + shader.fragmentShader
        .replace('#include <transmission_fragment>', lens)
        .replace('#include <opaque_fragment>', cut + '\n#include <opaque_fragment>');
    };
    return material;
  }
  const gold = new MeshStandardMaterial({
    color: '#f3be7b', metalness: .86, roughness: .175, emissive: '#663818',
  });
  gold.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = 'varying vec3 vCut;\n' + shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n vCut = position;');
    shader.fragmentShader = surface + shader.fragmentShader
      .replace('#include <opaque_fragment>', cut + '\n#include <opaque_fragment>');
  };

  return { cast, gold, uniforms };
}
