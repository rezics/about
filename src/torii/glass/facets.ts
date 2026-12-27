import {
  BufferGeometry, Color, Float32BufferAttribute, InstancedMesh, MathUtils, MeshPhysicalMaterial,
  Object3D, Vector3, type Scene,
} from 'three';
import { postX, sweep, tie } from '../architecture';
import { plateAt, plateStart } from '../mosaic';
import { GLASS_SURFACE, type Frame } from '../types';

// Eight sides of a cut compass rose. A final pair of outer rings fits the
// additional facets in a wide atlas. Each stone has a single destination.
const rings = [1, 2, 4, 6, 8, 8, 7, 6, 6];
const colours = ['#89faff', '#157fab', '#81bfee', '#f2c779', '#91f7dc', '#133c88'];
const mix = MathUtils.lerp;
const ease = MathUtils.smootherstep;
const full = 2 * Math.PI;

/** Build a brilliant crown over a pointed pavilion. Unshared vertices
 * give each triangular face a distinct angle of refraction. */
function cutStone() {
  const body = new BufferGeometry();
  const vertices: number[] = [];
  const outline = [[-.5, -.09], [0, .5], [.5, -.09], [0, -.5]] as const;
  for (const [i, [x, z]] of outline.entries()) {
    const [u, v] = outline[(i + 1) % 4]!;
    const a = [x, 0, z], b = [u, 0, v];
    const c = [.43*x, .38, .46*z], d = [.43*u, .38, .46*v];
    vertices.push(...a, ...b, ...c, ...c, ...b, ...d, ...c, ...d, 0, .50, 0, ...b, ...a, 0, -.54, 0);
  }
  body.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  body.computeVertexNormals();
  return body;
}

function releasePoint(i: number) {
  const along = 2 * ((i * .618033989) % 1) - 1;
  const area = (i * .321912 + .69) % 1;
  const depth = (i * .754878 + .27) % 1 - .5;
  if (area < .43) {
    const x = 3.76 * along;
    return new Vector3(x, 5.13 + sweep(x) + depth * .5, depth * .53);
  }
  if (area < .62) return new Vector3(tie.half * along, tie.y + tie.height * .5, depth * tie.depth);
  if (area < .69) return new Vector3(2.04 * along, 3.08 + .38 * along * along, .07);
  const y = 2.45 + 2.45 * along;
  return new Vector3((area < .845 ? 1 : -1) * postX(y), y, depth * .46);
}

function pattern(tall: boolean) {
  const stones = [];
  const ringCount = tall ? 7 : 9;
  const columns = tall ? 12 : 24;
  const rows = tall ? 24 : 16;
  const count = columns * rows;
  for (let arm = 0; arm < 8; arm++) {
    for (let ring = 0; ring < ringCount; ring++) {
      const row = rings[ring]!;
      for (let f = 0; f < row; f++) {
        const i: number = stones.length;
        const across = (f + .5)/row - .5;
        const cell = (i * 167 + 53) % count;
        const x = cell % columns, y = Math.floor(cell / columns);
        const u = (x + .5) / columns, v = (y + .5) / rows;
        const pos = releasePoint(i);
        const arc = (ring + .82) / ringCount;
        const radius = arc * (1 - .67 * Math.abs(across) * arc) * (1 - .19 * (arm % 2));
        const angle = full / 8 * (arm + across * (.94 - .35 * arc));
        stones.push({
          pos, radius, angle, across, u, v,
          width: radius * .69 / row,
          length: (1.94 - .69 * Math.abs(across)) / ringCount,
          begin: .46 + .052*Math.abs(pos.x)/3.95 + .072*(1-pos.y/6),
          land: plateStart(u, v),
          seed: (i * .570719) % 1,
          colour: new Color(colours[(ring + Math.abs(f - row + 1) + arm % 2) % colours.length]),
          plate: new Color(plateAt(x, y, tall).color),
        });
      }
    }
  }
  return stones;
}

export function createFacets(scene: Scene) {
  const wide = pattern(false), tall = pattern(true);
  const material = new MeshPhysicalMaterial({
    transmission: .46, thickness: .5, roughness: .064, ior: 1.58,
    metalness: .16, specularIntensity: 1, dispersion: 1.15,
  });
  material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', /* glsl */ `
      float facet = dot(normal, normalize(vec3(.6, .7, -.36)));
      vec3 tint = diffuseColor.rgb * (.31 + .47*facet);
      vec3 ray = reflect(-normalize(vViewPosition),normal);
      float glint = smoothstep(.92,1.0,dot(ray,normalize(vec3(.65,.6,.23))));
      float bevel = smoothstep(.80,1.0,abs(ray.x - .3*ray.y));
      outgoingLight = outgoingLight*.64 + tint
        + vec3(.79,.95,1.) * (glint + .37*bevel*bevel);
      #include <opaque_fragment>
    `);
  };
  const stones = new InstancedMesh(cutStone(), material, wide.length);
  stones.frustumCulled = false;
  stones.layers.set(GLASS_SURFACE);
  scene.add(stones);
  const pose = new Object3D();
  const colour = new Color();
  let last = -1, ratio = 0;
  return {
    update({ width, height, progress: p }: Frame) {
      stones.visible = p > .427 && p < .917;
      if (!stones.visible || (p === last && ratio === width / height)) return;
      ratio = width / height;
      last = p;
      const cuts = ratio < 1 ? tall : wide;
      stones.count = cuts.length;
      const reach = Math.min(1, ratio) * 4.73 + Math.max(0, 1 - ratio) * (1 - ease(p,.61,.753)) * 2.7;
      const cell = Math.min(10*ratio/(ratio < 1 ? 12 : 24), 10/(ratio < 1 ? 24 : 16));
      for (const [i, s] of cuts.entries()) {
        const release = ease(p, s.begin - .023, s.begin + .022);
        const assemble = ease(p, s.begin - .005, .631 + s.seed*.025);
        const depart = ease(p, s.land-.066, s.land+.045);
        const settle = ease(p, s.land+.025, s.land+.101);
        const lift = Math.sin(assemble*Math.PI);
        const angle = s.angle + (p-.65)*2.75 + (1-assemble)*(s.seed-.5)*1.8;
        const distance = reach * s.radius * (1 + .2*lift);
        const x = mix(s.pos.x, Math.cos(angle)*distance, assemble);
        const z = mix(s.pos.z, Math.sin(angle)*distance, assemble);
        const y = mix(s.pos.y, 1.86 - .64*s.radius, assemble) + 1.72*lift*(s.seed-.17);
        pose.position.set(
          mix(x, (s.u-.5)*10*ratio, depart),
          mix(y, .36, depart) + .73 * Math.sin(depart*Math.PI) - .35*settle,
          mix(z, (s.v-.5)*10, depart),
        );
        pose.rotation.set(
          (s.seed-.5)*5.5*(1-assemble) + .34*s.across + 1.8*Math.sin(depart*Math.PI),
          mix(Math.PI/2-angle+s.across*.89, 0, depart),
          s.across*.92 + (1-assemble)*s.seed*3.6, 'YXZ',
        );
        const size = Math.max(.00001, release * (1-settle));
        pose.scale.set(
          mix(mix(.17, reach*s.width, assemble), .72*cell, depart)*size,
          mix(mix(.13, reach*s.width*.69, assemble), .44*cell, depart)*size,
          mix(mix(.43, reach*s.length, assemble), .92*cell, depart)*size,
        );
        pose.updateMatrix();
        stones.setMatrixAt(i, pose.matrix);
        stones.setColorAt(i, colour.copy(s.colour).lerp(s.plate, depart));
      }
      stones.instanceMatrix.needsUpdate = true;
      stones.instanceColor!.needsUpdate = true;
    },
    dispose() {
      stones.removeFromParent();
      stones.geometry.dispose();
      stones.material.dispose();
      stones.dispose();
    },
  };
}
