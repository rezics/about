import { Mesh, MeshPhysicalMaterial, type Scene } from 'three';
import { plaque, roof, tie } from '../architecture';
import type { Frame, GatePart, Sculpture } from '../types';
import { assembly } from './assembly';

const varyings = /* glsl */ `
  varying vec3 vAlloy;
  varying vec4 vPlate;
  varying vec4 vFinish;
  varying vec3 vCorner;
  varying vec2 vMedallion;
`;

const declarations = /* glsl */ `
  attribute vec4 aTop, aBottom, aBody;
  attribute vec4 aSection;
  attribute vec3 aWide, aTall, aWideColor, aTallColor;
  uniform float uProgress, uAspect;
  mat3 pitch(float a) {
    float c = cos(a), s = sin(a);
    return mat3(1.,0.,0., 0.,c,-s, 0.,s,c);
  }
  mat3 yaw(float a) {
    float c = cos(a), s = sin(a);
    return mat3(c,0.,-s, 0.,1.,0., s,0.,c);
  }
`;

const transform = /* glsl */ `
  float p = uProgress;
  float depth = aBody.x, layer = aBody.y, finish = aBody.z, seed = aBody.w;
  bool tall = uAspect < 1.;
  vec3 tile = tall ? aTall : aWide;
  vec2 lake = vec2(10. * uAspect, 10.);
  vec2 cell = lake / (tall ? vec2(24.,96.) : vec2(72.,32.));
  vec2 origin = (aTop.xy + aTop.zw + aBottom.xy + aBottom.zw) * .25;
  float relief = finish == 0. ? (.009 * seed + .017 * pow(seed, 8.)) : .001;
  float z = aSection.z + layer * (depth + relief * .5);
  vec3 center = vec3(origin, z);
  mat3 rotation = mat3(1.);
  float lift = 0., spread = 0., fall = 0., lock = 0., scale = 1.;

  // Skip the entire flight path for both the main and the mirror camera
  // while the monument is intact.
  if (p > .43) {
    vec2 target = (tile.xy - .5) * lake;
    // Release in courses, starting at the upturned eaves. All motion derives
    // from the dolly position so that reverse scroll retraces the same path.
    float start = .441 + .067 * (1. - origin.y / 6.) + .011 * cos(origin.x * .85) + .009 * (1. - layer);
    lift = smoothstep(start, start + .098, p);
    float open = smoothstep(.466 + (start - .43) * .24, .589 + (start - .43) * .24, p);
    float fold = smoothstep(.473, .786, p);
    float ripple = tile.z - .74;
    spread = smoothstep(.594 + ripple * .19, .730 + ripple * .74, p);
    fall = smoothstep(tile.z - .058, tile.z + .108, p);
    float flip = smoothstep(tile.z - .084, tile.z + .031, p);
    lock = smoothstep(tile.z - .016, tile.z + .084, p);
    float wave = sin((tile.x * 1.25 + tile.y * 1.1 - p * 9.) * PI);
    float angle = fold * PI * .5;

    // The three relief layers unfold into a triptych. Turn the hinge to
    // follow the long edge of the viewport. The crane looks into the joints.
    float ratio = tall ? 1. / uAspect : uAspect;
    scale = mix(1., tall ? min(.65, .36 * ratio) : min(.74, .375 * ratio), open);
    float hinge = min(6.35, (tall ? 2.94 : 3.28) * ratio) * open * layer;
    float swivel = (tall ? -.61 : -.472) * sin(fold * PI);
    float fan = .25 * layer * open * (1. - spread);
    mat3 carrier = yaw(swivel) * pitch(angle);
    mat3 tilt = pitch(tall ? fan : 0.) * yaw(tall ? 0. : fan);
    vec3 core = vec3(origin.x, origin.y - 3., z) * scale;
    core.z += layer * lift * (.8 + .064 * sin(origin.y * 1.3));
    core = tilt * core;
    // In portrait the front panel swings across the lake toward the viewer,
    // keeping its feet above the water as the rear panel rises.
    if (!tall) core.x += hinge;
    else if (layer < 0.) core.y -= hinge;
    else core += vec3(0., -sin(angle), cos(angle)) * hinge;
    core.y += lift * (.19 - .042 * cos(origin.x * 1.32));
    core = carrier * core + vec3(0., 3., 0.);
    vec3 deck = vec3(target.x, 2.15 + wave * .79, target.y);
    center = mix(core, deck, spread);
    center.y = mix(center.y, .32, fall);
    float swing = lift * (1. - flip);
    rotation = carrier * tilt *
      pitch(PI * flip + swing * (.31 * layer + wave * .36)) * yaw(swing * (.36 + .39 * wave));
  }

  // Bilinear end cuts straighten into identical rectangular mosaic inserts.
  vec2 uvCorner = position.xy * .5 + .5;
  vec2 edgeX = mix(aBottom.zw - aBottom.xy, aTop.zw - aTop.xy, uvCorner.y);
  vec2 edgeY = mix(aTop.xy - aBottom.xy, aTop.zw - aBottom.zw, uvCorner.x);
  vec2 xy = mix(mix(aBottom.xy, aBottom.zw, uvCorner.x), mix(aTop.xy, aTop.zw, uvCorner.x), uvCorner.y);
  float close = smoothstep(.12, 1., spread);
  float size = mix(scale * (1. - .2 * lift), 1., lock);
  vec2 fit = mix(min(vec2(.21), cell), cell, lock);
  edgeX = mix(edgeX, vec2(fit.x, 0.), close);
  edgeY = mix(edgeY, vec2(0., fit.y), close);
  vec2 face = mix(xy - origin, position.xy * fit * .5, close) * size;
  float halfDepth = .5 * mix(depth + abs(layer) * relief, .054, max(close * .74, fall)) * size;
  float bevel = min(.0068, .15 * min(length(edgeX), length(edgeY))) * size;
  vec3 inset = position * (.0015 - .0013 * lock) + (position - normal) * bevel;
  face -= inset.x * normalize(edgeX) + inset.y * normalize(edgeY);
  float height = position.z * halfDepth - inset.z;
  if (position.xy == vec2(0.) && aSection.z == 0.) {
    float reliefHeight = min(length(edgeX), length(edgeY)) * (.013 + .022 * seed);
    height += position.z * reliefHeight * size * (1. - close);
  }
  if (aSection.z == 0.) {
    vec2 facet = vec2(.065 * sin(seed * 38.), .059 * cos(seed * 23.)) * (1. - lift);
    height += layer * dot(facet, face);
  }

  // Map each rectangular course to a circular post. Blend the cut ends
  // back to square as they leave, then flip them to reveal the enamel.
  if (aSection.w > .5 && lift < 1.) {
    vec2 st = vec2(mix(aSection.x, aSection.y, uvCorner.x), (layer * 2. + position.z) / 3.);
    vec2 radius = vec2(edgeX.x / (aSection.y - aSection.x), depth * 1.5) * size;
    vec2 gain = sqrt(1. - .5 * st.yx * st.yx);
    vec2 bend = radius * st * (gain - 1.) * (1. - lift);
    face.x += bend.x;
    height += bend.y;
  }
  vec3 blockPosition = center + rotation * vec3(face, height);
  // The physical material derives the cut facets from screen-space position.
  vec3 objectNormal = rotation * normal;

  float gold = step(1.5, finish);
  vec3 red = mix(vec3(.42, .014, .006), vec3(.775, .043, .014), seed);
  vAlloy = finish == 0. ? red : mix(vec3(.024, .022, .027), vec3(.96, .52, .145), gold);
  // Enamel on the reverse of each block becomes the face of the plate.
  float enamel = (.5 - .5 * position.z) * smoothstep(.574, .681, p);
  vPlate = vec4(tall ? aTallColor : aWideColor, mix(enamel, 1., lock));
  float shade = 1. - .51 * exp(-abs(origin.y - ${roof[0].y}) * 4.) * step(origin.y, ${roof[0].y});
  shade *= .89 + .11 * smoothstep(.09, .22, depth);
  // Occlusion under the projecting tie and at its mortises.
  shade *= 1. - .30 * exp(-abs(origin.y - ${tie.y}) * 8.) * step(origin.y, ${tie.y});
  shade *= .52 + .48 * abs(normal.z) + .24 * max(0., normal.y);
  shade *= .46 + .54 * smoothstep(0., 1.65, origin.y);
  shade *= .87 + .13 * smoothstep(0., .018, relief);
  shade *= abs(layer) < .5 ? mix(.62, .97, aSection.w) : 1.;
  vFinish = vec4(.185 + .18 * seed - .05 * gold, .62 + .22 * gold, mix(shade, 1., lift), finish);
  vCorner = position;
  vMedallion = aSection.z > 0. ? xy - vec2(0., ${(plaque.top + plaque.bottom) * .5}) : vec2(2.);
`;

/** Fitted cuts use the shared architectural profiles, leaving the lacquer meshes intact. */
export function createBlocks(scene: Scene, _model: GatePart[]): Sculpture {
  const mesh = new Mesh(assembly(), new MeshPhysicalMaterial({ clearcoat: .45, clearcoatRoughness: .21, flatShading: true }));
  mesh.name = 'Interlocking torii';
  mesh.frustumCulled = false;
  const progress = { value: 0 }, aspect = { value: 1 };
  mesh.material.onBeforeCompile = (shader) => {
    shader.uniforms.uProgress = progress;
    shader.uniforms.uAspect = aspect;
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
        outgoingLight = mix(outgoingLight, vPlate.rgb * mix(.84, 1., seams), vPlate.w);
        #include <opaque_fragment>
      `);
  };
  scene.add(mesh);
  return {
    update(frame: Frame) {
      mesh.visible = frame.material === 'blocks' && frame.progress < .93;
      progress.value = frame.progress;
      aspect.value = frame.width / frame.height;
    },
    dispose() {
      scene.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
    },
  };
}
