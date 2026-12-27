import { MeshPhysicalMaterial } from 'three';
import { porcelain } from './porcelain';
import type { GatePart, PaintedFinish } from './types';

const grain = /* glsl */ `
  varying vec3 vTimber;
  varying vec3 vSurface;
  uniform float uRelease;
  uniform float uEvening;

  float fibre(vec2 p) {
    vec3 p3 = fract(p.xyx * .1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // Three concentric incisions in each scallop. Let them disappear below
  // pixel resolution rather than producing moiré at a distance.
  float scallop(vec2 p) {
    p *= vec2(3.75, 3.75);
    float aa = min(.22, length(fwidth(p)) * .54);
    float row = floor(p.y * 2.);
    vec2 q = vec2(fract(p.x + .5 * row) - .5, fract(p.y * 2.) * .5);
    if (dot(q,q) > .25) q = vec2(.5 - abs(q.x), q.y - .5);
    float arc = min(abs(length(q) - .49), min(abs(length(q) - .418), abs(length(q) - .345)));
    return (1. - smoothstep(.005, .009 + aa, arc)) * (1. - smoothstep(.036, .133, aa));
  }
`;

const pigment = /* glsl */ `
  vec3 q = vTimber;
  float y = q.y;
  float distanceToPost = abs(q.x) - (2.30 - .045 * y);
  float radial = length(vec2(distanceToPost, q.z));
  float onPost = (1. - smoothstep(.012,.025,abs(radial - (.285-.011*y)))) * (1.-smoothstep(4.62,4.73,y));
  float incline = .51 * pow(abs(q.x) / 3.95, 2.55);
  float axial = atan(distanceToPost, q.z + .000001) * .25465;
  vec2 uvGrain = mix(vec2(q.x, y - incline), vec2(axial, y), onPost);
  float contour = clamp(max(onPost, abs(vSurface.z)), .0, 1.);
  float tooth = fibre(floor(uvGrain * 178.0));
  float timber = sin(171. * y + 2.8 * sin(q.x * 2.6) + sin(q.x * 7. + 19. * y));
  float uneven = sin(q.x * 7. + y * 2.) * .014 + .009 * timber;
  float lintelHeight = y - incline;
  float underEaves = smoothstep(4.33,4.79,lintelHeight) * (1. - smoothstep(4.78,4.81,lintelHeight));
  float underTie = smoothstep(3.27,3.58,y) * (1. - smoothstep(3.58,3.69,y));
  float beam = 1. - smoothstep(.18,.27,abs(q.z));
  float rim = smoothstep(4.93,5.185,lintelHeight) * (1. - smoothstep(5.167,5.20,lintelHeight));
  float contact = 1. - smoothstep(.34,1.01,y);
  float joints = (1. - smoothstep(.218,.47,abs(distanceToPost))) * beam
    * smoothstep(3.47,3.59,y) * (1. - smoothstep(3.96,4.07,y));
  float occlusion = max(max(underEaves*.61, underTie*.27*beam), max(max(contact*.51,joints*.51),rim*.49));
  float edge = 1. - pow(abs(dot(normalize(vViewPosition),normal)), 1.4);
  vec3 glint = max(vec3(0.), outgoingLight - totalDiffuse);
  float shadow = 1. - occlusion * (1. - uRelease);
`;

const urushi = /* glsl */ `
  vec3 vermilion = totalDiffuse * vec3(1.0, .61, .48);
  float depth = .53 + .22 * smoothstep(.0, 4.7, y) + .08 * sin(y*2.+.15*q.x) + .08 * vSurface.y;
  vermilion *= depth + uneven + .057 * (tooth - .5);
  float pulse = smoothstep(.02, .72, y) * (1.-smoothstep(.72, 1.9, y));
  float highlight = pow(max(0.,.5 + .5*sin(46.*y + 7.7*q.x + 4.8*sin(12.*q.z + y*9.))), 8.);
  vermilion += vec3(.105,.019,.006) * pulse * highlight * (1.-uRelease);
  float lower = smoothstep(.36,.4,y) * (1.-smoothstep(.55,1.52,y));
  float ends = smoothstep(2.25,3.35,abs(q.x)) * smoothstep(4.57,4.74,y);
  float dust = fibre(floor(uvGrain * 91.));
  float sunward = .36 + .47 * abs(dot(normalize(vViewPosition), normal));
  float etch = scallop(uvGrain) * (lower + ends * .68) * contour;
  float flake = pow(dust, 26.) * (.02 + .56 * lower + .39 * ends) * contour;
  vec3 gold = vec3(1.0,.53,.09) * (etch * .52 + flake * .57) * sunward;
  float lacquer = .23 + pow(edge, 2.) * .59;
  outgoingLight = vermilion + glint * vec3(.85,.55,.49) * lacquer + gold;
  outgoingLight *= shadow;
  outgoingLight += (uEvening * .04 + .005) * vec3(1.,.035,.012);
`;

// Small facets change hue with the angle of view. The pitch of the comb
// follows the posts or the upsweep of the roof, even around its tips.
const raden = /* glsl */ `
  float radius = length(vec2(q.x, (y-3.)*.25));
  float traces = mix(uvGrain.y + .09 * sin(q.x * 2.1 + y),
    y - .31*sin(axial*3.927+2.*y) + .055 * sin(axial*7.854-3.*y), onPost);
  float wave = traces * 7.1;
  float path = abs(fract(wave) - .5);
  float aa = min(.21, fwidth(wave)*.53);
  float shell = 1. - smoothstep(.034, .101 + aa, path);
  float vein = 1. - smoothstep(.012, .027 + aa, abs(path-.265));
  float strip = smoothstep(1.38,3.3,abs(q.x)) * smoothstep(4.63,4.78,y);
  float cuff = 1. - smoothstep(.84,2.49,y);
  float tie = smoothstep(2.4,2.91,abs(q.x)) * (1. - smoothstep(3.88,4.1,y));
  float mask = max(max(cuff,strip),tie) * (.3+.7*contour);
  float tile = fibre(floor(vec2(uvGrain.x*24. - wave*.43, wave)));
  float sparkle = fibre(floor(uvGrain*74.));
  float opal = sin((.5 + .5 * dot(normalize(vViewPosition),normal)) * 13.6 + tile * 2.7 + radius * 1.79);
  vec3 shellColor = mix(vec3(.49,.22,.79),vec3(.13,.96,.84),.5 + .5 * opal);
  shellColor = mix(shellColor,vec3(.93,1.,.85),pow(tile,6.));
  shellColor *= (.5 + .92 * sparkle + .23*tile);
  vec3 dust = vec3(.99,.59,.17) * (.016+.86*mask) * pow(sparkle,19.);
  vec3 inlay = (shellColor * shell * (.73+.27*tile) + vec3(.63,.36,.103) * vein * .47) * mask;
  vec3 base = totalDiffuse * vec3(.51,.65,.84)
    + glint * vec3(.47,.62,.81) * (.24 + .62 * edge * edge);
  outgoingLight = (base + inlay + dust) * shadow;
  outgoingLight += (.013+.036*uEvening) * vec3(.06,.31,.55) + .014*shellColor*edge;
`;

const fittings = /* glsl */ `
  outgoingLight *= (shadow * .66 + .24) * (.96 + .115 * (tooth-.5) + uneven);
  outgoingLight = outgoingLight / (1. + .44 * outgoingLight);
`;

const bronze = /* glsl */ `
  outgoingLight *= shadow * (1. + .24 * (tooth - .5));
  outgoingLight = outgoingLight / (1. + .34 * outgoingLight);
`;

export function paintedFinishes(type: PaintedFinish) {
  const inlaid = type === 'raden', ceramic = type === 'porcelain';
  const release = { value: 0 }, evening = { value: 0 };
  const finishes = {
    red: new MeshPhysicalMaterial({
      color: ceramic ? '#fffdf3' : inlaid ? '#17232c' : '#e82a15',
      metalness: ceramic ? .04 : inlaid ? .27 : .15,
      roughness: inlaid ? .185 : .255, clearcoat: .82, clearcoatRoughness: .145,
    }),
    black: new MeshPhysicalMaterial({
      color: ceramic ? '#142f73' : '#120e16', metalness: ceramic ? .22 : .58, roughness: .28, clearcoat: .38, clearcoatRoughness: .21,
    }),
    gold: new MeshPhysicalMaterial({
      color: '#f3ae54', metalness: .87, roughness: .26, clearcoat: .34, emissive: '#66360f',
    }),
  };
  const effects = { red: ceramic ? porcelain : inlaid ? raden : urushi, black: fittings, gold: bronze };
  for (const key of Object.keys(finishes) as GatePart['finish'][]) {
    const material = finishes[key];
    material.customProgramCacheKey = () => type + '-' + key;
    material.onBeforeCompile = shader => {
      shader.uniforms.uRelease = release;
      shader.uniforms.uEvening = evening;
      shader.vertexShader = 'varying vec3 vTimber; varying vec3 vSurface;\n' + shader.vertexShader
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n vTimber = position; vSurface = normal;');
      shader.fragmentShader = grain + shader.fragmentShader
        .replace('#include <opaque_fragment>', pigment + effects[key] + '\n#include <opaque_fragment>');
    };
  }
  return { finishes, release, evening };
}
