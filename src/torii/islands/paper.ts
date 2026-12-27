import {
  BufferGeometry, DataTexture, DoubleSide, Float32BufferAttribute, LinearFilter,
  LinearMipmapLinearFilter, Mesh, RepeatWrapping, ShaderMaterial, Uint8BufferAttribute,
} from 'three';

export type Point = [x: number, y: number, z: number];

export function shift([x, y, z]: Point, dx: number, dy: number, dz = 0): Point {
  return [x + dx, y + dy, z + dz];
}

export function along(a: Point, b: Point, t: number): Point {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

// All colours are sRGB printing inks. Interpolate in the same space as the illustration.
export function wash(a: number, b: number, t: number) {
  const u = 1 - t;
  return (((a >> 16) * u + (b >> 16) * t) << 16)
    + ((((a >> 8) & 255) * u + ((b >> 8) & 255) * t) << 8)
    + Math.floor((a & 255) * u + (b & 255) * t);
}

export function seeded(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0;
    return (seed >>> 0) / 4294967296;
  };
}

// Mipmaps keep the paper fibres from boiling during the crane shot.
function fibres() {
  const random = seeded(221);
  const side = 128;
  const pixels = new Uint8Array(side * side * 4);
  for (let i = 0; i < pixels.length; ++i) pixels[i] = 256 * random();
  const texture = new DataTexture(pixels, side, side);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const vertexShader = /* glsl */ `
  attribute vec3 ink;
  varying vec3 vInk;
  varying vec3 vCard;
  varying float vFoil;
  void main() {
    vCard = position;
    vInk = ink;
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    vFoil = dot(eye.xyz, vec3(-0.75, 0.38, -0.4));
    gl_Position = projectionMatrix * eye;
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D fibres;
  varying vec3 vInk;
  varying vec3 vCard;
  varying float vFoil;
  void main() {
    vec2 p = vCard.xy + vCard.z * vec2(.27, .45);
    vec4 fine = texture2D(fibres, p * 1.1) - .5;
    vec4 stain = texture2D(fibres, p * .038) - .5;
    vec4 dry = texture2D(fibres, p * vec2(.27, .029) + stain.xy * .003) - .5;
    float wash = .047 * fine.x + .035 * stain.y + .029 * dry.z;
    vec3 colour = vInk * (1. + wash * 1.5) + wash * .52;
    // Only warm gilded cuts catch the travelling reflection.
    float gilt = smoothstep(.08, .32, vInk.r - vInk.b) * smoothstep(.34, .68, vInk.g);
    float flash = .5 + .5 * cos(vFoil * 1.45 + stain.x * .28);
    colour += gilt * vec3(.17, .21, .25) * (flash * flash + fine.z * .62 - .38);
    gl_FragColor = sRGBTransferEOTF(vec4(clamp(colour, 0., 1.), 1.));
    #include <colorspace_fragment>
  }
`;

/** One indexed draw for the cut sheets, their ink, and the relief along the shore. */
export class Paper {
  private positions: number[] = [];
  private inks: number[] = [];
  private indices: number[] = [];

  constructor(readonly compact: boolean) {}

  private point(p: Point, colour: number) {
    this.positions.push(p[0], p[1], p[2]);
    this.inks.push(colour >> 16, (colour >> 8) & 255, colour & 255);
  }

  triangle(a: Point, b: Point, c: Point, ink: number, bInk = ink, cInk = ink) {
    const i = this.positions.length / 3;
    this.point(a, ink);
    this.point(b, bInk);
    this.point(c, cInk);
    this.indices.push(i, i + 1, i + 2);
  }

  quad(a: Point, b: Point, c: Point, d: Point, ink: number, bInk = ink, cInk = ink, dInk = ink) {
    const i = this.positions.length / 3;
    this.point(a, ink);
    this.point(b, bInk);
    this.point(c, cInk);
    this.point(d, dInk);
    this.indices.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }

  strip(n: number, pair: (i: number, put: (a: Point, b: Point, top: number, low: number) => void) => void) {
    let last = -1;
    const put = (a: Point, b: Point, top: number, low: number) => {
      const i = this.positions.length / 3;
      if (last >= 0) this.indices.push(last, last + 1, i, i, last + 1, i + 1);
      last = i;
      this.point(a, top);
      this.point(b, low);
    };
    for (let i = 0; i <= n; i++) pair(i, put);
  }

  mount() {
    const texture = fibres();
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('ink', new Uint8BufferAttribute(this.inks, 3, true));
    geometry.setIndex(this.indices);
    const material = new ShaderMaterial({
      side: DoubleSide, vertexShader, fragmentShader, uniforms: { fibres: { value: texture } },
    });
    const mesh = new Mesh(geometry, material);
    mesh.name = 'Island relief';
    return mesh;
  }
}
