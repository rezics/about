import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, ShaderMaterial, type IUniform,
} from 'three';
import { ease } from './course';
import type { Sculpture } from './types';

/** The same bend is applied to the paper landscape resting on the pages.
 * Each signature curves up from the binding, then falls away at the cut. */
export const paperCurve = /* glsl */ `
  uniform float openBook;
  float crown(float x) {
    float u = abs(x) / 13.;
    return openBook * (1.28 * (1. - exp(-7.*u)) - .85*u*u + .34*u);
  }
`;

export function pageHeight(x: number, progress: number) {
  const u = Math.abs(x) / 13;
  return ease(.583, .695, progress) * (1.28 * (1 - Math.exp(-7 * u)) - .85 * u * u + .43 * u);
}

const vertex = /* glsl */ `
  attribute vec3 ink;
  attribute float leaf;
  varying vec3 vTint;
  varying vec2 vPaper;
  varying float vFace;
  ${paperCurve}
  void main() {
    vec3 p = position;
    if (leaf > 1.5) p.y += .014;
    float u = abs(p.x) / 13.;
    float curl = crown(p.x);
    float f = clamp(leaf, 0., 1.);
    // The outer signatures overhang the boards as the book opens.
    p.y += f * curl + openBook * (.57 - .48*f) * u;
    p.x += sign(p.x) * .33 * openBook * u * (1.-f);
    vTint = ink * (.78 + .22*f + .055*cos(leaf*137.));
    vPaper = position.xz;
    vFace = leaf;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vTint;
  varying vec2 vPaper;
  varying float vFace;
  uniform float openBook;
  uniform float drying;
  float line(float d, float halfWidth) {
    float aa = max(fwidth(d)*.56,.002);
    return 1. - smoothstep(halfWidth-aa, halfWidth+aa, abs(d));
  }
  float speck(vec2 p) {
    vec3 v = fract(p.xyx * vec3(.1031, .11369, .13787));
    v += dot(v,v.yzx+19.19);
    return fract((v.x+v.y)*v.z);
  }
  void main() {
    if (vFace < 1.5 && drying < 1.) discard;
    float fibre = speck(floor(gl_FragCoord.xy));
    vec3 color = vTint;
    if (vFace > 1.5) {
      vec2 p = vPaper;
      float x = abs(p.x);
      vec2 margin = vec2(13.1-x,8.15-abs(p.y));
      float edge = min(margin.x,margin.y);
      float core = 1. - smoothstep(.04,.67,x);
      float roll = sin(p.y*.86+p.x*.44) + .38*sin(p.x*1.8-p.y*.9);
      float u = p.x*.74 + sin(p.y*.6);
      float phase = p.y*10. + 1.4*roll + sin(2.1*u) + .16*sin(5.3*u);
      float wave = .5+.5*cos(phase);
      float jet = .5+.5*cos(.92*u+.31*p.y);
      float crest = line(1.-wave,.094) * jet * jet;
      float reef = .21+.26*cos(u*.32)+.24*cos(p.y*.47+1.)+.16*wave*jet;
      vec3 indigo = mix(vec3(.013,.102,.241), vec3(.068,.42,.467), clamp(reef,.0,1.));
      float streak = sin(p.y*26.)+.48*sin(p.y*47.);
      float moonPath = (p.x - .88 + p.y*.104) * (.83 + .19*cos(roll));
      float glint = exp(-abs(moonPath + .37*streak)*1.86);
      float glimmer = .6+.4*cos(phase*1.36);
      indigo += vec3(.05,.22,.27)*crest + vec3(.71,.48,.18)*glint*glimmer;
      indigo += vec3(.07,.14,.17) * pow(wave,5.) * (.38+.61*jet);
      vec2 center = (p - vec2(-.69,.54))*vec2(1.,.81);
      float rings = line(sin(length(center)*6.),.061) * (1.-smoothstep(.55,2.68,length(center)));
      indigo += vec3(.53,.49,.25)*rings;
      float gleam = line(cos(phase*1.88),.058) * smoothstep(.72,.94,cos(.47*p.x+.29*roll-p.y));
      indigo += vec3(.59,.39,.21)*gleam;
      vec3 brass = vec3(.997,.77,.376) * (.73+.26*fibre);
      float rule = max(line(edge-.6,.026), line(edge-.71,.013));
      color = mix(indigo,brass,rule);
      color = mix(color,vec3(.98,.884,.689),1.-smoothstep(.32,.35,edge));
      color = mix(color,brass,line(edge-.18,.036));
      color = mix(indigo,color,openBook);
      color *= (1.-.39*core*openBook);
      color += .11 * line(p.x,.034) * openBook;
    } else {
      float gap = smoothstep(.0, .98, abs(vPaper.x));
      color *= .55+.45*gap;
      color *= .93+.07*cos(vPaper.x*.91);
    }
    color += (fibre-.5)*.047;
    gl_FragColor = sRGBTransferEOTF(vec4(color,drying));
    #include <colorspace_fragment>
  }
`;

type Point = [number, number, number];

/** Bent sections have a top, a lower face, and a separate illuminated edge.
 * Build the binding and the page block as one indexed draw. */
function binding(compact: boolean) {
  const pos: number[] = [], ink: number[] = [], leaf: number[] = [], index: number[] = [];
  function quad(a: Point, b: Point, c: Point, d: Point, f: number, tone: number) {
    const base = leaf.length;
    pos.push(...a, ...b, ...c, ...d);
    for (let i = 0; i < 4; i++) {
      ink.push((tone >> 16) / 255, ((tone >> 8) & 255) / 255, (tone & 255) / 255);
      leaf.push(f);
    }
    index.push(base, base + 1, base + 2, base + 2, base + 3, base);
  }
  function section(f: number, height: number, thick: number, width: number, depth: number,
    top: number, side: number, face = false) {
    const steps = compact ? 20 : 32;
    const corner = (x: number, y: number, z: number): Point => [x, y + height, z * depth];
    for (let i = -steps; i < steps; i++) {
      const x = width * i / steps, x1 = width * (i + 1) / steps;
      quad(corner(x,0,-1),corner(x1,0,-1),corner(x1,0,1),corner(x,0,1),face ? 2 : f,top);
      for (const z of [-1,1]) {
        quad(corner(x,0,z),corner(x1,0,z),corner(x1,-thick,z),corner(x,-thick,z),f,side);
      }
      if (f < 0) quad(corner(x,-thick,-1),corner(x1,-thick,-1),corner(x1,-thick,1),corner(x,-thick,1),f,0x511627);
    }
    for (const x of [-width, width]) {
      quad(corner(x,0,-1),corner(x,0,1),corner(x,-thick,1),corner(x,-thick,-1),f,side);
    }
  }

  section(-1, -1.32, .255, 13.48, 8.53, 0xb52b22, 0xd13a22);
  section(-.9, -1.235, .082, 13.46, 8.50, 0x731a20, 0xffb84d);
  section(-.82, -1.152, .083, 13.44, 8.48, 0xeb5425, 0x8e1017);
  const pages = compact ? 7 : 12;
  for (let i = 1; i <= pages; ++i) {
    const f = i / pages;
    const shade = i % 3 === 1 ? 0xf5bf68 : i % 3 === 2 ? 0xfde3ad : 0xfff4d1;
    section(f, -1.13 * (1 - f) - .007, 1.087 / pages,
      13.1 + .043 * Math.sin(i * 3.8), 8.15 + .034 * Math.cos(i * 2.1), 0xffeec0, shade, i === pages);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geo.setAttribute('ink', new Float32BufferAttribute(ink, 3));
  geo.setAttribute('leaf', new Float32BufferAttribute(leaf, 1));
  geo.setIndex(index);
  return geo;
}

export function createBinding(pages: Group, compact: boolean, openBook: IUniform<number>): Sculpture {
  const body = binding(compact);
  const drying = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: { openBook, drying }, transparent: true, forceSinglePass: true, side: DoubleSide, vertexShader: vertex, fragmentShader: fragment,
  });
  const cover = new Mesh(body, material);
  cover.renderOrder = -3;
  cover.name = 'Sea-bound volume';
  cover.position.z = -22;
  pages.add(cover);
  return {
    update({ progress }) {
      openBook.value = ease(.583, .695, progress);
      drying.value = ease(.543, .587, progress);
      cover.visible = drying.value > 0;
    },
    dispose() {
      cover.removeFromParent();
      material.dispose();
      body.dispose();
    },
  };
}
