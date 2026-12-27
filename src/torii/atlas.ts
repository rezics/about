import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Mesh, ShaderMaterial, Vector4,
  type Scene, type Texture,
} from 'three';
import { endView, indexZ } from './camera';
import { prints } from './mosaic';
import type { Sculpture } from './types';

/** Separate UV islands keep the ink inside its print. Adjacent edges use
 * identical sheet coordinates, including along the ridges of the folds. */
function stock(tall: boolean) {
  const [cols, rows] = tall ? [12, 24] : [24, 16];
  const uv: number[] = [], ink: number[] = [], paper: number[] = [], indices: number[] = [];
  const dye = new Color();
  prints.forEach((print, i) => {
    const [x, y, w, h] = tall ? print.tall : print.wide;
    const across = w * 4, down = h * 4;
    dye.set(print.color);
    for (let j = 0; j <= down; j++) {
      for (let k = 0; k <= across; k++) {
        const n = ink.length / 3;
        const u = k / across, v = j / down;
        paper.push((x + u * w) / cols, (y + v * h) / rows, i);
        uv.push(u, v, w / cols, h / rows);
        ink.push(dye.r, dye.g, dye.b);
        if (k && j) indices.push(n, n - across - 2, n - 1, n, n - across - 1, n - across - 2);
      }
    }
  });
  const body = new BufferGeometry();
  body.setAttribute('position', new Float32BufferAttribute(paper, 3));
  body.setAttribute('field', new Float32BufferAttribute(uv, 4));
  body.setAttribute('dye', new Float32BufferAttribute(ink, 3));
  body.setIndex(indices);
  return body;
}

const vertexShader = /* glsl */ `
  attribute vec4 field;
  attribute vec3 dye;
  uniform float scroll, ratio;
  uniform vec4 attention;
  varying vec3 vTint;
  varying vec3 vPage;
  varying vec4 vFrame;
  varying vec3 vSpace;
  varying float vHover;

  float fold(float r) { return 1. - abs(2.*fract(r) - 1.); }
  void main() {
    vec2 uv = position.xy;
    vTint = dye;
    vPage = position;
    vFrame = field;
    float focus = attention.w * (1. - step(.5, abs(position.z - attention.x)));
    vHover = focus;

    float p = smoothstep(.691,.963,scroll);
    float broad = smoothstep(.735,.934,scroll);
    float vertical = smoothstep(.699,.937,scroll);
    float length = 10.*mix(.09,1.,vertical);
    float width = 10.*ratio*mix(min(.51,.56/ratio),1.,broad);
    float theta = 1.22*(1.-p);
    float h = (.5-uv.y) * length;
    float w = (uv.x-.5) * width;
    float x = w + h*.12*(1.-broad);
    float y = cos(theta)*h - w*.09*(1.-p);
    float z = -sin(theta)*h;
    // A continuous accordion expands out of the spine. The long folds
    // release in a wave from left to right as the sheet comes upright.
    float unlock = smoothstep(.698,.796,scroll);
    float settle = smoothstep(.817,.933 + .036*uv.x,scroll);
    float pleat = (ratio >= 1.) ? fold(uv.x*3.) : fold(uv.y*3.);
    float bend = sin(uv.x*4.9+scroll*8.)*sin(uv.y*2.4+scroll*11.);
    z -= (1.-settle)*unlock*(1.89*pleat + .42*bend + .46);
    y += .29*bend*unlock*(1.-settle);
    x -= sin(uv.y*3.14) * .55 * unlock * (1.-settle);

    vec3 destination = vec3(x,
      y + mix(3.86, ${endView.y}, p),
      z + mix(-23.42, ${indexZ}, smoothstep(.695,.861,scroll)));
    // A shallow bow in the selected piece, with fixed boundaries, keeps
    // adjacent links edge to edge even under perspective.
    vec2 local = field.xy*2.-1.;
    float swell = (1.-local.x*local.x)*(1.-local.y*local.y);
    destination.z += .185 * swell * focus;
    vSpace = destination;
    gl_Position = projectionMatrix * viewMatrix * vec4(destination,1.);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D picture;
  uniform vec4 attention;
  uniform float scroll;
  varying vec3 vTint;
  varying vec3 vPage;
  varying vec4 vFrame;
  varying vec3 vSpace;
  varying float vHover;

  void main() {
    vec2 local = vFrame.xy;
    vec2 size = vFrame.zw;
    vec2 origin = vPage.xy - local*size;
    vec2 p = local - .5;
    p *= 1.-.052*vHover;
    if (vPage.z > 4.5) {
      float a = vHover*.16;
      p = mat2(cos(a),-sin(a),sin(a),cos(a)) * p;
    }
    p -= vHover*attention.yz*.012;
    vec2 samplePos = origin + (.5+p)*size;
    vec2 guard = .87/vec2(textureSize(picture,0));
    samplePos = clamp(samplePos,origin+guard,origin+size-guard);
    vec4 graphic = texture2D(picture,vec2(samplePos.x,1.-samplePos.y));
    vec3 dye = vTint;
    if (vPage.z < .5) {
      vec2 underneath = (local - vec2(.5,.578)) * vec2(2.71,14.);
      float shadow = exp(-dot(underneath,underneath));
      dye *= 1.-.24*shadow*smoothstep(.874,.97,scroll);
    }
    if (vPage.z == 4.) dye *= mix(vec3(1.),vec3(.907,.78,.85),smoothstep(.71,1.,local.y));
    vec3 ink = mix(dye,graphic.rgb,graphic.a);
    float grain = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
    vec3 n = normalize(cross(dFdx(vSpace),dFdy(vSpace)));
    float shade = clamp(dot(n,normalize(vec3(-.47,.65,1.))),.0,1.);
    float crease = 1.-smoothstep(.88,.968,scroll);
    float shadow = (.47+.63*shade);
    vec3 printColor = ink*mix(1.,shadow,crease);
    printColor += vec3(.084,.051,.023)*pow(shade,8.)*crease;
    printColor *= 1. + vHover*.034 + .047*grain;
    gl_FragColor = vec4(printColor,1.);
    #include <colorspace_fragment>
  }
`;

/** The end pose is a 10-unit sheet exactly spanning the camera frustum. */
export function createAtlas(scene: Scene, picture: Texture): Sculpture {
  const uniforms = {
    picture: { value: picture }, scroll: { value: 0 }, ratio: { value: 1 },
    attention: { value: new Vector4(-1,0,0,0) },
  };
  const surface = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, side: DoubleSide });
  let portrait = false;
  const spread = new Mesh(stock(portrait), surface);
  spread.name = 'Fold-out index';
  spread.frustumCulled = false;
  scene.add(spread);
  return {
    update({ progress, width, height, focus }) {
      spread.visible = progress > .69;
      if (!spread.visible) return;
      if (portrait !== (width < height)) {
        portrait = width < height;
        spread.geometry.dispose();
        spread.geometry = stock(portrait);
      }
      uniforms.ratio.value = width / height;
      uniforms.scroll.value = progress;
      uniforms.attention.value.set(focus?.index ?? -1, focus?.x ?? 0, focus?.y ?? 0, focus?.amount ?? 0);
    },
    dispose() {
      scene.remove(spread);
      surface.dispose();
      spread.geometry.dispose();
    },
  };
}
