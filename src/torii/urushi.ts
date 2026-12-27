import { MeshPhysicalMaterial } from 'three';
import { sleeveZ, stays } from './joinery';
import { porcelain } from './porcelain';
import type { GatePart, PaintedFinish } from './types';

const grain = /* glsl */ `
  varying vec3 vTimber;
  varying vec3 vSurface;
  uniform float uEvening;

  float fibre(vec2 p) {
    vec3 p3 = fract(p.xyx * .1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float stain(vec2 p) {
    vec2 cell = floor(p);
    vec2 t = smoothstep(vec2(0.),vec2(1.),fract(p));
    return mix(mix(fibre(cell), fibre(cell + vec2(1.,0.)), t.x),
               mix(fibre(cell + vec2(0.,1.)), fibre(cell + vec2(1.)), t.x), t.y);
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
  float sleeve = step(.62, abs(q.z));
  vec2 section = vec2(distanceToPost, q.z - sign(q.z) * sleeve * ${sleeveZ});
  float radial = length(section);
  float bark = abs(radial - mix(.285-.011*y, .146-.006*y, sleeve));
  vec2 facing = vec2(sign(q.x)*vSurface.x, vSurface.z);
  float turned = smoothstep(.82,.97,dot(section,facing) / max(.001,radial));
  float onPost = turned * (1. - smoothstep(.032,.057,bark)) * (1.-smoothstep(4.62,4.73,y));
  float incline = .51 * pow(abs(q.x) / 3.95, 2.55);
  float lintelHeight = y - incline;
  float axial = atan(section.x, section.y + .000001) * .25465;
  vec2 grainAxis = y < 2.28 ? vec2(q.z, y) : vec2(q.x, y - incline * step(4.76, y));
  vec2 uvGrain = mix(grainAxis, vec2(axial, y), onPost);
  float contour = clamp(max(onPost, abs(vSurface.z)), .0, 1.);
  // Oblique coordinates keep specks discrete on both gable and soffit.
  vec2 projected = vec2(q.x + .86*q.z, y + .61*q.z - .29*q.x);
  vec2 speck = mix(projected, vec2(axial, y), onPost);
  float tooth = fibre(floor(speck * 417.));
  float stroke = mix(uvGrain.y, uvGrain.x, onPost);
  float lengthwise = mix(uvGrain.x, uvGrain.y, onPost);
  float growth = stroke * 84. + 1.2 * sin(lengthwise * 3.9 + stroke * 11.) + sin(stroke * 40. - lengthwise * .9);
  float fine = 1. - smoothstep(.42,2.1,fwidth(growth));
  float uneven = .017*sin(growth) + .010*fine*sin(growth*4.) + .011*sin(growth*.23);

  // Contact shadows follow both sets of tenons, from below as well as above.
  float underEaves = smoothstep(4.31,4.75,lintelHeight) * (1. - smoothstep(4.78,4.81,lintelHeight));
  float rim = smoothstep(4.92,5.17,lintelHeight) * (1. - smoothstep(5.167,5.20,lintelHeight));
  float underTie = smoothstep(3.28,3.58,y) * (1. - smoothstep(3.58,3.69,y));
  float beam = 1. - smoothstep(.18,.29,abs(q.z));
  vec2 tieGap = max(vec2(abs(y-3.7575)-.1725, abs(q.z)-.145), vec2(0.));
  float joints = 1. - smoothstep(0.,.179,length(tieGap) + bark);
  float atStay = min(abs(y-${stays[0]}), abs(y-${stays[1]}));
  vec2 mortise = max(vec2(abs(distanceToPost)-.081, atStay-.092), vec2(0.));
  float socket = 1. - smoothstep(0.,.159,length(mortise) + bark);
  float cap = sleeve * smoothstep(2.07,2.44,y) * (1. - smoothstep(2.44,2.55,y));
  float foot = 1. - smoothstep(mix(.405,.28,sleeve),mix(.83,.64,sleeve),y);
  float occlusion = max(max(underEaves*.68, underTie*.31*beam), max(joints*.61,rim*.52));
  float shadow = 1. - max(occlusion, max(max(socket*.64,cap*.63),foot*.55));
  float edge = 1. - pow(abs(dot(normalize(vViewPosition),normal)), 1.4);
  vec3 glint = max(vec3(0.), outgoingLight - totalDiffuse);
`;

const urushi = /* glsl */ `
  vec3 vermilion = totalDiffuse * vec3(1., .66, .47);
  float depth = .51 + .26*smoothstep(.0,4.7,y) + .082*sin(y*2.+.17*q.x) + .11*vSurface.y;
  vermilion *= depth + uneven + .049 * (tooth - .5);
  float ripple = sin(19.*y + 11.*q.x + 7.*q.z) + .68*sin(12.*y - 6.*q.x + 17.*q.z);
  float reflected = smoothstep(-.3,1.,sin(y*59. + 2.8*ripple + q.z*8.));
  float wash = (1. - smoothstep(.22,1.34,y)) * onPost;
  vermilion += vec3(.039,.014,.009) * reflected * wash;
  float dust = fibre(floor(speck*365.));
  float flake = pow(dust, 30.) * (.013 + .06*wash + .019*abs(vSurface.y));
  flake *= 1. - smoothstep(.004,.018,length(fwidth(speck)));
  float lacquer = .25 + edge*edge*.65;
  outgoingLight = vermilion + glint * vec3(.87,.61,.54) * lacquer + vec3(1.,.59,.19)*flake;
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
  float cuff = (1. - smoothstep(.84,2.31,y)) * mix(.16, 1.-.32*sleeve, onPost);
  float tie = smoothstep(2.4,2.91,abs(q.x)) * (1. - smoothstep(3.88,4.1,y));
  float mask = max(max(cuff,strip),tie) * (.3+.7*contour);
  float tile = fibre(floor(vec2(uvGrain.x*24. - wave*.43, wave)));
  float sparkle = fibre(floor(speck*101.));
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
  outgoingLight *= (shadow * .66 + .24) * (.98 + .115 * (tooth-.5) + uneven);
  if (y < .4) {
    // A dark, wet boot with an irregular high tide mark and salt in the grain.
    float mottle = stain(q.xz*11. + y*3.);
    float patina = stain(speck*61.);
    float level = .106 + .113*mottle + .067*(patina-.5) + .058*(tooth-.5);
    float damp = 1. - smoothstep(level-.045,level+.032,y);
    float tide = 1. - smoothstep(.0,.063,abs(y-level));
    vec3 salt = mix(vec3(.048,.059,.053),vec3(.167,.111,.064),mottle);
    outgoingLight *= .91 + damp * (.37 + .64*edge);
    outgoingLight += salt * (damp*.24 + tide*.46) * tooth * patina;
  }
  outgoingLight = outgoingLight / (1. + .46 * outgoingLight);
`;

const bronze = /* glsl */ `
  outgoingLight *= (.24 + .76 * shadow) * (1. + .24 * (tooth - .5));
  outgoingLight = outgoingLight / (1. + .34 * outgoingLight);
`;

export function paintedFinishes(type: PaintedFinish) {
  const inlaid = type === 'raden', ceramic = type === 'porcelain';
  const evening = { value: 0 };
  const finishes = {
    red: new MeshPhysicalMaterial({
      color: ceramic ? '#fffdf3' : inlaid ? '#17232c' : '#eb371a',
      metalness: ceramic ? .04 : inlaid ? .27 : .15,
      roughness: inlaid ? .185 : .225, clearcoat: .82, clearcoatRoughness: .145,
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
      shader.uniforms.uEvening = evening;
      shader.vertexShader = 'varying vec3 vTimber; varying vec3 vSurface;\n' + shader.vertexShader
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n vTimber = position; vSurface = normal;');
      shader.fragmentShader = grain + shader.fragmentShader
        .replace('#include <opaque_fragment>', pigment + effects[key] + '\n#include <opaque_fragment>');
    };
  }
  return { finishes, evening };
}
