import {
  BufferGeometry, Color, DoubleSide, Euler, Float32BufferAttribute, MathUtils, Mesh, MeshBasicMaterial,
  type PerspectiveCamera, Quaternion, type Scene, Vector3,
} from 'three';
import { course, ease } from './course';
import type { Frame, Sculpture } from './types';

type Vertex = [number, number, number];
const mix = MathUtils.lerp;
const interpolate = (a: Vertex, b: Vertex, t: number): Vertex =>
  [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

/** Shared paper net. The keel becomes the centre fold of the glider, both
 * gunwales become wings, and a folded hem leaves a stripe on each wing. */
function origami() {
  const start: number[] = [], end: number[] = [], red: number[] = [], ivory: number[] = [];
  const ink = new Color();
  function face(a: Vertex, b: Vertex, c: Vertex, tint: string, d: Vertex, e: Vertex, f: Vertex, dye: string) {
    start.push(...a, ...b, ...c);
    end.push(...d, ...e, ...f);
    for (const shade of [.94,1,.89]) {
      ink.set(tint);
      red.push(ink.r*shade, ink.g*shade, ink.b*shade);
      ink.set(dye);
      ivory.push(ink.r*shade, ink.g*shade, ink.b*shade);
    }
  }
  const bow: Vertex = [0,.224,-.5], stern: Vertex = [0,.224,.5], tip: Vertex = [0,.37,0];
  const nose: Vertex = [0,0,-.61], spine: Vertex = [0,-.192,.456];
  for (const s of [-1, 1]) {
    const deck: Vertex = [s*.134,.108,0], ridge: Vertex = [s*.045,.039,0];
    const front: Vertex = [s*.066,-.019,-.282], back: Vertex = [s*.066,-.019,.282];
    const belly: Vertex = [s*.094,-.024,0], floor: Vertex = [0,-.022,0];
    const outer: Vertex = [s*.495,.104,.478], inner: Vertex = [s*.037,0,.268];
    const hinge: Vertex = [s*.008,-.051,.337];
    const lineA = interpolate(inner, outer, .72), lineB = interpolate(inner, outer, .81);
    // Three adjacent facets open about the same leading edge.
    const edgeA = interpolate(front,deck,.72), edgeB = interpolate(front,deck,.81);
    const outside = s === 1 ? '#f54b22' : '#ff7431';
    const wing = s === 1 ? '#fff7d5' : '#fffbee';
    face(bow,front,edgeA, outside, nose,inner,lineA,wing);
    face(bow,edgeA,edgeB, outside, nose,lineA,lineB,'#f13c1c');
    face(bow,edgeB,deck, outside, nose,lineB,outer,wing);
    face(deck,front,belly,'#ce2614',outer,inner,hinge,'#ffe198');
    face(deck,stern,back,s > 0 ? '#d42f1a' : '#ffa143',outer,outer,inner,wing);
    face(deck,back,belly,'#fa451b',outer,inner,hinge,'#ec8d2e');
    face(deck,bow,ridge,s > 0 ? '#912011' : '#d13914',outer,nose,outer,wing);
    face(deck,stern,ridge,s > 0 ? '#68151c' : '#aa2015',outer,outer,outer,wing);
    face(ridge,[0,.075,-.302],tip,s > 0 ? '#fff5d5' : '#ffe7a0',inner,nose,hinge,'#ffd593');
    face(ridge,[0,.075,.302],tip,s > 0 ? '#ffc666' : '#fff3bd',hinge,nose,spine,'#4c6081');
    face(ridge,[0,.075,-.302],bow,'#b3290f',hinge,inner,nose,'#c05d29');
    face(ridge,[0,.075,.302],stern,'#ab290c',hinge,spine,inner,'#be361a');
    for (const t of [-1,1]) {
      const end = t === 1 ? stern : bow;
      const keel: Vertex = [0,-.018,t*.29];
      const side = t === 1 ? back : front;
      const point = t === 1 ? spine : nose;
      face(side,keel,end,s > 0 ? '#bb2c14' : '#ff6937',inner,spine,point,s > 0 ? '#99422a' : '#d74c22');
      face(side,floor,keel,'#62121e',inner,hinge,spine,'#c94f31');
      face(side,belly,floor,'#812617',inner,hinge,hinge,'#bc3012');
      const edge: Vertex = [s*.136,.087,0];
      face([s*.136,.11,0],end,edge,'#ffeaa2',outer,point,outer,wing);
      face(end,[.002*s,.211,.484*t],edge,'#ffc159',point,point,outer,'#ffefc1');
      face([s*.003,.38,0],[s*.003,.349,0],[s*.003,.237,t*.137],'#ed4113',spine,hinge,hinge,'#822c19');
    }
  }
  const mesh = new BufferGeometry();
  const pos = new Float32BufferAttribute(start,3), colour = new Float32BufferAttribute(red,3);
  mesh.setAttribute('position',pos);
  mesh.setAttribute('color',colour);
  let last = 0;
  function crease(amount: number) {
    if (last === amount) return;
    last = amount;
    const arch = Math.sin(amount*Math.PI);
    for (let i = 0; i < start.length; i++) {
      pos.array[i] = mix(start[i]!,end[i]!,amount);
      if (i%3 === 1) pos.array[i]! += arch * (Math.abs(end[i-1]!)*.74 - .042);
      colour.array[i] = mix(red[i]!,ivory[i]!,amount);
    }
    pos.needsUpdate = colour.needsUpdate = true;
  }
  return { mesh, crease };
}

// Heading uses the same tangent convention as the wake in the water shader.
const sail = course([0, .095, .18, .25, .33, .42, .515, .59], [
  [.27, .91, .25, -.62, -.65, .03, -.17, -.58],
  [6.18, 3.03, .03, -3.39, -8.43, -13.54, -18.11, -19.81],
  [.49, .008, -.345, -.062, .32, .095, -.37, -.66],
  [1.77, 1.39, 1.02, .92, .92, .95, 1.02, 1.28],
]);

// Slalom around the moon, then bank towards the clouds of the animation
// print. Compose these beats in camera space, preserving real depth for
// the intersection with the landscape and the reflection in the sea.
const flight = course([.46,.512,.569,.62,.68,.755,.824,.91,.973,1], [
  [.56,.525,.39,.254,.169,.234,.386,.497,.564,.564],
  [.782,.582,.439,.31,.224,.153,.176,.2,.133,.133],
  [4.06,4.31,4.72,5.7,6.77,7.42,7.35,8.36,9.28,9.28],
  [.203,.236,.212,.158,.117,.104,.123,.178,.198,.198],
  [.03,-.42,-.78,-1.14,-.31,.74,1.42,1.03,1.23,1.23],
  [.06,.227,.38,.47,.18,-.22,-.12,.37,.51,.51],
  [.02,.24,.64,.42,-.12,-.57,-.82,-.34,-.57,-.57],
]);
const portraitFlight = course([.46,.512,.569,.62,.68,.755,.824,.91,.973,1], [
  [.59,.548,.403,.251,.165,.175,.168,.218,.293,.293],
  [.737,.56,.478,.393,.317,.275,.307,.453,.416,.416],
]);

export function createBoat(scene: Scene, camera: PerspectiveCamera): Sculpture {
  const fold = origami();
  const material = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide });
  const boat = new Mesh(fold.mesh, material);
  boat.name = 'Folded skiff';
  boat.frustumCulled = false;
  scene.add(boat);
  const destination = new Vector3(), bank = new Quaternion(), attitude = new Euler();

  function fly(frame: Frame, blend: number) {
    const p = frame.progress;
    const route = flight(p);
    const point = camera.aspect < 1 ? portraitFlight(p) : route;
    const depth = route[2]!;
    const viewHeight = 2 * depth * Math.tan(camera.fov * Math.PI / 360);
    const position = frame.focus;
    const focus = position?.index === 1 ? position.amount : 0;
    const x = point[0]! + .015 * focus, y = point[1]! - .009 * focus;
    destination.set((x-.5)*camera.aspect, .5-y, -depth / viewHeight)
      .multiplyScalar(viewHeight).applyMatrix4(camera.matrixWorld);
    boat.position.lerp(destination,blend);
    const span = viewHeight * route[3]! * Math.min(1,Math.pow(camera.aspect,.75));
    boat.scale.setScalar(mix(boat.scale.x,span*(1+.095*focus),blend));
    attitude.set(route[5]!+.051*focus,-route[4]!,route[6]!+.17*focus*(position?.x ?? 0),'YXZ');
    bank.setFromEuler(attitude).premultiply(camera.quaternion);
    boat.quaternion.slerp(bank,blend);
  }

  return {
    update(frame) {
      const p = frame.progress;
      const pose = sail(p);
      const adjust = +(camera.aspect < 1.1) * (1 - ease(0, .115, p));
      const size = pose[3]!, angle = pose[2]! - 1.74 * adjust;
      const x = pose[0]! + 3.98 * adjust;
      const t = frame.reduced ? 0 : frame.time;
      const wind = 1 - ease(.4,.488,p);
      const bob = Math.sin(1.79*t) * .009;
      boat.position.set(x, bob * wind + .005 + .24 * ease(.422,.5,p), pose[1]!);
      boat.rotation.set(.027*Math.cos(t*1.71)*wind, -angle, .061*Math.sin(t*2.5)*wind, 'YXZ');
      boat.scale.setScalar(size);
      const launch = ease(.44,.525,p);
      fold.crease(ease(.408,.514,p));
      if (launch) fly(frame,launch);
      material.color.setScalar(1+.15*ease(.15,.25,p)-.15*launch);
      if (p < .478) frame.boat = { x, z: pose[1]!, heading: angle, size: size * (1-ease(.428,.478,p)) };
      else frame.boat = undefined;
    },
    dispose() {
      boat.removeFromParent();
      fold.mesh.dispose();
      material.dispose();
    },
  };
}
