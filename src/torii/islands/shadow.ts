import {
  type BufferGeometry, DataTexture, type Group, LinearFilter, LinearMipmapLinearFilter,
  Mesh, PlaneGeometry, RedFormat, ShaderMaterial,
} from 'three';
import { ease } from '../course';
import type { Sculpture } from '../types';

const width = 25;
const depth = 15.37;
const back = -29.65;

/** Bake only the edges that actually touch the page. A pinched dark line under
 * each cut opens out into a broader penumbra on the side away from the moon. */
function contacts(scenery: BufferGeometry) {
  const columns = 320, rows = 192;
  const pixels = new Uint8Array(columns * rows);
  // Stamp a shared falloff kernel along each contact line. A little extra
  // length on the near side suggests the diffused light behind the book.
  const kernel = new Uint8Array(17 * 25);
  for (let y = -8; y <= 16; ++y) {
    for (let x = -8; x <= 8; ++x) {
      const d = x * x + (y > 0 ? y * .54 : y) ** 2;
      kernel[(y + 8) * 17 + x + 8] = Math.max(0, (250 / (1 + .105 * d) - 30) * 1.12);
    }
  }
  const indices = scenery.index!;
  const position = scenery.getAttribute('position');
  function edge(a: number, b: number) {
    const x = (position.getX(a) / width + .5) * columns;
    const z = (position.getZ(a) - back) * rows / depth;
    const dx = (position.getX(b) - position.getX(a)) * columns / width;
    const dz = (position.getZ(b) - position.getZ(a)) * rows / depth;
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz)));
    for (let i = 0; i < n; ++i) {
      const u = Math.floor(x + i * dx / n) - 8, v = Math.floor(z + i * dz / n) - 8;
      const x0 = Math.max(0, u), x1 = Math.min(columns, u + 17);
      const z0 = Math.max(0, v), z1 = Math.min(rows, v + 25);
      for (let t = z0; t < z1; ++t) {
        let sample = (t - v) * 17 + x0 - u;
        for (let k = t * columns + x0, end = t * columns + x1; k < end; ++k) {
          pixels[k] = Math.max(pixels[k]!, kernel[sample++]!);
        }
      }
    }
  }
  for (let i = 0; i < indices.count; i += 3) {
    const a = indices.getX(i), b = indices.getX(i + 1), c = indices.getX(i + 2);
    if (position.getY(a) === 0 && position.getY(b) === 0) edge(a, b);
    if (position.getY(b) === 0 && position.getY(c) === 0) edge(b, c);
    if (position.getY(c) === 0 && position.getY(a) === 0) edge(c, a);
  }
  const texture = new DataTexture(pixels, columns, rows, RedFormat);
  texture.generateMipmaps = true;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

export function contactShadow(parent: Group, scenery: BufferGeometry): Sculpture {
  const texture = contacts(scenery);
  const geometry = new PlaneGeometry(width, depth, 96, 1);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, .028, back + depth / 2);
  const strength = { value: 0 }, lift = { value: 0 };
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { contact: { value: texture }, strength, lift },
    vertexShader: /* glsl */ `
      varying vec2 vPage;
      uniform float lift;
      void main() {
        vPage = vec2(uv.x, 1. - uv.y);
        vec3 p = position;
        // The top leaf rises slightly above the common crown toward the fore edge.
        p.y += lift * abs(p.x) / 13.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vPage;
      uniform sampler2D contact;
      uniform float strength;
      void main() {
        vec2 inset = min(vPage, 1. - vPage);
        float mask = smoothstep(.0, .015, min(inset.x, inset.y));
        float shade = texture2D(contact, vPage).r * mask * strength;
        gl_FragColor = vec4(.001, .003, .009, shade);
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new Mesh(geometry, material);
  mesh.renderOrder = -2;
  mesh.name = 'Cut edge shadows';
  parent.add(mesh);
  return {
    update({ progress }) {
      strength.value = .78 * ease(.573, .642, progress);
      lift.value = .09 * ease(.583, .695, progress);
      mesh.visible = strength.value > 0;
    },
    dispose() {
      parent.remove(mesh);
      geometry.dispose();
      texture.dispose();
      material.dispose();
    },
  };
}
