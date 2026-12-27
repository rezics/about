export const water = /* glsl */ `
varying vec3 vRay;
varying vec2 vClip;
uniform bool glass;
uniform sampler2D field;
uniform sampler2D sky;
uniform sampler2D ink;
uniform sampler2D mirror;
uniform float time;
uniform float progress;
uniform vec3 mode;
uniform vec2 sun;
uniform vec2 lens;
uniform vec2 post;
uniform vec4 boat;
uniform vec4 contacts[3];
uniform float lastTouch;

#define dawn mode.x
#define dusk mode.y
#define night mode.z

vec2 angle(vec3 ray) {
  return vec2(atan(ray.x,-ray.z), max(ray.y,0.0));
}

vec3 air(vec2 p, float blur) {
  vec4 view = textureLod(sky, vec2((p.x + 1.97) / 3.7, p.y / .72), blur);
  // Draw the limb at canvas resolution. Alpha stores the lunar texture.
  float disc = 0.018 + 0.006*dusk - 0.005*night;
  float edge = 0.00065 + 0.003*blur;
  float shade = smoothstep(disc-edge,disc+edge,distance(p,sun));
  return mix(vec3(1.0,1.0,0.983)*view.a, view.rgb, shade);
}

// A mirrored ray crosses at the negative of the height seen by the
// direct camera. Both therefore see the same opening at the waterline.
float portal(vec3 ray, float width) {
  if (cameraPosition.z <= 0.) return 1.;
  if (ray.z >= 0.) return 0.;
  vec2 hit = abs(cameraPosition.xy - (cameraPosition.z/ray.z)*ray.xy);
  float inset = min(post.x - .045*hit.y - hit.x, 3.74 - hit.y);
  return smoothstep(-width, width, inset);
}

vec3 innerAir(vec2 p, float blur) {
  vec4 view = textureLod(ink, vec2(.5+p.x/3.2,p.y/.72), blur);
  float pulse = .83 + .17*cos(1.4*time + p.x*349. + p.y*235.);
  float dim = smoothstep(.56,.71,progress);
  float clear = mix(smoothstep(.025,.141,p.y),1.,dim);
  vec3 midnight = vec3(.017,.026,.105) + vec3(.033,.073,.131)*exp(-8.*p.y);
  return mix(view.rgb, midnight, dim) + vec3(.91,.88,.74)*view.a*pulse*clear;
}

vec2 wind(vec2 uv) {
  return texture2D(field, uv).rg * 2.0 - 1.0;
}

vec2 wakes(vec2 diff, float radius, float offset) {
  float r = max(0.01, length(diff));
  float flow = r - time * 0.29 + offset;
  float waves = sin(flow * 11.6) + 0.32 * sin(r * 22.0 - 6.5*time);
  float strength = 0.115 * exp(-0.56*r) * smoothstep(radius-0.035,radius+0.135,r) * (1.0 - smoothstep(1.64,2.26,r));
  return (diff/r) * waves * strength * (0.77 + 0.23*cos(flow*3.6));
}

// A pair of moving wave fronts starts at the bow, with finer waves
// joining from the stern. Work in boat lengths in the hull's own frame.
vec2 passage(vec2 point, vec2 chop, out float foam, out float shade) {
  vec2 forward = vec2(sin(boat.z), -cos(boat.z));
  vec2 across = vec2(-forward.y, forward.x);
  vec2 delta = (point - boat.xy) / boat.w;
  float x = dot(delta, across);
  float y = -dot(delta, forward);
  shade = .72 * exp(-34.*x*x - 7.1*y*y);
  float start = y + .46;
  float wash = sin(8.2*y - 3.5*x - 2.7*time + .95*chop.y);
  float bow = abs(x) - (.34-.035*y)*start;
  float stern = abs(x) - .18*(y-.29) - .071;
  float wave = bow + .044*chop.x + .018*wash;
  float second = stern + .052*chop.y - .025*wash;
  float rise = smoothstep(-.045,.18,start) * (1.-smoothstep(.34,2.49,start));
  float trail = smoothstep(.26,.62,y) * (1.-smoothstep(.56,2.86,y));
  float ridge = exp(-53.*wave*wave) * rise;
  float furrow = exp(-74.*second*second) * trail;
  float bowWave = cos(51.*wave) * ridge;
  float sternWave = cos(63.*second) * furrow;
  float eddy = sin(31.*y - 9.*time + 8.*chop.y) * exp(-15.*x*x) * trail;
  float line = .44*exp(-950.*wave*wave)*rise + .215*exp(-620.*second*second)*trail;
  foam = line*(.62+.33*wash)*smoothstep(-.59,.16,chop.y) + .089*max(eddy,0.);
  return (sign(x)*across + .27*forward) * (.078*bowWave + .049*sternWave) + .034*eddy*forward;
}

vec3 water(vec3 ray) {
  float h = max(-ray.y, 0.001);
  vec2 point = cameraPosition.xz + ray.xz * (cameraPosition.y / h);
  vec2 current = vec2(0.51, -0.86);
  mat2 flow = mat2(-current.y, current.x, -current.x, -current.y);
  vec2 p = flow * point;
  vec2 swell = wind(p/17.0 + vec2(0.002,0.034)*time);
  vec2 q = p + swell*0.128;
  vec2 ripples = wind(q/6.8 + vec2(-0.004,0.064)*time) +
    0.62 * wind(q/3.32 + vec2(0.031,-0.061)*time) +
    0.31 * wind(q/1.24 + vec2(0.024,0.11)*time);
  // A subpixel wave near the horizon cannot reflect a distinct fragment.
  // Fade it out before the derivatives of the plane intersection diverge.
  vec2 slopes = (0.041*swell + 0.057*ripples) * smoothstep(0.004,0.022,h);
  float dim = smoothstep(.56,.71,progress);
  vec2 normal = transpose(flow) * slopes;
  vec2 postOffset = vec2(abs(point.x) - post.x, point.y);
  vec2 braceOffset = vec2(postOffset.x, abs(point.y) - 1.16);
  vec2 circles = vec2(0.);
  float shadow = 0.;
  if (dot(postOffset,postOffset) < 16.) {
    circles = wakes(postOffset, post.y, .14*sign(point.x) + .62*slopes.y);
    circles += .69*wakes(braceOffset,.155,.49*sign(point.y) + .48*slopes.x)*vec2(1.,sign(point.y));
    circles.x *= sign(point.x);
    float dist = min(length(postOffset)-post.y, length(braceOffset)-.155);
    shadow = .165*exp(-max(dist,0.)*1.8) + .59*exp(-7.2*max(dist,0.));
  }
  float foam = 0.;
  if (boat.w > .02 && distance(point,boat.xy) < 3.4*boat.w) {
    float hull;
    circles += passage(point, swell*.5 + ripples*.66, foam, hull);
    shadow = max(shadow,hull);
  }
  normal += circles;
  if (time-lastTouch < 2.4) {
    for (int i = 0; i < 3; i++) {
      vec4 touch = contacts[i];
      float age = time-touch.z;
      if (age < 0. || age > 2.4) continue;
      vec2 d = point - touch.xy;
      float r = length(d);
      float trail = r - age*1.36;
      float wake = sin(trail*16.0) * exp(-6.0*trail*trail);
      wake *= smoothstep(.0,.11,age) * (1.-smoothstep(.12,2.4,age));
      normal += d/max(r,.04) * (.158*touch.w*wake);
    }
  }
  vec3 n = normalize(vec3(normal.x, 1.0, normal.y));
  vec3 reflected = reflect(ray,n);
  vec2 coord = angle(reflected);
  float angleToNormal = clamp(-dot(ray,n), 0.0, 1.0);
  float fresnel = pow(1.0-angleToNormal, 2.6);
  vec3 change = (reflected - vec3(ray.x,h,ray.z))*vec3(1.,-1.,1.);
  float toGate = max(.01,cameraPosition.z);
  float pillar = clamp(point.y/toGate,0.,1.);
  float inside = portal(ray + change*pillar, .013+.109*pillar);
  float blur = .74 + 2.25*h;
  vec3 scatter = dawn*vec3(.475,.602,.649) + dusk*vec3(.295,.275,.443) + night*vec3(.022,.068,.141);
  vec3 light = dawn*vec3(.98,.925,.78) + dusk*vec3(1.,.624,.286) + night*vec3(.48,.67,.99);
  vec3 skyColour = vec3(0.);
  vec3 glow = vec3(0.);
  if (inside < 1.) {
    skyColour = air(coord, blur);
    vec2 delta = (coord - sun) * vec2(20., 5.6);
    glow = light * exp(-dot(delta,delta)) * (.035 + .22*smoothstep(.013,.058,slopes.y));
    glow += light * (.38+.52*dusk) * exp(-11.*dot(delta,delta));
  }
  if (inside > 0.) {
    skyColour = mix(skyColour, innerAir(coord, blur + 1.35*(1.-smoothstep(.0,.058,h))), inside);
    float deep = texture2D(field,point/1420.).b;
    scatter = mix(scatter, vec3(.013,.057,.167) + deep*vec3(.0,.076,.091), inside);
    light = mix(light, vec3(.83,.87,1.), inside);
    // Fine highlights continue the reflection of the golden moon across
    // facets of the water too small to resolve in the mirror.
    scatter = mix(scatter,vec3(.011,.025,.084),dim);
    vec3 toMoon = normalize(vec3(1.4-point.x,4.85,-29.85-point.y));
    vec3 delta = (reflected-toMoon)*vec3(12.,4.2,10.);
    float shine = exp(-dot(delta,delta)) * (1.-smoothstep(.56,.65,progress));
    float pier = min(abs(coord.x+.67),min(abs(coord.x+.452),abs(coord.x-.54)));
    float harbour = exp(-34.*pier - 6.7*coord.y)*smoothstep(.009,.069,dot(normal,ray.xz));
    glow = mix(glow, vec3(1.,.647,.238)*(shine*(.096+.42*smoothstep(.005,.052,slopes.y)) + .77*harbour*(1.-dim)),inside);
  }
  vec3 colour = mix(scatter, skyColour, fresnel + .15*(1.-fresnel));
  colour += .61*(slopes.y + dot(circles, -ray.xz))*(1.-.29*max(night,inside))*(1.-.58*dim);

  if (progress < .91) {
    // The reflected light travels a shorter way between the waterline
    // and a nearby column or keel than it does to the distant islands.
    float weight = mix(pillar, .73, smoothstep(.0,2.5,-point.y));
    if (boat.w > .02) {
      vec2 keel = point - boat.xy;
      float alongside = abs(dot(keel,vec2(ray.z,-ray.x)));
      float aft = -dot(keel,ray.xz)/boat.w;
      float reach = max(.0,aft*boat.w);
      float influence = (1.-smoothstep(.14,.56,alongside/boat.w))
        * smoothstep(-.46,-.17,aft) * (1.-smoothstep(.48,1.37,aft));
      weight = mix(weight, reach/(reach + cameraPosition.y/h), influence);
    }
    vec3 projected = mat3(viewMatrix) * (ray + change*weight);
    vec2 uv = vec2(1.,-1.) * lens * projected.xy / max(-projected.z,.1) + .5;
    vec4 scene = texture2D(mirror, uv, -1.8);
    vec3 reflection = sRGBTransferOETF(scene/max(.003,scene.a)).rgb * scene.a;
    float strength = (.41+.46*fresnel) * (1.-.68*dim) * (1.-smoothstep(.86,.91,progress));
    colour = mix(colour, reflection + colour*(1.-scene.a), strength);
    if (glass && dot(postOffset,postOffset) < 5.) {
      float caustic = sin(27.*point.y + 11.*slopes.y + 2.6*sin(postOffset.x*8.5 + point.y*1.5))
        + sin(point.y*11.2 + 38.*slopes.x + postOffset.x*2.5);
      float pool = exp(-1.55*dot(postOffset,postOffset));
      colour += vec3(.05,.47,.38)*pool*(.27 + smoothstep(.84,1.92,caustic));
    }
  }
  float crest = dot(circles,-ray.xz);
  float glitter = smoothstep(.025,.064,crest + slopes.y*.51) * smoothstep(.006,.043,crest);
  colour += light*(glitter*(.29+.085*max(inside,night)) + foam) + glow;
  return colour * (1.-shadow);
}

void main() {
  vec3 ray = normalize(vRay);
  vec3 colour;
  if (ray.y > 0.) {
    float inside = portal(ray,.006);
    vec2 coord = angle(ray);
    colour = inside == 1. ? innerAir(coord,0.) : mix(air(coord,0.),innerAir(coord,0.),inside);
  } else colour = water(ray);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715)))) - 0.5;
  colour += grain * .013;
  // Clip submerged post sections at the real water plane.
  gl_FragDepth = vRay.y < 0.0 ? min(1.0,0.5*(1.0-vClip.x-vClip.y*vRay.y/cameraPosition.y)) : 1.0;
  // Transmission samples a linear render target before the visible sRGB pass.
  gl_FragColor = sRGBTransferEOTF(vec4(clamp(colour,0.0,1.0),1.0));
  #include <colorspace_fragment>
}
`;
