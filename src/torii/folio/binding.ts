import { Mesh, PlaneGeometry, ShaderMaterial, type Group } from 'three';
import { endpapers } from './lake';
import type { XYZ } from './layout';
import { Stock, type Clock } from './paper';

function crown(x: number) {
  return -0.13 + 0.419 * (1 - Math.exp(-x * 2.3)) - 0.058 * x;
}

function boards(stock: Stock, side: number) {
  const layers = [
    [-0.567, 4.988, 3.094, 0x841d16],
    [-0.584, 5.009, 3.116, 0xf0502c],
    [-0.619, 5.015, 3.118, 0xbd2719],
    [-0.693, 5.014, 3.117, 0xab211b],
    [-0.721, 5.009, 3.113, 0x701517],
    [-0.73, 4.983, 3.09, 0x561520],
  ] as const;
  const point = (x: number, y: number, z: number): XYZ => [side * x, y, z];
  for (let i = 0; i < layers.length; ++i) {
    const [y, x, z, ink] = layers[i]!;
    const reach = i ? 0 : 0.12;
    if (i === 0 || i === layers.length - 1) {
      stock.quad(point(reach, y, -z), point(x, y, -z), point(x, y, z), point(reach, y, z), ink, 1, side);
      if (i === 0) continue;
    }
    const [v, u, w] = layers[i - 1]!;
    for (const k of [-1, 1]) {
      stock.quad(point(0.15, v, k * w), point(u, v, k * w), point(x, y, k * z), point(0.15, y, k * z), ink, 1, side);
    }
    stock.quad(point(u, v, -w), point(u, v, w), point(x, y, z), point(x, y, -z), ink, 0.79, side);
  }
  // Rounded spine and foil bands. Its middle stays down while the boards rise.
  for (let i = 0; i < 12; ++i) {
    function arc(index: number, y: number, z: number, color: number, value = 1) {
      const t = index / 12;
      return stock.point([side * 0.37 * t, y + 0.118 * t * t, z], color, value, undefined, side * (3 + t));
    }
    const a = i,
      b = i + 1;
    stock.join(
      arc(a, -0.814, -3.12, 0x7b1819),
      arc(b, -0.814, -3.12, 0x8e1d20),
      arc(b, -0.814, 3.12, 0x8e1d20),
      arc(a, -0.814, 3.12, 0x7b1819),
    );
    for (const k of [-1, 1]) {
      const bands = [
        [-0.814, -0.785, 0x8a1a19],
        [-0.785, -0.748, 0xd72a19],
        [-0.748, -0.726, 0xffcf69],
        [-0.726, -0.65, 0xb8211b],
        [-0.65, -0.62, 0xfa5735],
        [-0.62, -0.495, 0x51141c],
      ] as const;
      for (const [y, v, color] of bands) {
        const z = k * 3.121;
        stock.join(arc(a, y, z, color), arc(b, y, z, color), arc(b, v, z, color), arc(a, v, z, color));
      }
      for (const distance of [2.39, 2.49, 2.88]) {
        const z = k * distance;
        stock.join(
          arc(a, -0.82, z, 0xe8ae4e),
          arc(b, -0.82, z, 0xe8ae4e),
          arc(b, -0.82, z + 0.042, 0xe8ae4e),
          arc(a, -0.82, z + 0.042, 0xe8ae4e),
        );
      }
    }
  }
}

function signatures(stock: Stock, side: number, compact: boolean) {
  const count = compact ? 12 : 16,
    steps = compact ? 18 : 26;
  const height = (x: number, fraction: number) => -0.556 + fraction * (0.47 + crown(x));
  const width = (i: number) => 4.867 - (0.06 * i) / count + 0.019 * Math.sin(i * 4.21);
  const depth = (i: number) => 2.941 + 0.005 * Math.sin(i * 8.01);
  for (let i = 0; i < count; i++) {
    const tint = [0xe6c48c, 0xffe8b7, 0xf2d69b, 0xffe4ae, 0xf7dfad][i % 5]!;
    const w = width(i),
      z = depth(i);
    const layer = (x: number, f: number, length: number, gain: number, edge = true) => {
      const valley = 0.68 + 0.32 * Math.min(1, x * 2);
      return stock.point(
        [side * x, height(x, (i + f) / count), length],
        tint,
        gain * valley * (0.77 + (0.23 * i) / count) * (0.955 + 0.043 * Math.cos(0.86 * x - 1.84)),
        edge ? [i + f, 0] : undefined,
        side,
      );
    };
    for (const k of [-1, 1]) {
      let previous = -1;
      for (let j = 0; j <= steps; j++) {
        const x = (w * j) / steps;
        const p = layer(x, 0, k * z, 1);
        layer(x, 1, k * z, 1.07);
        if (j) stock.join(previous, previous + 1, p + 1, p);
        previous = p;
      }
    }
    stock.join(layer(w, 0, -z, 0.76), layer(w, 1, -z, 0.84), layer(w, 1, z, 0.86), layer(w, 0, z, 0.76));
    // Fill each little overhang where the knife has left a projecting sheet.
    for (const k of [-1, 1]) {
      for (let j = 0; j < steps; j++) {
        const x = (w * j) / steps,
          u = (w * (j + 1)) / steps;
        const inset = i === count - 1 ? 0 : 0.99 * k * z;
        stock.join(
          layer(x, 1, k * z, 1, false),
          layer(u, 1, k * z, 1, false),
          layer(u, 1, inset, 1, false),
          layer(x, 1, inset, 1, false),
        );
      }
    }
    stock.join(
      layer(w, 1, -z, 1, false),
      layer(w, 1, z, 1, false),
      layer(w - 0.1, 1, z, 1, false),
      layer(w - 0.1, 1, -z, 1, false),
    );
  }
}

/** Three loose sheets and the illustrated spread. Their curves flatten at the
 * sewn edge, then each leaf takes a slightly different path around the corner. */
function leaf(stock: Stock, side: number, order: number, compact: boolean) {
  const across = compact ? 23 : 35,
    along = compact ? 8 : 14;
  const hinge = side * (1 + (order + 1) / 4);
  const top = order === 3;
  const corner = (u: number, v: number, drop: number): XYZ => {
    const x = u * (4.81 - 0.02 * order),
      z = v * (2.957 - 0.008 * order);
    const curl = u ** 6 * (0.055 + 0.14 * v * v + 0.062 * side * v + 0.036 * Math.sin(z * 1.53 + side));
    const h = crown(x) - 0.051 + order * 0.028 + curl * ((order + 1) / 3.32);
    return [side * x, h - drop, z];
  };
  const previous: number[] = [];
  for (let j = 0; j <= along; j++) {
    const v = (2 * j) / along - 1;
    let left = 0;
    for (let i = 0; i <= across; i++) {
      const u = i / across;
      const p = corner(u, v, 0);
      const gain = (top ? 1 : 0.88 + 0.056 * order) * (0.91 + 0.09 * Math.cos(u * 3 - 1.2));
      const index = stock.point(
        p,
        top ? 0xffffff : 0xffebc2,
        gain,
        top ? stock.print?.uv(p[0], -p[2]) : undefined,
        hinge,
      );
      if (j && i) stock.join(previous[i - 1]!, left, index, previous[i]!);
      if (i) previous[i - 1] = left;
      left = index;
      if (i === across) previous[i] = index;
    }
  }
  const trim = (u: number, v: number, a: number, b: number, color: number) => {
    stock.quad(corner(u, v, 0), corner(a, b, 0), corner(a, b, 0.021), corner(u, v, 0.021), color, 1, hinge);
  };
  for (let i = 0; i < across; i++) {
    for (const k of [-1, 1]) trim(i / across, k, (i + 1) / across, k, top ? 0xf6d696 : 0xd9b984);
  }
  for (let i = 0; i < along; i++) trim(1, (2 * i) / along - 1, 1, (2 * (i + 1)) / along - 1, 0xc39a65);
}

function ribbon(stock: Stock) {
  const contour: XYZ[] = [
    [0.04, 0.025, 2.39],
    [0.03, 0.026, 2.72],
    [0.01, -0.008, 2.96],
    [0.008, -0.068, 3.04],
    [0.025, -0.41, 3.13],
    [0.083, -0.685, 3.24],
    [0.145, -0.764, 3.43],
    [0.264, -0.777, 3.69],
  ];
  const widths = [-1, -0.84, -0.73, 0, 0.73, 0.84, 1];
  for (let i = 1; i < contour.length; i++) {
    function point(at: number, f: number): XYZ {
      const [x, y, z] = contour[at]!;
      const split = at === contour.length - 1 ? 0.165 * (1 - Math.abs(f)) : 0;
      return [x + f * 0.133, y + 0.017 * (1 - f * f), z - split - 0.027 * f];
    }
    const shade = [0.82, 0.96, 1.08, 0.92, 0.72, 0.81, 0.93, 0.88][i]!;
    for (let j = 1; j < widths.length; j++) {
      const a = widths[j - 1]!,
        b = widths[j]!;
      stock.quad(
        point(i - 1, a),
        point(i - 1, b),
        point(i, b),
        point(i, a),
        j === 2 || j === 5 ? 0xf8bc57 : 0xdb291f,
        shade,
        3,
      );
    }
  }
}

function grounding(group: Group, clock: Clock) {
  const mat = new ShaderMaterial({
    uniforms: clock,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 xy;
      void main() {
        xy = position.xy;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 xy;
      uniform float open;
      float dist(vec2 p, float w, float blur) {
        vec2 d = abs(p) - vec2(w,3.13) + blur;
        return min(max(d.x,d.y),0.) + length(max(d,vec2(0.))) - blur;
      }
      void main() {
        float angle = 1.31 * (1.-smoothstep(.025,.63,open));
        float width = 5.01*cos(angle)+.68*sin(angle);
        float air = sin(angle);
        float contact = (1.-smoothstep(-.11,.31+air,dist(xy,width,.13))) *
          (1.-smoothstep(.04,1.7,abs(xy.x)*air));
        float shadow = 1.-smoothstep(-.93,1.24+air,dist(xy-vec2(.36,-.21),width,.47));
        float soft = 1.-smoothstep(-1.5,2.,dist(xy-vec2(.61,-.16),width,.7));
        gl_FragColor = vec4(.028,.012,.015,.37*contact+.205*shadow+.106*soft);
        #include <colorspace_fragment>
      }
    `,
  });
  const pad = new Mesh(new PlaneGeometry(17, 12), mat);
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = -0.829;
  pad.name = 'Window light';
  group.add(pad);
  return () => {
    group.remove(pad);
    pad.geometry.dispose();
    mat.dispose();
  };
}

export function bind(group: Group, clock: Clock, compact: boolean) {
  const book = new Stock(),
    pages = new Stock(endpapers(compact));
  for (const side of [-1, 1]) {
    boards(book, side);
    signatures(book, side, compact);
    for (let i = 0; i < 4; i++) leaf(i === 3 ? pages : book, side, i, compact);
  }
  ribbon(book);
  return [
    grounding(group, clock),
    book.mount(group, clock, 'Cloth, foil, gathered sheets and silk marker', 'BINDING'),
    pages.mount(group, clock, 'Printed river', 'SPREAD'),
  ];
}
