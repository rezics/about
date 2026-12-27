import { postX, roof, tie } from '../architecture';

const eaves = roof[0].y;
const beamTop = tie.y + tie.height;

const current = /* glsl */ `
  uniform float scroll, clock, night;

  // A broken wave from the tips of the lintel to the waterline.
  float release(vec3 p) {
    return scroll - .279 + .023 * (p.y - 3.) - .004 * p.x + .01 * p.z
      + .01 * sin(p.x * 4. + p.y * 6.) + .008 * sin(p.x * 2.7 - p.y * 3.2);
  }

  // Run long filaments through the timbers, curling up into the tips of the eaves.
  float fibre(vec3 p) {
    vec2 q = vec2(p.x + sign(p.x) * ${(postX(0) - postX(1)).toFixed(3)} * p.y, p.y);
    if (p.y >= ${eaves}) q = vec2(p.y - .032 * p.x * p.x, -p.x);
    else if (p.y >= ${tie.y} && p.y < ${beamTop}) q = vec2(p.y, -p.x);
    float t = q.y * 1.96 - clock * .31;
    return q.x * 11. + p.z * 6. + sin(t + q.x * 3.) * 1.3
      + sin(q.x * 7. - t * .43 + p.z * 4.) + sin(t * 2.1 + q.x * 5.) * .4;
  }
`;

export const coreVertex = /* glsl */ `
  varying vec3 point, face;
  void main() {
    point = position;
    face = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

export const coreFragment = /* glsl */ `
  ${current}
  uniform float metal;
  varying vec3 point, face;

  float grain(vec3 p) {
    p = fract(floor(p) * vec3(.1031, .1030, .0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  void main() {
    float dust = grain(point * 123.);
    float dust2 = grain(point * 43.);
    float flame = release(point) + .026 * (dust2 - .5) + .011 * (dust - .5);

    vec3 n = normalize(face);
    vec3 view = normalize(cameraPosition - point);
    float rim = pow(1. - clamp(dot(n, view), 0., 1.), 3.);
    float lit = max(0., dot(n, vec3(-.55, .46, .69)));
    float flow = fibre(point);
    float band = .5 + .5 * sin(flow + sin(flow * .64) * 1.2);
    float wave = .5 + .5 * sin(flow * 4.8 + sin(7. * point.y + point.x));
    float thread = pow(wave, 9.) * (1. - smoothstep(1., 4., fwidth(flow) * 4.8));
    float gaps = .024 + .128 * rim + .064 * dust2 + .091 * (1. - band);
    if (metal > .5) gaps *= .21;
    if (flame > 0. || dust < gaps * (.32 + .5 * night)) discard;

    float illumination = (.12 + lit * .92) * (.46 + .52 * band + .21 * thread) * (.46 + .76 * dust);
    illumination *= 1. - .55 * smoothstep(${beamTop}, ${eaves}, point.y) * (1. - step(${eaves}, point.y));
    illumination *= smoothstep(-.18, .8, point.y) * .56 + .44;

    vec3 shadow = vec3(.015, .0008, .006);
    vec3 red = vec3(.93 - night * .27, .011, .009);
    vec3 body = mix(shadow, red, illumination);
    if (metal == 1.) body = vec3(.008,.004,.018) + red * illumination * .05;
    if (metal == 2.) body = vec3(.38,.095,.01) + vec3(.61,.43,.14) * illumination;
    if (metal == 3.) {
      vec3 paper = mix(vec3(.55,.4,.23), vec3(.98,.91,.75), night);
      body = paper * (.14 + .91 * lit);
    }
    float heat = .66 * rim + .73 * thread * band + smoothstep(-.026, 0., flame);
    body += vec3(1., .15, .017) * heat * heat * (.5 + dust);
    body += vec3(.6, .17, .022) * pow(dust, 23.) * band * (.24 + lit);
    gl_FragColor = vec4(body, 1.);
    #include <colorspace_fragment>
  }
`;

export const sparkVertex = /* glsl */ `
  ${current}
  uniform float pixels;
  attribute vec4 surface;
  attribute vec2 seed;
  varying vec4 spark;
  varying float flare;
  void main() {
    vec2 rand = fract(seed.xy * vec2(17.17, 43.76) + seed.yx * 4.551);
    float phase = seed.x * 62.8 + clock * (.23 + rand.y * .5);
    float cycle = fract(rand.x + clock * (.036 + rand.y * .061));
    float rise = release(position) + .024 * (seed.x - .5);
    float lift = smoothstep(-.017, .068, rise);
    float dust = smoothstep(.64, 1., seed.y);
    float drift = dust * cycle * (1. - smoothstep(.19, .49, lift));
    vec3 wind = vec3(.5 + .5 * sin(phase), 1.6 * cycle, cos(phase) * .6);
    vec3 p = position + surface.xyz * (.009 + .051 * seed.x * seed.x + .86 * drift) + wind * drift;
    // Loose grains follow a rising eddy around each side of the opening.
    p.x += lift * (.45 * sin(phase) + .77 * sign(p.x));
    p.y += lift * (1.5 + .54 * cos(phase));
    p.z += lift * sin(phase * 1.83);
    float motion = smoothstep(-.06, .026, rise);
    float flash = smoothstep(.55, 1., sin(phase * 1.84));
    float streak = .5 + .5 * sin(fibre(position));
    float star = pow(rand.y, 15.);
    float gold = smoothstep(.65, 1., seed.x + .32 * streak * streak);
    float heat = max(star * flash, motion * (1. - lift) * (.4 + .6 * streak));
    vec3 red = vec3(.8, .024, .009);
    vec3 amber = vec3(1., .32 + .2 * flash, .055);
    vec3 tint = mix(red, amber, gold);
    tint += vec3(1., .49, .27) * (heat + .21 * streak);
    vec3 ember = mix(vec3(.117, .001, .004), vec3(.95, .034, .003), seed.x);
    tint = mix(tint, ember, (1. - night) * max(motion, dust) * (1. - .8 * star));

    float key = max(0., dot(surface.xyz, vec3(-.55, .46, .69)));
    tint *= mix(.23 + 1.17 * key, 1., max(motion, dust));
    float plume = (1. - smoothstep(.54, 1., cycle)) * smoothstep(0., .14, cycle);
    float visible = mix(1., plume, step(.64, seed.y) * (1. - smoothstep(.5, .88, lift)));
    float alpha = (.22 + .56 * seed.x + .26 * streak + heat) * visible;
    alpha *= mix(surface.w, 1., max(.7 * dust, motion));
    alpha *= smoothstep(.0, .04, p.y) * (1. - lift);
    spark = vec4(tint, min(1., alpha));
    vec4 eye = modelViewMatrix * vec4(p, 1.);
    float scale = .5 * pixels * projectionMatrix[1][1] / max(.01, -eye.z);
    float diameter = .01 + .018 * seed.x + star * .018 + motion * .008;
    flare = smoothstep(.56, 1., star) * (.66 + .34 * flash);
    gl_PointSize = max(1.45, scale * diameter) * (1. + 4.6 * flare);
    gl_Position = projectionMatrix * eye;
  }
`;

export const sparkFragment = /* glsl */ `
  varying vec4 spark;
  varying float flare;

  void main() {
    vec2 q = (gl_PointCoord - .5) * 2.;
    float d = dot(q,q);
    float strength = 1. - smoothstep(.02, 1., d * (1. + flare * 24.));
    vec3 tint = spark.rgb;
    if (flare > .0) {
      float ray = exp(-64. * min(abs(q.x), abs(q.y))) * smoothstep(.64, .96, flare);
      strength += (.46 * exp(-4. * d) + ray * (1. - min(1., d))) * flare;
      tint = mix(vec3(1.,.12,.02), vec3(1.,.93,.68), smoothstep(.48, 1., strength));
    }
    gl_FragColor = vec4(tint, min(1., spark.a * strength));
    #include <colorspace_fragment>
  }
`;
