import { BufferAttribute, BufferGeometry, Points, ShaderMaterial, type Scene } from 'three';
import { shared, type TypeUniforms } from './characters';
import type { Sculpture } from './types';

// Two samplings of the same waves. The lines of small type are sparse
// enough to read at the rail, the much finer beads pick up the crests.
function rows(across: number, deep: number) {
  const count = across * deep;
  const buffer = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / across);
    buffer[i * 3] = ((i % across) + 0.5 + Math.sin(row * 166) * 0.4) / across - 0.5;
    buffer[i * 3 + 1] = (row + 0.5) / deep;
    buffer[i * 3 + 2] = ((Math.imul(i + 189, 1597334677) >>> 0) % 65536) / 65536;
  }
  return new BufferGeometry().setAttribute('position', new BufferAttribute(buffer, 3));
}

const vertexShader = /* glsl */ `
  ${shared}
  uniform float big, columns;
  varying vec4 ink;
  varying float code;
  varying float flare;
  varying float form;
  varying float skew;
  void main() {
    float aspect = windowSize.x/windowSize.y;
    float row = position.y;
    float rowIndex = floor(row*98.);
    float line = big*step(mod(rowIndex,7.),.1)*(1.-smoothstep(.125,.183,progress));
    float seed = hash21(position.xy);
    float dice = hash21(position.yx+.834);

    float run = row*row;
    float depth = 2.9 + 10.8*row + 46.*run*run;
    float lens = projectionMatrix[1][1];
    float u = position.x*1.22;
    vec2 right = normalize(vec2(viewMatrix[0][0],viewMatrix[2][0]));
    vec2 front = vec2(right.y,-right.x);
    float drift = .0065*sin(clock*.39+row*34.) +.012*cos(row*16.+clock*.23);
    float t = clock*.108;
    vec2 xz = cameraPosition.xz + depth*(front + right*(u+drift)*aspect*2./lens);
    xz += (vec2(seed,dice)-.5)*.048*(1.-line);
    vec2 p = xz + vec2(.057,-.101)*clock;
    float y = swell(p);
    float slope = (swell(p+.06*right)-y)*16.6667;
    float ridge = smoothstep(-.04,.372,y);
    float dist = length(abs(xz)-vec2(2.285,1.16));
    dist = min(dist,length(abs(xz)-vec2(2.3,0.)));
    float rings = cos(dist*10.-clock*1.7);
    float glow = smoothstep(-.3,1.,rings) * exp(-max(0.,dist-.23)*1.54);
    y += glow*.088;
    // Deflections use a ray-relative touch point and decay at the horizon.
    vec3 world = vec3(xz.x,y,xz.y);
    vec4 clip = projectionMatrix*viewMatrix*vec4(world,1.);
    vec2 v = clip.xy/max(.001,clip.w);
    vec2 delta = (v-pointer.xy)*vec2(aspect,1.);
    float lengthTo = length(delta);
    float beat = pointer.z * exp(-lengthTo*5.);
    y += beat*.26*cos(lengthTo*36.-clock*4.);
    float foam = smoothstep(.84,1.,seed);
    float lift = pow(dice,14.) * foam;
    float wisp = (1.-big)*lift*(1.1+sin(seed*62.+clock*.94));
    y += wisp;
    world.y = y;
    clip = projectionMatrix*viewMatrix*vec4(world,1.);
    vec2 uv = clip.xy/clip.w;
    // Pull the scattered sea into parallel runs of letterpress. Their
    // registration tightens as they flatten into the new page.
    float leaf = smoothstep(.126,.215,progress + .021*(row-.45));
    float book = smoothstep(.238,.306,progress + .017*sin(position.x*5.3+row*2.3));
    float fly = leaf*(1.-leaf)*4.;
    float pitch = max(3.,ceil(5.53/aspect));
    float column = floor((position.x+.5)*columns);
    float inset = fract(floor(column/pitch)*.5882)*.06;
    float ax = abs(position.x)*2.;
    float gutter = sign(position.x)*.034;
    float counter = floor(98.*(1.-row));
    float verse = 16.*mod(floor(column/pitch)+floor(counter/48.),4.) + mod(floor(counter/3.),16.);
    vec2 site = vec2(position.x*2.32 + gutter, (row-.5)*2.8 + inset);
    float curl = sin(ax*4.8+.21+progress*18.);
    site.y += (.13*curl+.03*ax)*(1.-book);
    site.x += .044*site.y*(1.-book);
    vec2 hit = mix(uv,site,leaf);
    hit.y += (.84+.44*sin(position.x*6.+seed*.72)+lift*.81)*fly;
    hit.x += (.23*cos(row*12.+seed*.45)+.18*position.x)*fly;
    float tall = step(aspect,1.08);
    vec2 binding = mix(vec2(.404,.022),vec2(0.,-.328),tall);
    float fold = smoothstep(.21,.324,progress);
    hit = mix(hit, binding*fold,book);
    hit.y -= .21*sin(book*3.14159)*ax;
    hit.x += .12*sin(book*3.14159)*site.y;
    clip.xy = hit*clip.w;
    gl_Position = clip;

    float falloff = (1.-smoothstep(11.,54.,depth));
    float size = mix(1.42+1.13*seed, clamp(87./depth,2.,18.)*(.8+.53*dice),big);
    size *= mix(.82,1.,smoothstep(360.,1080.,windowSize.x));
    float spacing = ceil(1140./windowSize.x);
    float word = step(mod(column,spacing),.15);
    float font = 1.22*windowSize.x/columns*spacing;
    size = mix(size,clamp(font*1.7,9.,25.)*clamp(8./depth,.45,1.),line);
    size += (3.+5.*foam)*fly*big;
    size = mix(size, mix(2.,min(36.,windowSize.y*.038),big)*(1.-book*.79),leaf);
    float glitter = pow(max(0.,sin(clock*1.31+77.*seed+3.*p.y)),12.)*pow(dice,9.);
    flare = (1.-big)*glitter*ridge;
    gl_PointSize = max(1.,size*windowSize.z*(1.+.5*lift)*(1.+6.*flare));
    form = big * smoothstep(2.65,5.,size);
    float blue = .5+.5*sin(p.x*.7+p.y*.611-.71*t);
    float warm = max(glow, seed>.957 ? .89 : 0.);
    vec3 haze = mix(vec3(.26,.48,.96),vec3(.34,.84,1.),blue);
    vec3 lit = mix(haze,vec3(1.,.958,.8),ridge*.82+glitter*.25);
    lit = mix(lit,vec3(1.,.43,.16)+vec3(0.,.33,.31)*dice,warm);
    lit += .4*glitter+.52*beat;
    lit = mix(lit,mix(vec3(.46,.78,1.),vec3(1.,.85,.62),ridge),line*.81);
    lit = mix(lit,vec3(.085,.105,.195),smoothstep(.211,.239,progress));
    float weight = .183+.69*ridge+1.3*glow+.76*glitter+.48*beat+.13*fly;
    float space = .52+.48*smoothstep(-.68,.82,sin(position.x*81.+row*52.)+dice-.53);
    float opacity = weight*(.37+.96*dice)*falloff*space + .18*lift;
    float print = step(mod(column,pitch),.01)*step(mod(counter,3.),.01);
    float typeInk = (.72+.28*dice)*print*step(.12,row)*step(row,.91-inset);
    opacity = mix(opacity, mix(.08*foam,typeInk,big),leaf);
    opacity *= 1.-smoothstep(.18,.95,book);
    opacity = mix(opacity,word*falloff*(.56+.31*ridge)*(.78+.22*cos(rowIndex*4.+position.x*23.-clock*.24)),line);
    opacity *= .8+.34*big;
    float left = 1.-smoothstep(-.47,.07,uv.x);
    float shade = smoothstep(-.92,-.21,uv.y)*left*step(1.08,aspect);
    opacity *= 1.-.77*shade*(1.-smoothstep(.03,.108,progress));
    ink = vec4(lit,min(1.,opacity));
    code = mix(floor(128.*seed),64.+verse,step(.86,leaf));
    float segment = mod(floor(column/spacing)+32.*floor(rowIndex/7.)+8.,128.);
    code = mix(code,128.+segment,step(.2,line));
    skew = -.92*slope*(1.-leaf);
  }
`;

const fragmentShader = /* glsl */ `
  ${shared}
  varying vec4 ink;
  varying float code;
  varying float flare;
  varying float form;
  varying float skew;
  void main() {
    if (ink.a < .011) discard;
    vec2 c = gl_PointCoord-.5;
    vec2 position = vec2(c.x,c.y+skew*c.x);
    float r = dot(c,c);
    float bead = 1.-smoothstep(.017,.26,r*(1.+flare*34.));
    float mark = bead;
    if (form>.0) mark = mix(bead,letter(position+.5,code)*2.22,form);
    if (flare>.0) {
      float crossLight = exp(-28.*min(abs(c.x),abs(c.y)));
      mark += flare*(.53*exp(-15.*r)+crossLight*.86*(1.-r*4.));
    }
    gl_FragColor = sRGBTransferEOTF(vec4(ink.rgb,ink.a*min(mark,1.)));
    #include <colorspace_fragment>
  }
`;

export function createSea(scene: Scene, script: TypeUniforms, compact: boolean): Sculpture {
  function layer(cols: number, depth: number, big: number) {
    const surface = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { ...script, big: { value: big }, columns: { value: cols } },
      transparent: true,
      depthWrite: false,
    });
    const sheet = new Points(rows(cols, depth), surface);
    sheet.frustumCulled = false;
    sheet.renderOrder = big - 12;
    scene.add(sheet);
    return sheet;
  }
  const field = [layer(compact ? 263 : 479, compact ? 134 : 198, 0), layer(compact ? 131 : 170, 98, 1)];
  return {
    update({ progress }) {
      for (const sheet of field) sheet.visible = progress < 0.321;
    },
    dispose() {
      for (const o of field) {
        o.removeFromParent();
        o.geometry.dispose();
        o.material.dispose();
      }
    },
  };
}
