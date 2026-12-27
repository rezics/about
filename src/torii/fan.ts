import {
  BufferAttribute, BufferGeometry, Color, CylinderGeometry, DoubleSide, Euler, Group,
  InstancedMesh, MathUtils, Matrix4, Mesh, MeshStandardMaterial, Object3D, Quaternion,
  ShaderMaterial, Vector3, type Material, type Texture,
} from 'three';
import { postX, roof, sweep } from './architecture';
import { plateAt, plateStart } from './mosaic';
import { fanLeaf, fanSilk } from './silk';
import { dishPaint } from './porcelain';
import type { Frame, GatePart, PaintedFinish } from './types';

const settle = MathUtils.smootherstep;

/** The bent eaves become the gilded edge. The upright posts pivot into the two guards. */
function carve(part: GatePart, arc: number, radius: number, ceramic: boolean) {
  const { geometry, name } = part;
  const attribute = ceramic ? 'dish' : 'leaf';
  if (geometry.hasAttribute(attribute)) return;
  const eaves = roof.find(layer => layer.name === name);
  const post = /-(pillar|foot|boot|cuff|collar|capital|seat)$/.test(name);
  const cord = name.startsWith('rope') || name.startsWith('shide');
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const leaf = new BufferAttribute(new Float32Array(position.count * 3), 3);
  const face = new BufferAttribute(new Float32Array(position.count * 3), 3);
  const n = new Vector3();
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const s = Math.sign(x);
    let r = 0, angle = 0, u = 0, depth = 0;
    if (eaves) {
      angle = MathUtils.clamp(x / eaves.half, -1, 1) * arc;
      r = radius + (y - sweep(x) - 5.09) * .24;
      depth = z * .13 + .038;
    } else if (ceramic) {
      // The pillars curl towards each other to finish the underside of the rim.
      angle = post ? s * Math.PI * (1 - y / 4.95) : 0;
      r = post ? radius - .16 + .45*(Math.abs(x) - postX(y)) : y * .026;
      u = post ? 0 : x * .06;
      depth = post ? z * .25 - .27 : -.45 + z * .15;
    } else if (post) {
      angle = s * arc;
      r = y * (radius / 4.87);
      u = (x - s * postX(y)) * .39;
      depth = z * .37 + .014;
    } else if (cord) {
      angle = x / 2.13 * arc;
      r = radius * .404 + (y - 3.08 - .38 * (x / 2.13) ** 2) * .5;
      depth = z * .48 + .06;
    } else {
      // The small central tablet and horizontal brace become the pivot pin.
      r = (y - 4.22) * .76;
      u = x * (Math.abs(x) > .5 || name === 'tie' ? .064 : .8);
      depth = z * .87 + .09;
    }
    const c = Math.cos(angle), t = Math.sin(angle);
    leaf.setXYZ(i, t * r + c * u, c * r - t * u, depth);
    n.fromBufferAttribute(normal, i);
    face.setXYZ(i, c * n.x + t * n.y, -t * n.x + c * n.y, n.z);
  }
  geometry.setAttribute(attribute, leaf);
  geometry.setAttribute(attribute + 'Normal', face);
}

// Arrange the polar pieces of the dish by latitude, then longitude within
// each row. Neighbours stay close as the circular painting becomes a grid.
function dishLayout(sections: number, columns: number) {
  const pieces = Array.from({ length: 8 * sections }, (_, id) => {
    const a = ((id % sections + .5) / sections * 2 - 1) * Math.PI;
    const radius = Math.sqrt((Math.floor(id / sections) + .5) / 8);
    return { id, a, radius, x: Math.sin(a) * radius, y: -Math.cos(a) * radius };
  }).sort((a, b) => a.y - b.y);
  const locations = pieces.map(() => ({ x: 0, y: 0, turn: 0, a: 0, radius: 0 }));
  for (let i = 0; i < pieces.length; i += columns) {
    const row = pieces.slice(i, i + columns).sort((a, b) => a.x - b.x);
    row.forEach(({ id, a, radius }, x) => {
      locations[id] = { x, y: i / columns, turn: Math.round(2 * a / Math.PI) * Math.PI / 2, a, radius };
    });
  }
  return locations;
}

function cutPaper(portrait: boolean, ceramic: boolean) {
  const sections = portrait ? 36 : 48;
  const columns = portrait ? 12 : 24;
  const rows = portrait ? 24 : 16;
  const cells = ceramic ? dishLayout(sections, columns) : undefined;
  const leaf = [], corners = [], landing = [], ink = [], index = [];
  const tone = new Color();
  for (let v = 0; v < 8; v++) for (let u = 0; u < sections; u++) {
    const piece = cells?.[v * sections + u];
    const x = piece?.x ?? Math.floor(u * columns / sections);
    const y = piece?.y ?? (7 - v) * (rows / 8) + u % (rows / 8);
    const cos = Math.cos(piece?.turn ?? 0), sin = Math.sin(piece?.turn ?? 0);
    const tx = (x + .5) / columns, ty = (y + .5) / rows;
    const first = leaf.length / 3;
    tone.set(plateAt(x, y, portrait).color);
    for (const [i, j] of [[0, 0], [0, 1], [1, 0], [1, 1]] as const) {
      const r = (v + j) / 8;
      leaf.push((u + i) / sections, ceramic ? Math.sqrt(r) : r, piece?.radius ?? (u + i) % 2 - .5);
      const h = i - .5, k = .5 - j;
      corners.push(cos * h - sin * k, sin * h + cos * k, piece?.a ?? u % 2);
      landing.push(tx, ty, plateStart(tx, ty));
      ink.push(tone.r, tone.g, tone.b);
    }
    index.push(first, first + 2, first + 1, first + 1, first + 2, first + 3);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(leaf), 3));
  g.setAttribute('corner', new BufferAttribute(new Float32Array(corners), 3));
  g.setAttribute('landing', new BufferAttribute(new Float32Array(landing), 3));
  g.setAttribute('ink', new BufferAttribute(new Float32Array(ink), 3));
  g.setIndex(index);
  return g;
}

export function createFan(group: Group, model: GatePart[], type: PaintedFinish, koi: Texture) {
  const ceramic = type === 'porcelain';
  const inlaid = type === 'raden';
  const attribute = ceramic ? 'dish' : 'leaf';
  const arc = ceramic ? Math.PI : 1.23;
  const radius = ceramic ? 4.04 : 6.05;
  model.forEach(part => carve(part, arc, radius, ceramic));
  const pose = new Matrix4();
  const framePose = { value: new Matrix4() };
  const lift = { value: 0 };
  const uniforms = {
    uPose: { value: pose }, uUnfold: lift, uProgress: { value: 0 },
    uAspect: { value: 1 }, uPearl: { value: +inlaid }, uDark: { value: 0 },
    uSpan: { value: arc }, uRadius: { value: radius },
    uCarp: { value: koi },
  };

  function bind(material: Material) {
    const original = material.onBeforeCompile.bind(material);
    const key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => type + ':' + key;
    material.onBeforeCompile = (shader, renderer) => {
      original(shader, renderer);
      shader.uniforms.uPose = framePose;
      shader.uniforms.uUnfold = lift;
      shader.vertexShader = `
        attribute vec3 ${attribute};
        attribute vec3 ${attribute}Normal;
        uniform mat4 uPose;
        uniform float uUnfold;
      ` + shader.vertexShader
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          transformed = mix(position, (uPose * vec4(${attribute},1.)).xyz, uUnfold);`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
          objectNormal = normalize(mix(objectNormal, normalize(mat3(uPose)*${attribute}Normal), uUnfold));`);
    };
  }

  const paper = [cutPaper(false, ceramic), cutPaper(true, ceramic)] as const;
  const silk = new ShaderMaterial({
    uniforms, vertexShader: fanLeaf, fragmentShader: ceramic ? dishPaint : fanSilk, side: DoubleSide,
  });
  const leaf = new Mesh(paper[0], silk);
  leaf.frustumCulled = false;
  const ribs = new InstancedMesh(
    new CylinderGeometry(.016, .036, 1, 8),
    new MeshStandardMaterial({ color: inlaid ? '#c8a877' : '#402221', metalness: .46, roughness: .26 }),
    23,
  );
  ribs.frustumCulled = false;
  group.add(leaf, ribs);
  const turn = new Euler(0, 0, 0, 'YXZ');
  const q = new Quaternion();
  const origin = new Vector3();
  const scale = new Vector3();
  const rib = new Object3D();
  const upward = new Vector3(0, 1, 0);
  const direction = new Vector3();
  const start = new Vector3();

  return {
    bind,
    update({ progress: p, width, height, light }: Frame) {
      const aspect = width / height;
      const portrait = aspect < 1;
      const open = settle(p, .448, .605);
      const sink = settle(p, .666, .732);
      lift.value = open;
      leaf.visible = open > 0 && p < .933;
      ribs.visible = !ceramic && open > 0 && sink < 1;
      if (!leaf.visible) return open;
      leaf.geometry = paper[+portrait]!;
      uniforms.uAspect.value = aspect;
      uniforms.uProgress.value = p;
      uniforms.uDark.value = light === 'night' ? 1 : 0;
      const size = ceramic ? 1 : Math.min(1, .776 + Math.max(0, aspect - .8) * .52);
      const angle = Math.PI * .5 * settle(p, .453, .762);
      turn.set(-angle, -.315 * Math.sin(angle * 2), -.12 + .29 * settle(p, .517, .703) - sink * .17, 'YXZ');
      q.setFromEuler(turn);
      origin.set(0, ceramic ? 0 : -radius * .49 * size, 0).applyQuaternion(q);
      origin.y += MathUtils.lerp(ceramic ? 3.63 : 3.21, .07, settle(p, .604, .808));
      scale.setScalar(size);
      pose.compose(origin, q, scale);
      // The gilded frame slips back under the water as the painting unrolls.
      origin.y -= sink * 4.4;
      framePose.value.compose(origin, q, scale);

      // All inner ribs touch the same real pivot in space.
      if (ribs.visible) {
        const folds = portrait ? 18 : 24;
        ribs.count = folds - 1;
        for (let i = 1; i < folds; i++) {
          const t = i / folds;
          const a = (2 * t - 1) * arc;
          const length = radius * .447;
          start.set(Math.sin(a) * length, Math.cos(a) * length, -.06).applyMatrix4(framePose.value);
          direction.copy(start).sub(origin);
          rib.position.set((t - .5) * 6.48, 4.96 + sweep((t - .5) * 6.48), 0);
          rib.position.lerp(start.lerp(origin, .5), open);
          rib.scale.set(open * size, Math.max(.001, direction.length() * open), open * size);
          rib.quaternion.setFromUnitVectors(upward, direction.normalize());
          rib.updateMatrix();
          ribs.setMatrixAt(i - 1, rib.matrix);
        }
        ribs.instanceMatrix.needsUpdate = true;
      }
      return open;
    },
    dispose() {
      paper.forEach(g => g.dispose());
      silk.dispose();
      ribs.geometry.dispose();
      ribs.material.dispose();
      ribs.dispose();
    },
  };
}
