import {
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Mesh,
  ShaderMaterial,
  ShapeUtils,
  Vector2,
  type Group,
  type IUniform,
  type Texture,
} from 'three';
import { train, type XYZ } from './layout';
import type { Point, Print } from './print';

type Depth = number | ((x: number, y: number) => number);
export type Clock = { open: IUniform<number>; time: IUniform<number>; grain: IUniform<Texture> };
const pitch = 0.48;
const finish = { PLAIN: 0, BINDING: 1, SPREAD: 2, STEAM: 3, STARLIGHT: 4 };

const vertex = /* glsl */ `
  uniform float open;
  uniform float time;
  uniform int effect;
  attribute vec4 ink;
  attribute float hinge;
  varying vec4 tint;
  varying vec2 coord;
  varying vec3 paper;
  varying vec3 surface;
  varying float value;

  float pageBend(float x, float z, float h, float leaf, float c) {
    float fan = sin(3.141593 * smoothstep(.07,.85,open));
    float bow = (.96-.14*leaf) * leaf * fan * c * (.73+.075*z) * (sin(.633*x)+.08*x);
    return min(h,0.) + max(h,0.)*c*c + bow;
  }

  vec3 support(float x, float c) {
    float page = -.097+.419*(1.-exp(-2.3*x))-.058*x+.28*pow(x/4.75,6.);
    float h = pageBend(x,1.91,page,1.,c);
    return vec3(max(0.,h),h,page);
  }

  void fold(inout vec3 p) {
    float side = sign(hinge);
    float leaf = side == 0. ? 1. : abs(hinge) - 1.;
    float angle = 1.31 * (1. - smoothstep(.025 + .19*leaf, .63 + .155*leaf, open));
    float c = cos(angle), s = sin(angle);
    float x = abs(p.x);
    if (abs(hinge) >= 3.) {
      float flex = side * (abs(hinge)-3.) * 1.31 * (1. - smoothstep(.025,.63,open));
      p.xy = mat2(cos(flex),sin(flex),-sin(flex),cos(flex))*p.xy;
    } else if (side != 0.) {
      // A raised leaf pulls its outside corners along a little after the spine.
      float height = pageBend(x,p.z,p.y,leaf,c);
      p.x = p.x*c - side*height*s;
      p.y = height*c + x*s;
      value = .94 + .06*c + side*.095*s;
    } else {
      // Parallel folds stack towards the reader. The rear edge of each tab
      // draws back into its slot as both facing pages settle on the table.
      float turn = 1.564 * (1. - smoothstep(.43,.978,open));
      float rise = cos(turn);
      float slide = sin(turn);
      float lay = .076 + .046 * (p.z + 2.5);
      // A linear map within each strip preserves the actual paper thickness
      // even when its triangulated front and back use different diagonals.
      float stepX = ${pitch};
      float band = floor(x/stepX)*stepX;
      vec3 height = mix(support(band,c),support(band+stepX,c),fract(x/stepX));
      p.z = p.z*rise + (2.12-p.y)*slide - (.65*p.z+.26)*slide*rise;
      p.x = p.x*c - sign(p.x)*height.x*s;
      p.y = x*s + (height.y + (p.y-height.z)*rise + lay*(1.-rise))*c;
      value = .8 + .2*rise;
    }
  }
  void main() {
    vec3 p = position;
    tint = ink;
    coord = uv;
    paper = p;
    value = 1.;
    if (open < .978) fold(p);
    if (effect == ${finish.STEAM}) {
      float tail = (${train.coupling + train.chimney}-position.x)/4.8*smoothstep(.5,.978,open);
      p.x += .035*tail*sin(.55*time);
      p.y += .068*tail*sin(.73*time);
    }
    surface = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  }
`;

const fragment = /* glsl */ `
  varying vec4 tint;
  varying vec2 coord;
  varying vec3 paper;
  varying vec3 surface;
  varying float value;
  uniform float time;
  uniform float open;
  uniform int effect;
  uniform sampler2D grain;
  uniform sampler2D impression;
  float fleck(vec2 p) {
    vec3 v = fract(p.xyx * vec3(.1031, .11369, .13787));
    v += dot(v,v.yzx+19.19);
    return fract((v.x+v.y)*v.z);
  }
  // Integrate the narrow dark line between signatures over the pixel footprint.
  // A distant book can show many sheets per pixel, particularly on a phone.
  float signatures(float z) {
    return .16*floor(z) + min(.16,fract(z));
  }
  float foilRule(float d, float halfWidth) {
    float width = max(.0001,fwidth(d));
    return clamp(.5+(d+halfWidth)/width,0.,1.)-clamp(.5+(d-halfWidth)/width,0.,1.);
  }
  void main() {
    vec3 pigment = tint.rgb;
    vec3 normal = normalize(cross(dFdx(surface),dFdy(surface)));
    float light = dot(normal,vec3(-.529,.726,.43));
    vec2 stockCoord = paper.xy + paper.z*vec2(.143,.91);
    vec2 fibre = texture2D(grain,stockCoord*.635).rg-.5;
    float tooth = .084*fibre.r + .026*(fleck(floor(gl_FragCoord.xy))-.5);
    if (tint.a > .5 && effect != ${finish.BINDING}) {
      vec4 paint = texture2D(impression,coord);
      if (effect == ${finish.SPREAD}) {
        float contact = (1.-paint.a)*smoothstep(.48,.838,open);
        paint.rgb = mix(paint.rgb,vec3(.009,.046,.142),contact);
      }
      pigment *= paint.rgb;
    }
    if (effect == ${finish.SPREAD}) {
      float x = abs(paper.x);
      if(gl_FrontFacing != (paper.x>0.)) pigment = vec3(.96,.862,.71);
      float seam = 1.-smoothstep(.0,.54,x);
      pigment *= (.79+.315*light) * (1.-.48*seam);
      pigment += vec3(.18,.14,.084) * exp(-abs(x-.045)*43.);
      pigment *= 1. - .15 * (1. - smoothstep(1.14,3.16,paper.z))*(1. - smoothstep(3.79,4.63,x))*open;
    } else if (effect == ${finish.BINDING}) {
      if (tint.a > .5) {
        float width = max(.0001,fwidth(coord.x));
        float gap = (signatures(coord.x+.5*width)-signatures(coord.x-.5*width))/width;
        pigment *= 1.-gap*vec3(.36,.42,.46);
      }
      float sheen = .5 + .5*sin(5.*paper.x + 1.27*paper.z);
      float x = abs(paper.x);
      float inset = smoothstep(2.18,3.,abs(paper.z)) + smoothstep(3.96,4.75,x);
      float flutter = sin(3.141593*smoothstep(.014,.837,open));
      float shade = (.745+.31*light) * (.955+.045*sheen);
      shade *= 1.-.44*flutter*(1.-clamp(.75*inset+.09*x,0.,1.));
      if (paper.y < -.56 && x > .415) {
        float d = min(min(x-.408,4.985-x),3.09-abs(paper.z));
        float foil = max(foilRule(d-.05,.011),foilRule(paper.y+.619,.009));
        if (paper.y < -.72) {
          foil = max(foilRule(d-.17,.009),foilRule(d-.232,.009));
          pigment = vec3(.67,.105,.105);
          shade = .89+.12*light+.07*sin(paper.z*.73+1.2);
        }
        pigment = mix(pigment,vec3(1.,.793,.394),foil);
      }
      pigment *= shade;
      if (tint.g < .39) tooth += .145*fibre.g;
    } else {
      vec3 shadow = vec3(.39,.49,.685);
      float shade = .852+.316*light;
      float low = 1.-smoothstep(.095,.52,paper.y);
      pigment *= mix(vec3(shade),shadow,low*.84);
      pigment *= 1.-.35*(1.-smoothstep(.16,1.,abs(paper.x)))*(1.-open);
    }
    if (effect == ${finish.STARLIGHT}) {
      float shimmer = .5 + .5*cos(1.32*time + 2.*paper.x);
      pigment *= .93 + .14*shimmer;
    }
    pigment *= value;
    pigment += tooth;
    gl_FragColor = sRGBTransferEOTF(vec4(pigment,1.));
    #include <colorspace_fragment>
  }
`;

/** One draw for a stock of equally printed parts. Cut faces and their exposed
 * paper cores share a mesh, so the edge stays attached all the way through the fold. */
export class Stock {
  private readonly positions: number[] = [];
  private readonly colors: number[] = [];
  private readonly hinges: number[] = [];
  private readonly uv: number[] = [];
  private readonly indices: number[] = [];

  constructor(
    readonly print?: Print,
    private readonly place?: (x: number, y: number, z: number) => XYZ,
  ) {}

  point([x, y, z]: XYZ, color: number, gain = 1, uv?: Point, hinge = 0) {
    const index = this.hinges.length;
    if (this.place) this.positions.push(...this.place(x, y, z));
    else this.positions.push(x, y, z);
    this.colors.push(
      ((color >> 16) * gain) / 255,
      (((color >> 8) & 255) * gain) / 255,
      ((color & 255) * gain) / 255,
      uv ? 1 : 0,
    );
    this.hinges.push(hinge);
    this.uv.push(uv?.[0] ?? 0, uv?.[1] ?? 0);
    return index;
  }

  triangle(a: number, b: number, c: number) {
    // Continue the crease across every long rail, roof and steam curl. Also
    // split at regular intervals so the laid-down card follows the curved page.
    const x = this.positions[3 * a]!,
      y = this.positions[3 * b]!,
      z = this.positions[3 * c]!;
    const first = Math.floor((Math.min(x, y, z) + 1e-6) / pitch) + 1;
    const end = Math.ceil((Math.max(x, y, z) - 1e-6) / pitch);
    if (this.hinges[a] || first >= end) {
      this.indices.push(a, b, c);
      return;
    }
    let remaining = [a, b, c];
    for (let i = first; i < end; i++) {
      const line = i * pitch;
      const before: number[] = [],
        after: number[] = [];
      let from = remaining[remaining.length - 1]!;
      for (const to of remaining) {
        const u = this.positions[3 * from]! - line,
          v = this.positions[3 * to]! - line;
        if (u * v < 0) {
          const intersection = this.crease(from, to, line);
          before.push(intersection);
          after.push(intersection);
        }
        if (v <= 0) before.push(to);
        if (v >= 0) after.push(to);
        from = to;
      }
      this.fan(before);
      remaining = after;
    }
    this.fan(remaining);
  }

  private fan(vertices: number[]) {
    for (let i = 1; i < vertices.length - 1; i++) {
      this.indices.push(vertices[0]!, vertices[i]!, vertices[i + 1]!);
    }
  }

  private crease(a: number, b: number, line: number) {
    const x = this.positions[3 * a]!;
    const t = (x - line) / (x - this.positions[3 * b]!);
    const interpolate = (values: number[], width: number) => {
      for (let i = 0; i < width; i++) {
        values.push(values[a * width + i]! * (1 - t) + values[b * width + i]! * t);
      }
    };
    interpolate(this.positions, 3);
    this.positions[this.positions.length - 3] = line;
    interpolate(this.colors, 4);
    interpolate(this.uv, 2);
    return this.hinges.push(0) - 1;
  }

  join(a: number, b: number, c: number, d: number) {
    this.triangle(a, b, c);
    this.triangle(c, d, a);
  }

  quad(a: XYZ, b: XYZ, c: XYZ, d: XYZ, color: number, gain = 1, hinge = 0) {
    this.join(
      this.point(a, color, gain, undefined, hinge),
      this.point(b, color, gain, undefined, hinge),
      this.point(c, color, gain, undefined, hinge),
      this.point(d, color, gain, undefined, hinge),
    );
  }

  /** Printed sheets have one double-sided face and the exposed paper edge.
   * Only solid parts need a separate back. Very close parallel faces can
   * compete for one depth value on portrait cameras while the book is closed. */
  cut(
    contour: Point[],
    z: Depth,
    depth: number,
    face: number,
    edge: number,
    printed: boolean | ((x: number, y: number) => Point) = false,
  ) {
    const front: number[] = [],
      back: number[] = [];
    const vertices = contour.map(([x, y]) => {
      const at = typeof z === 'number' ? z : z(x, y);
      const uv = typeof printed === 'function' ? printed(x, y) : printed ? this.print?.uv(x, y) : undefined;
      front.push(this.point([x, y, at], face, 1, uv));
      if (!printed) back.push(this.point([x, y, at - depth], edge, 0.65));
      return new Vector2(x, y);
    });
    for (const tri of ShapeUtils.triangulateShape(vertices, [])) {
      const a = tri[0]!,
        b = tri[1]!,
        c = tri[2]!;
      this.triangle(front[a]!, front[b]!, front[c]!);
      if (!printed) this.triangle(back[c]!, back[b]!, back[a]!);
    }
    const orientation = ShapeUtils.isClockWise(vertices) ? 1 : -1;
    for (let i = 0, j = contour.length - 1; i < contour.length; j = i++) {
      const [x, y] = contour[j]!,
        [u, v] = contour[i]!;
      const start = typeof z === 'number' ? z : z(x, y);
      const end = typeof z === 'number' ? z : z(u, v);
      const light = (orientation * (u - x + 0.52 * (v - y))) / (Math.hypot(u - x, v - y) || 1);
      this.quad([x, y, start], [u, v, end], [u, v, end - depth], [x, y, start - depth], edge, 0.76 + 0.23 * light);
    }
  }

  mount(root: Group, clock: Clock, name: string, effect: keyof typeof finish = 'PLAIN') {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('uv', new Float32BufferAttribute(this.uv, 2));
    geometry.setAttribute('ink', new Float32BufferAttribute(this.colors, 4));
    geometry.setAttribute('hinge', new Float32BufferAttribute(this.hinges, 1));
    geometry.setIndex(this.indices);
    const texture = this.print?.texture;
    const material = new ShaderMaterial({
      side: DoubleSide,
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms: { ...clock, effect: { value: finish[effect] }, impression: { value: texture ?? clock.grain.value } },
    });
    const mesh = new Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.name = name;
    root.add(mesh);
    return () => {
      root.remove(mesh);
      geometry.dispose();
      material.dispose();
      texture?.dispose();
    };
  }
}
