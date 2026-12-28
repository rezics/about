import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  Mesh,
  PlaneGeometry,
  PerspectiveCamera,
  Points,
  ShaderMaterial,
  Vector3,
  Vector4,
} from 'three';
import type { Frame } from '../torii/types';
import { portrait, step } from '../torii/framing';
import { seedRandom } from './ink';

const { PI, sin, cos } = Math;
const tau = 2 * PI;
const horizontal = new Vector3(1, 0, 0);
const vertical = new Vector3(0, 1, 0);
const axle = new Vector3(0, 0, 1);
const direction = new Vector3(0.82, 0.505, 0.24).normalize();
const normal = new Vector3(-direction.y, direction.x, 0).normalize();
const front = new Vector3().crossVectors(direction, normal);
const saddle = new Vector3(0, 12, 0);
const along = (x: number, y = 0, z = 0) =>
  saddle.clone().addScaledVector(direction, x).addScaledVector(normal, y).addScaledVector(front, z);
const glass = along(197);
const eyepiece = along(-228.3);
const ocularRadius = 8.45;
const steel = 0,
  brass = 1,
  enamel = 2,
  crystal = 3;

// A long-focus refractor on an altazimuth mount. Each turned profile is
// sampled around its actual axis, including the angled drawtube and finderscope.
function* engrave(compact: boolean) {
  const random = seedRandom(34111);
  const pos: number[] = [],
    normals: number[] = [],
    grain: number[] = [];
  const amount = compact ? 0.43 : 1;
  const unit = new Vector3(),
    u = new Vector3(),
    v = new Vector3(),
    p = new Vector3(),
    n = new Vector3();
  function dot(metal: number, power: number, size: number) {
    pos.push(p.x, p.y, p.z);
    normals.push(n.x, n.y, n.z);
    grain.push(metal, power * (0.5 + 0.7 * random()), size * (0.65 + 0.7 * random()), random());
  }
  function frame(axis: Vector3) {
    unit.copy(axis).normalize();
    u.crossVectors(unit, Math.abs(unit.y) > 0.99 ? horizontal : vertical).normalize();
    v.crossVectors(unit, u);
  }
  function turned(
    base: Vector3,
    axis: Vector3,
    a: number,
    b: number,
    r: number,
    r2: number,
    metal: number,
    count: number,
    power = 0.8,
    weight = 1.2,
  ) {
    frame(axis);
    const slope = (r - r2) / Math.max(0.1, Math.abs(a - b));
    for (let i = 0; i < count * amount; i++) {
      const t = random(),
        f = tau * random();
      const width = r + (r2 - r) * t;
      n.copy(u).multiplyScalar(cos(f)).addScaledVector(v, sin(f));
      p.copy(base)
        .addScaledVector(unit, a + (b - a) * t)
        .addScaledVector(n, width + 0.42 * (random() - 0.5));
      n.addScaledVector(unit, slope).normalize();
      dot(metal, power, weight);
    }
  }
  function rim(base: Vector3, axis: Vector3, s: number, r: number, metal = brass, light = 1.32, arc = tau, from = 0) {
    frame(axis);
    const count = Math.ceil((compact ? 1.47 : 2.83) * r * arc);
    for (let i = 0; i < count; i++) {
      const a = from + (arc * (i + 0.58 * random())) / count;
      n.copy(u).multiplyScalar(cos(a)).addScaledVector(v, sin(a));
      p.copy(base)
        .addScaledVector(unit, s + 0.43 * (random() - 0.5))
        .addScaledVector(n, r);
      dot(metal, light, 1.28);
    }
  }
  function line(a: Vector3, b: Vector3, width: number, metal: number, power = 1) {
    const axis = b.clone().sub(a);
    const length = axis.length();
    turned(a, axis, 0, length, width, width, metal, length * (width * 4 + 1.5), power);
  }
  // Lacquer is suggested by thin reflections from the sky. Rows of
  // narrow brass bands pick out the drawtube, locking rings and dew shield.
  const barrel = [
    [-228, -217, 11, 11, brass],
    [-217, -183, 8, 8, steel],
    [-183, -174, 19, 19, brass],
    [-174, -134, 15, 15, enamel],
    [-134, -126, 25, 25, brass],
    [-126, -85, 24, 26, steel],
    [-85, -71, 30, 30, brass],
    [-71, 121, 30, 37, enamel],
    [121, 133, 39, 39, brass],
    [133, 158, 38, 38, steel],
    [158, 165, 44, 44, brass],
    [165, 189, 44, 46, enamel],
    [189, 198, 47, 47, brass],
  ] as const;
  for (const [a, b, r, s, color] of barrel) {
    turned(saddle, direction, a, b, r, s, color, Math.ceil((b - a) * r * 2.24), color === enamel ? 0.51 : 0.73);
    rim(saddle, direction, a, r, brass);
    rim(saddle, direction, b, s, brass);
    if (b - a > 18) {
      rim(saddle, direction, a + 3, r, steel);
      rim(saddle, direction, b - 3, s, brass);
    }
    yield;
  }
  for (const s of [-37, 36]) {
    turned(saddle, direction, s - 5, s + 5, 36 + s * 0.033, 36 + s * 0.033, steel, 1700);
    for (const d of [-5, -3, 3, 5]) rim(saddle, direction, s + d, 36 + s * 0.033, d === -3 ? brass : steel);
  }
  // The lens is a meniscus. The rippled blue reflection follows its curvature.
  turned(saddle, direction, 192, 198, 38, 46, steel, 3600, 0.54);
  for (const r of [37, 40, 43, 47]) rim(saddle, direction, 198, r, r === 40 ? steel : brass, 1.73);
  for (let i = 0; i < 7200 * amount; i++) {
    const angle = random() * tau,
      r = Math.sqrt(random()) * 38;
    const a = r * cos(angle),
      b = r * sin(angle);
    p.copy(glass)
      .addScaledVector(direction, 1.3 - (r * r) / 358)
      .addScaledVector(normal, a)
      .addScaledVector(front, b);
    n.copy(direction)
      .addScaledVector(normal, a / 48)
      .addScaledVector(front, b / 48)
      .normalize();
    dot(crystal, 0.33 + 0.71 * Math.exp(-0.014 * (a - 25 - b * 0.19) ** 2), 1.56);
  }
  yield;
  const finder = along(0, 47, 8);
  for (const x of [-63, 5]) {
    line(along(x, 26, 8), along(x, 47, 8), 2.7, brass);
    rim(finder, direction, x, 9, brass);
  }
  turned(finder, direction, -102, 21, 7, 9, steel, 2800, 0.76);
  for (const x of [-105, -102, -87, -21, 17, 22]) rim(finder, direction, x, 10, brass);
  // Yoke, graduated altitude dial, clamp and tangent screw.
  for (const side of [-1, 1]) {
    line(along(-32, -13, side * 36), along(32, -13, side * 36), 4, brass);
    const pivot = new Vector3(0, 4, 38 * side);
    const foot = new Vector3(0, -66, 28 * side);
    line(pivot, foot, 6, steel);
    line(foot, new Vector3(0, -73, 0), 5, brass);
    turned(pivot, axle, -6, 7, 19, 19, steel, 1240);
    for (const r of [7, 13, 16, 19]) rim(pivot, axle, 8 * side, r);
    line(pivot, new Vector3(0, 4, 64 * side), 5, brass);
    rim(pivot, axle, 26 * side, 5, steel);
  }
  const pivot = new Vector3(0, 4, -10);
  for (const r of [64, 65, 74, 77, 80]) rim(pivot, axle, 0, r, r < 74 ? brass : steel, 1.31, 3.27, -0.39);
  for (let i = 0; i < 97; i++) {
    const a = -0.39 + (i * 3.27) / 96;
    const radial = (r: number) => new Vector3(-cos(a) * r, 4 - sin(a) * r, -10);
    line(radial(i % 6 ? 71 : 65), radial(76), 0.24, brass, 1.4);
  }
  yield;
  for (const x of [-170, -89]) {
    line(along(x, -11, 8), along(x, -36, 8), 2.1, brass);
    for (const d of [30, 31, 35, 36]) rim(along(x, 0, 8), normal, -d, 6);
  }
  const column = new Vector3();
  turned(column, vertical, -104, -63, 22, 15, steel, 3400);
  for (const h of [-107, -103, -101, -97, -94, -71, -67, -64]) rim(column, vertical, h, h < -90 ? 25 : 19, brass);
  // Three splayed legs with inner rails and ferrules.
  const feet: Vector3[] = [];
  for (let i = 0; i < 3; i++) {
    const a = 0.4 + (i * tau) / 3;
    const leg = (r: number, h: number, x = 0) => new Vector3(r * cos(a) + x * sin(a), h, r * sin(a) - x * cos(a));
    const from = leg(20, -105);
    const to = leg(141, -261);
    const axis = to.clone().sub(from);
    const length = axis.length();
    turned(from, axis, 0, length, 9.5, 3.3, enamel, 4100, 0.87);
    for (const side of [-1, 1]) line(leg(21, -109, side * 8.2), leg(139, -259, side * 2.5), 0.52, steel, 1.21);
    for (const s of [0, 6, 68, 81, 86, 169, 183, 185, 191]) rim(from, axis, s, 11 - s / 31);
    feet.push(leg(75, -177));
    yield;
  }
  for (let i = 0; i < 3; i++) line(feet[i]!, feet[(i + 1) % 3]!, 1.45, brass, 0.91);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geometry.setAttribute('facing', new BufferAttribute(new Float32Array(normals), 3));
  geometry.setAttribute('grain', new BufferAttribute(new Float32Array(grain), 4));
  return geometry;
}

const vertexShader = /* glsl */ `
  attribute vec3 facing;
  attribute vec4 grain;
  uniform float clock,opacity,dpr,drift,factor,align;
  uniform vec3 ocularCentre;
  varying vec4 tint;
  varying float glint;
  void main() {
    vec3 p=position;
    float seed=grain.w;
    float rare=pow(seed,11.);
    p+=drift*(6.+85.*rare)*vec3(sin(130.*seed+clock*.143),cos(seed*73.),cos(seed*132.));
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec3 n=normalize(normalMatrix*facing);
    float face=dot(normalize(-eye.xyz),n);
    float front=smoothstep(-.24,.17,face);
    float edge=pow(1.-abs(face),4.);
    float spec=pow(max(0.,dot(n,vec3(-.26,.71,.654))),14.);
    float rim=pow(max(0.,dot(n,vec3(.07,-.39,.915))),22.);
    float highlight=.41+spec*1.74+edge*.92+rim*.85;
    float pulse=.5+.5*cos(clock*1.25+seed*90.);
    vec3 ice=mix(vec3(.118,.33,.69),vec3(.68,.94,1.),highlight*.79);
    vec3 brass=mix(vec3(.93,.331,.043),vec3(1.,.929,.72),min(1.,highlight-.17));
    vec3 shade=grain.x<.5?ice:grain.x<1.5?brass:grain.x<2.5?ice*vec3(.5,.69,.97):vec3(.095,.44,1.);
    float metal=step(.5,grain.x)*(1.-step(1.5,grain.x));
    float shine=(.46+.53*front+.21*metal)*highlight;
    glint=smoothstep(.9968,1.,seed)*pulse;
    gl_Position=projectionMatrix*eye;
    float extent=clamp(pow(factor/max(.01,-eye.z),.54),.64,2.61);
    gl_PointSize=max(1.,(grain.z+.37)*extent*dpr*(1.+15.*glint));
    // Once the eye is behind the drawtube, its walls screen the distant
    // objective and the yoke. Keep the near lip and its knurling in focus.
    float farMetal=smoothstep(8.,41.,-eye.z-length(cameraPosition-ocularCentre));
    float weight=(1.-.987*farMetal*align)*(1.-.65*align);
    tint=vec4(shade+vec3(.22*spec),weight*opacity*grain.y*(.84+.24*pulse)*shine);
  }
`;
const fragmentShader = /* glsl */ `
  varying vec4 tint;
  varying float glint;
  void main(){
    vec2 d=abs(gl_PointCoord*2.-1.);
    float r=dot(d,d);
    float a=1.-smoothstep(.035,1.,r);
    if(glint>.03)a=exp(-58.*min(d.x,d.y))*max(0.,1.-r)+.31*exp(-9.*r)+exp(-51.*r);
    gl_FragColor=vec4(tint.rgb,tint.a*a);
  }
`;

// The field stop, retaining ring and reflections are seen from the small
// end. Its clear opening also clips the first glimpse of the library.
const ocular = /* glsl */ `
  uniform float align,opacity,drift;
  varying vec2 disc;
  float grain(vec2 p) {
    vec3 v=fract(vec3(p.xyx)*.1031);
    v+=dot(v,v.yzx+33.33);
    return fract((v.x+v.y)*v.z);
  }
  float line(float radius, float thickness) {
    float aa=max(.0001,fwidth(radius));
    return 1.-smoothstep(thickness,thickness+aa,abs(radius));
  }
  void main(){
    float r=length(disc);
    float angle=atan(disc.y,disc.x);
    float grit=grain(floor(disc*345.));
    float fleck=grain(floor(disc*541.));
    float facet=.5+.5*cos(2.*angle+.097);
    float glint=pow(facet,7.);
    vec3 brass=mix(vec3(.46,.192,.063),vec3(1.,.719,.361),facet)+.41*glint;
    vec3 silver=mix(vec3(.119,.421,.801),vec3(.89,.932,1.),facet);
    vec3 col=vec3(.009,.023,.057);
    float s=r+.006*(grit-.5);
    float fine=pow(.5+.5*cos(216.*angle),6.);
    float tick=pow(.5+.5*cos(36.*angle),19.);
    float bevel=.3+.38*glint+.14*sin(271.*r)+.16*sin(113.*r);
    col+=brass*(.72*line(s-1.285,.002)+.78*line(s-1.053,.002)+.71*line(s-1.248,.002));
    col+=silver*(.73*line(s-1.007,.002)+.45*line(s-1.236,.001));
    col+=(fine*(.27+.5*grit)*line(s-1.173,.049)+tick*line(s-1.144,.07))*brass;
    col+=brass*line(r-1.156,.066)*bevel*(.18+1.29*pow(grit,4.));
    col+=silver*(.43+.42*facet)*line(s-1.089,.004);
    col*=.36+.56*fleck+1.02*pow(grit,3.);
    col+=brass*pow(fleck,29.)*(.22+1.42*glint)*smoothstep(.97,1.05,r);
    float shine=smoothstep(.35,1.,r)*smoothstep(.55,.94,disc.y-.39*disc.x);
    float edge=exp(-7.*abs(1.-r));
    vec3 sky=vec3(.015,.04,.11)+vec3(.026,.097,.243)*edge;
    sky+=vec3(.14,.38,.605)*(shine*.66+.36*line(r-.918,.004)*facet);
    sky+=vec3(.14,.217,.41)*pow(max(0.,.93-abs(disc.y-.31*disc.x-.51)),11.);
    sky+=vec3(.32,.51,.8)*pow(fleck,56.)*edge;
    col=mix(col,sky,1.-smoothstep(.98,1.,r));
    float clarity=1.-smoothstep(.2,.76,drift);
    gl_FragColor=vec4(col,opacity*clarity*(1.-smoothstep(1.29,1.34,r))*mix(.5,1.,align));
  }
`;

export function* createObservatory(compact: boolean) {
  const geometry = yield* engrave(compact);
  const uniforms = {
    clock: { value: 0 },
    dpr: { value: 1 },
    opacity: { value: 1 },
    drift: { value: 0 },
    factor: { value: 1 },
    align: { value: 0 },
    ocularCentre: { value: eyepiece },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
  });
  const camera = new PerspectiveCamera(36, 1, 0.1, 7500);
  const root = new Group();
  const pane = new Mesh(
    new PlaneGeometry(24, 24),
    new ShaderMaterial({
      uniforms,
      vertexShader: `varying vec2 disc;
      void main(){
        disc=position.xy/${ocularRadius};
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: ocular,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    }),
  );
  pane.position.copy(eyepiece);
  pane.quaternion.setFromUnitVectors(axle, direction.clone().negate());
  pane.renderOrder = 1;
  root.add(new Points(geometry, material), pane);
  const focal = 0.5 / Math.tan(Math.PI * 0.1);
  const back = direction.clone().negate();
  const anchor = new Vector3(),
    focus = new Vector3(),
    aperture = new Vector4();
  return {
    root,
    camera,
    aperture,
    update(frame: Frame, phase: number, opacity: number) {
      const { width, height, time, dpr, pointer } = frame;
      const tall = portrait(width / height);
      const arrive = step(-0.07, -0.74, phase);
      const enter = step(0.07, 0.424, phase);
      const align = step(0.096, 0.473, phase);
      const scale = tall ? Math.min(width * 0.872, height * 0.475) : Math.min(width * 0.508, height * 0.948);
      const distance = (height * focal * 487) / scale;
      const x = tall ? 0.5 : 0.698 - 0.198 * step(0.18, 0.55, phase);
      const y = tall ? 0.651 - 0.022 * enter : 0.473;
      camera.setViewOffset(width, height, (0.5 - x) * width, (0.5 - y) * height, width, height);
      focus.set(-8, -36, -12).lerp(eyepiece, enter);
      const yaw = -0.562 + 0.64 * arrive + pointer.x * 0.074 + 0.036 * sin(time * 0.47);
      const pitch = -0.049 + pointer.y * 0.057 + 0.24 * arrive;
      // Orbit behind the focusing knobs, then travel along the optical
      // axis. A logarithmic dolly keeps the rate of magnification smooth.
      const travel = step(0.084, 0.805, phase);
      const start = distance * (1 + 0.42 * arrive);
      const range = start * (4.45 / start) ** travel;
      camera.position.set(sin(yaw), pitch, cos(yaw)).lerp(back, align).normalize().multiplyScalar(range).add(focus);
      camera.lookAt(focus);
      camera.updateMatrixWorld();
      uniforms.clock.value = time;
      uniforms.factor.value = height * focal;
      uniforms.dpr.value = dpr * (compact ? 1.26 : 1);
      uniforms.opacity.value = opacity;
      uniforms.drift.value = arrive;
      uniforms.align.value = step(0.24, 0.47, phase);
      pane.visible = arrive < 0.76;
      anchor.copy(eyepiece).project(camera);
      const xLens = 0.5 + 0.5 * anchor.x,
        yLens = 0.5 - 0.5 * anchor.y;
      const radius = (ocularRadius * focal) / eyepiece.distanceTo(camera.position);
      aperture.set(xLens, yLens, radius, width / height);
    },
    dispose() {
      pane.geometry.dispose();
      pane.material.dispose();
      geometry.dispose();
      material.dispose();
    },
  };
}
