import { Mesh, MeshPhysicalMaterial, type Scene } from 'three';
import { plaque, roof, tie } from '../architecture';
import type { Frame, GatePart, Sculpture } from '../types';
import { assembly } from './assembly';

const varyings = /* glsl */ `
  varying vec3 vAlloy;
  varying vec4 vFinish;
  varying vec3 vCorner;
  varying vec2 vMedallion;
`;

const declarations = /* glsl */ `
  attribute vec4 aTop, aBottom, aBody;
  attribute vec4 aSection;
`;

const transform = /* glsl */ `
  float depth = aBody.x, layer = aBody.y, finish = aBody.z, seed = aBody.w;
  vec2 origin = (aTop.xy + aTop.zw + aBottom.xy + aBottom.zw) * .25;
  float relief = finish == 0. ? (.009 * seed + .017 * pow(seed, 8.)) : .001;
  float z = aSection.z + layer * (depth + relief * .5);
  vec3 center = vec3(origin, z);
  vec2 uvCorner = position.xy * .5 + .5;
  vec2 edgeX = mix(aBottom.zw - aBottom.xy, aTop.zw - aTop.xy, uvCorner.y);
  vec2 edgeY = mix(aTop.xy - aBottom.xy, aTop.zw - aBottom.zw, uvCorner.x);
  vec2 xy = mix(mix(aBottom.xy, aBottom.zw, uvCorner.x), mix(aTop.xy, aTop.zw, uvCorner.x), uvCorner.y);
  vec2 face = xy - origin;
  float halfDepth = .5 * (depth + abs(layer) * relief);
  float bevel = min(.0068, .15 * min(length(edgeX), length(edgeY)));
  vec3 inset = position * .0015 + (position - normal) * bevel;
  face -= inset.x * normalize(edgeX) + inset.y * normalize(edgeY);
  float height = position.z * halfDepth - inset.z;
  if (position.xy == vec2(0.) && aSection.z == 0.) {
    float reliefHeight = min(length(edgeX), length(edgeY)) * (.013 + .022 * seed);
    height += position.z * reliefHeight;
  }
  if (aSection.z == 0.) {
    vec2 facet = vec2(.065 * sin(seed * 38.), .059 * cos(seed * 23.));
    height += layer * dot(facet, face);
  }

  // Map each rectangular course to the radius of the post.
  if (aSection.w > .5) {
    vec2 st = vec2(mix(aSection.x, aSection.y, uvCorner.x), (layer * 2. + position.z) / 3.);
    vec2 radius = vec2(edgeX.x / (aSection.y - aSection.x), depth * 1.5);
    vec2 gain = sqrt(1. - .5 * st.yx * st.yx);
    vec2 bend = radius * st * (gain - 1.);
    face.x += bend.x;
    height += bend.y;
  }
  vec3 blockPosition = center + vec3(face, height);
  // The physical material derives the cut facets from screen-space position.
  vec3 objectNormal = normal;

  float gold = step(1.5, finish);
  vec3 red = mix(vec3(.42, .014, .006), vec3(.775, .043, .014), seed);
  vAlloy = finish == 0. ? red : mix(vec3(.024, .022, .027), vec3(.96, .52, .145), gold);
  float shade = 1. - .51 * exp(-abs(origin.y - ${roof[0].y}) * 4.) * step(origin.y, ${roof[0].y});
  shade *= .89 + .11 * smoothstep(.09, .22, depth);
  // Occlusion under the projecting tie and at its mortises.
  shade *= 1. - .30 * exp(-abs(origin.y - ${tie.y}) * 8.) * step(origin.y, ${tie.y});
  shade *= .52 + .48 * abs(normal.z) + .24 * max(0., normal.y);
  shade *= .46 + .54 * smoothstep(0., 1.65, origin.y);
  shade *= .87 + .13 * smoothstep(0., .018, relief);
  shade *= abs(layer) < .5 ? mix(.62, .97, aSection.w) : 1.;
  vFinish = vec4(.185 + .18 * seed - .05 * gold, .62 + .22 * gold, shade, finish);
  vCorner = position;
  vMedallion = aSection.z > 0. ? xy - vec2(0., ${(plaque.top + plaque.bottom) * .5}) : vec2(2.);
`;

/** Fitted cuts use the shared architectural profiles, leaving the lacquer meshes intact. */
export function createBlocks(scene: Scene, _model: GatePart[]): Sculpture {
  const mesh = new Mesh(assembly(), new MeshPhysicalMaterial({ clearcoat: .45, clearcoatRoughness: .21, flatShading: true }));
  mesh.name = 'Interlocking torii';
  mesh.frustumCulled = false;
  mesh.material.onBeforeCompile = (shader) => {
    shader.vertexShader = varyings + declarations + shader.vertexShader
      .replace('#include <beginnormal_vertex>', transform)
      .replace('#include <begin_vertex>', 'vec3 transformed = blockPosition;');
    shader.fragmentShader = varyings + shader.fragmentShader
      .replace('#include <color_fragment>', /* glsl */ `
        vec3 box = abs(vCorner);
        float edge = max(min(box.x, box.y), min(box.z, max(box.x, box.y)));
        float polish = smoothstep(.974, 1., edge);
        float r = length(vCorner.xy);
        float aa = clamp(fwidth(r) * .52, .003, .15);
        float rivet = abs(vFinish.w - 1.) < .5 ? 1. - smoothstep(.14 - aa, .14 + aa, r) : 0.;
        float d = length(vMedallion);
        float stroke = min(.025, fwidth(d) * .5 + .0001);
        float sun = 1. - smoothstep(.085 - stroke, .085 + stroke, d);
        sun += 1. - smoothstep(.01 - stroke, .01 + stroke, abs(d - .139));
        float brass = d < 1. ? sun : rivet;
        vec3 metal = vec3(.98, .52, .17);
        diffuseColor.rgb *= mix(vAlloy, metal, max(.10 * polish, brass));
      `)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(vFinish.x, .16, polish);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = mix(vFinish.y, .80, polish);')
      .replace('#include <opaque_fragment>', /* glsl */ `
        float seams = 1. - .42 * smoothstep(.72, .98, edge) + .19 * polish;
        outgoingLight *= vFinish.z * seams;
        outgoingLight += vAlloy * (.046 + .21 * step(1.5, vFinish.w)) + .33 * sun * metal;
        #include <opaque_fragment>
      `);
  };
  scene.add(mesh);
  return {
    update(frame: Frame) {
      mesh.visible = frame.material === 'blocks' && frame.progress < .32;
    },
    dispose() {
      scene.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
    },
  };
}
