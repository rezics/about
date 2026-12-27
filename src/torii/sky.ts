import {
  DataTexture,
  LinearFilter,
  Mesh,
  PlaneGeometry,
  RepeatWrapping,
  ShaderMaterial,
  Vector3,
  type PerspectiveCamera,
  type Scene,
} from 'three';
import { throughGate } from './camera';
import { composition } from './framing';
import { shared, type TypeUniforms } from './characters';
import type { Sculpture } from './types';

// The grain is world-sized in the night sky, then fine enough to resemble
// a rag paper seen very close. OffscreenCanvas need not support CSS filters.
function noise() {
  let next = 575;
  const data = new Uint8Array(256 * 256 * 4);
  for (let i = 0; i < data.length; i++) {
    next = (Math.imul(next, 1664525) + 1013904223) >>> 0;
    data[i] = next >>> 24;
  }
  const noise = new DataTexture(data, 256, 256);
  noise.magFilter = noise.minFilter = LinearFilter;
  noise.wrapS = noise.wrapT = RepeatWrapping;
  noise.needsUpdate = true;
  return noise;
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy,.99999,1.);
  }
`;

const fragmentShader = /* glsl */ `
  ${shared}
  varying vec2 vUv;
  uniform sampler2D flecks;
  uniform vec3 lantern;
  uniform vec3 page;
  uniform float horizon;
  uniform float heading;
  const mat2 turn = mat2(.81,-.586,.586,.81);

  float cloud(vec2 p) {
    float answer = texture2D(flecks,p*.012).r*.48;
    p = turn*p*2.16;
    answer += texture2D(flecks,p*.012).g*.26;
    p = turn*p*2.32;
    answer += texture2D(flecks,p*.012).r*.14;
    p = turn*p*2.284;
    answer += texture2D(flecks,p*.012).b*.08;
    answer += texture2D(flecks,p*.049).a*.04;
    return answer;
  }
  // Each point lives on a different cell. The flare has an angular
  // size, while the hot core is never narrower than one device pixel.
  vec3 stars(vec2 p, float size, float threshold, float power) {
    vec2 id = floor(p*size);
    vec4 r = texture2D(flecks,(id+.5)/256.);
    vec2 q = (fract(p*size)-(.07+.86*r.xy))/size;
    float rad = max(.63/windowSize.y, .00105*power*(.34+r.a));
    float d = dot(q,q)/(rad*rad);
    float pulse = .73+.27*sin(clock*(.97+r.g)+r.b*123.);
    float core = exp(-1.2*d) + .12*exp(-.034*d);
    float ray = exp(-min(abs(q.x),abs(q.y))/rad*3.-.24*sqrt(d))*step(.9,r.a);
    vec2 edge = abs(fract(p*size)-.5);
    float fade = 1.-smoothstep(.39,.5,max(edge.x,edge.y));
    return mix(vec3(.47,.69,1.),vec3(1.,.86,.65),r.b*r.b) * step(threshold,r.b)*fade
      * (core + ray*.92) * pulse * (.35+r.a*.68);
  }

  vec3 glint(vec2 q, vec3 color) {
    float d = length(q);
    float crossGlow = exp(-2400.*min(abs(q.x),abs(q.y))-d*46.);
    float halo = .48*exp(-d*28.) + .4*exp(-d*110.);
    return color*(halo+crossGlow*1.22+exp(-d*500.)*2.74);
  }
  // A rotating, graduated circle, like the scale around the printed
  // observatory. The inside of each lens refracts this very same chart.
  vec3 reticle(vec2 offset) {
    float z = max(page.z,.1);
    float span = z*windowSize.y;
    vec2 v = offset / z;
    float radial = length(v);
    float rise = smoothstep(.578,.686,progress);
    float free = smoothstep(.763,.918,progress);
    float radius = .523+.075*free+.092*(1.-rise);
    float edge = (radial-radius)*span;
    float azimuth = atan(v.y,v.x);
    float turn =  (azimuth+.016*clock-1.61*progress)/(2.*3.14159265);
    float tone = .57+.43*cos(4.*azimuth-.16*clock+2.*progress);
    float primary = 1.-smoothstep(.05,1.12,abs(edge));
    float second = (1.-smoothstep(0.,.92,abs(edge+span*.046)))*.49;
    float tick = abs(fract(turn*180.+.5)-.5)*.0349*radial*span;
    float unit = mod(floor(turn*180.+.5),15.);
    float scale = unit==0. ? .046 : mod(unit,5.)==0. ? .027 : .010;
    float count = 1.-smoothstep(.05,1.35,tick);
    count *= smoothstep(-scale*span-1.,-scale*span,edge)*(1.-smoothstep(-1.,0.,edge));
    float spot = abs(fract(turn*12.+.5)-.5)*.5236*radial*span;
    float pupil = 1.-smoothstep(1.,2.9,length(vec2(spot,edge+span*.046)));
    vec3 brass = mix(vec3(.48,.79,1.),vec3(1.,.67,.32),smoothstep(-.36,.4,v.x));
    float outer = abs(fract(turn*324.+.5)-.5)*.01939*radial*span;
    float rim = 1.-smoothstep(.28,1.32,length(vec2(outer,edge-span*.052)));
    return brass * (.24*primary+.19*second+.42*count+.37*pupil+.22*rim)*(.29+.71*tone)*rise*(1.-free);
  }
  void main() {
    float aspect = windowSize.x/windowSize.y;
    vec2 metric = vec2(aspect,1.);
    vec2 uv = (vUv-.5)*metric;
    float paper = easePaper(progress);
    float outer = smoothstep(.503,.594,progress);
    float zoom = smoothstep(.077,.23,progress);
    float drift = heading*.41 + .005*pointer.x;
    vec2 star = uv * mix(1.,.66,zoom) + vec2(drift,-.04*zoom);
    star = mix(star,turn*uv*(1.35-.68*outer) + vec2(1.4,-.3)-progress*.25,outer);
    float grain = texture2D(flecks,gl_FragCoord.xy/256.).b - .5;
    vec2 toGate = (vUv-lantern.xy)*metric;
    float r = length(toGate);
    vec2 grainSpace = uv*vec2(7.,10.) + vec2(progress*3.,0.);
    float fibre = cloud(grainSpace);
    float white = smoothstep(.02,.84,paper*1.74-.73*min(1.,length(uv))+.37*(fibre-.5));
    float turnPage = length((vUv-page.xy)*metric)/page.z + .12*(fibre-.5);
    white *= 1.-smoothstep(.0,.83,outer*2.5-min(1.66,turnPage*.79));
    vec3 cream = vec3(.962,.925,.858) + (fibre-.5)*.056 + .046*grain;
    cream -= .073*length(uv+vec2(.35,.1)) + .016*sin(uv.x*26. + 1.24*uv.y);
    cream += vec3(.058,.047,.021)*exp(-length(uv+vec2(.28,-.07))*1.9);
    vec3 sky = vec3(0.);
    if (white<1.) {
      float cloudField = cloud(turn*star*1.86 + vec2(clock*.0021,.1));
      float nebula = cloud(star*4.23-2.);
      float belt = star.y-.46*star.x+.37+cloudField*.20;
      float cloudiness = pow(clamp(cloudField*1.26-.17,0.,1.),2.08);
      float center = exp(-abs(belt)*3.65);
      float band = smoothstep(.29,.69,nebula)*exp(-abs(belt)*8.);
      float rim = mix(1.,.46,smoothstep(.36,1.42,length(uv)));
      vec3 tone = mix(vec3(.021,.03,.079),vec3(.033,.082,.172),cloudiness);
      tone += vec3(.063,.119,.213)*center*(cloudiness*1.4+.21*band);
      tone += vec3(.154,.09,.126)*band*cloudiness;
      float line = exp(-abs(vUv.y-horizon)*12.);
      float fog = exp(-r*4.25);
      tone += (1.-outer)*line*vec3(.028,.094,.169)*(.3+cloudiness);
      tone += (1.-outer)*fog*vec3(.096,.218,.425)*(.71+.55*nebula);
      tone += outer * (.23+nebula)*vec3(.032,.052,.15)*exp(-.8*length(uv-vec2(.27,.04)));
      float curve = smoothstep(.19,.55,vUv.x+outer*.19);
      sky = tone*rim;
      float starsVisible = mix(.52,1.22,curve) * (.47+.41*center+.3*outer);
      sky += starsVisible*stars(star,36.,.82,1.06);
      sky += starsVisible*stars(star + .064,86.,.755,.53)*(.43+.41*center);
      sky += starsVisible*stars(star - .126,173.,.8,.26)*(.23+.72*band);
      sky += .022*grain;
      sky += (1.-outer)*lantern.z*glint(toGate,vec3(1.,.539,.138));
      sky += (1.-outer)*lantern.z*glint(toGate-vec2(-.033,.013),vec3(.27,.65,1.))*.68;
      if (progress>.578 && progress<.918) sky += reticle((vUv-page.xy)*metric);
      sky *= .61+.39*curve;
    }
    vec3 pigment = mix(sky,cream,white);
    gl_FragColor = sRGBTransferEOTF(vec4(pigment,1.));
    #include <colorspace_fragment>
  }
`;

export function createSky(scene: Scene, camera: PerspectiveCamera, script: TypeUniforms): Sculpture {
  const flecks = noise();
  const uniforms = {
    ...script,
    flecks: { value: flecks },
    lantern: { value: new Vector3() },
    page: { value: new Vector3() },
    heading: { value: 0 },
    horizon: { value: 0 },
  };
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader, depthTest: false, depthWrite: false });
  const sky = new Mesh(new PlaneGeometry(2, 2), material);
  sky.renderOrder = -100;
  sky.frustumCulled = false;
  scene.add(sky);
  return {
    update({ progress }) {
      const gate = uniforms.lantern.value;
      if (progress < 0.19) {
        throughGate(camera, gate);
        gate.z = 1 - Math.min(1, Math.max(0, (progress - 0.158) * 32));
      } else gate.set(0.5, 0.5, 0);
      const { x, y, span } = composition(camera.aspect);
      uniforms.page.value.set(x, 1 - y, span);
      uniforms.heading.value = camera.rotation.y;
      uniforms.horizon.value = 0.5 - Math.tan(camera.rotation.x) * camera.projectionMatrix.elements[5]! * 0.5;
    },
    dispose() {
      sky.removeFromParent();
      sky.geometry.dispose();
      material.dispose();
      flecks.dispose();
    },
  };
}
