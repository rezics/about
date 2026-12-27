export const water = /* glsl */ `
varying vec3 vRay;
varying vec2 vClip;
uniform bool glass;
uniform sampler2D field;
uniform sampler2D sky;
uniform sampler2D mirror;
uniform float time;
uniform float progress;
uniform vec3 mode;
uniform vec2 sun;
uniform vec2 lens;
uniform vec2 post;
uniform vec4 contacts[3];
uniform float lastTouch;

#define dawn mode.x
#define dusk mode.y
#define night mode.z

vec2 angle(vec3 ray) {
  return vec2(atan(ray.x,-ray.z), max(ray.y,0.0));
}

vec3 air(vec2 p, float blur) {
  vec4 view = textureLod(sky, vec2((p.x + 1.97) / 3.7, p.y / 0.43), blur);
  // Draw the limb at canvas resolution. Alpha stores the lunar texture.
  float disc = 0.018 + 0.006*dusk - 0.005*night;
  float edge = 0.00065 + 0.003*blur;
  float shade = smoothstep(disc-edge,disc+edge,distance(p,sun));
  return mix(vec3(1.0,1.0,0.983)*view.a, view.rgb, shade);
}

vec2 wind(vec2 uv) {
  return texture2D(field, uv).rg * 2.0 - 1.0;
}

vec2 wakes(vec2 diff, float offset) {
  float r = max(0.01, length(diff));
  float flow = r - time * 0.29 + offset;
  float waves = sin(flow * 11.6) + 0.32 * sin(r * 22.0 - 6.5*time);
  float strength = 0.115 * exp(-0.56*r) * smoothstep(post.y-0.035,post.y+0.135,r) * (1.0 - smoothstep(1.64,2.26,r));
  return (diff/r) * waves * strength * (0.77 + 0.23*cos(flow*3.6));
}

vec3 water(vec3 ray) {
  float h = max(-ray.y, 0.001);
  vec2 point = cameraPosition.xz + ray.xz * (cameraPosition.y / h);
  float breakup = smoothstep(0.345, 0.55, progress);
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
  vec2 normal = transpose(flow) * slopes;
  vec3 scatter = dawn*vec3(0.475,0.602,0.649) + dusk*vec3(0.295,0.275,0.443) + night*vec3(0.022,0.068,0.141);
  vec3 submerged = vec3(0.0);
  if (progress > 0.41) {
    // The supports break free of the lake, leaving a widening train of
    // ripples. Tie their radius to the dolly so a rewind closes the lake.
    float radius = length(point + swell*0.14);
    float trail = radius - (progress-0.42)*27.0;
    float wave = (sin(trail*9.5) + 0.48*sin(trail*16.0)) * exp(-0.45 * trail*trail);
    float pulse = wave * smoothstep(0.45,0.59,progress) * (1.0 - smoothstep(0.66,0.85,progress));
    float depth = 0.56 + 0.43*texture2D(field,point/1190.0).b - 0.37*smoothstep(0.0,8.0,radius);
    submerged = mix(scatter*0.65,scatter,depth) + slopes.y*0.31 + 0.040*pulse;
  }
  if (h >= 0.81) return submerged;

  vec2 edge = vec2(abs(point.x) - post.x, point.y);
  vec2 circles = vec2(0.0);
  if (progress < 0.55) {
    circles = wakes(edge, 0.14*sign(point.x) + slopes.y*0.62);
    circles.x *= sign(point.x);
    normal += circles * (1.0 - breakup);
  }
  if (time-lastTouch < 2.4 && progress < .54) {
    for (int i = 0; i < 3; i++) {
      vec4 touch = contacts[i];
      float age = time-touch.z;
      if (age < 0. || age > 2.4) continue;
      vec2 d = point - touch.xy;
      float r = length(d);
      float trail = r - age*1.36;
      float wake = sin(trail*16.0) * exp(-6.0*trail*trail);
      wake *= smoothstep(.0,.11,age) * (1.-smoothstep(.12,2.4,age));
      normal += d/max(r,.04) * (.158*touch.w*wake) * (1.-breakup);
    }
  }
  vec3 n = normalize(vec3(normal.x, 1.0, normal.y));
  vec3 reflected = reflect(ray,n);
  vec2 coord = angle(reflected);
  float angleToNormal = clamp(-dot(ray,n), 0.0, 1.0);
  float fresnel = pow(1.0-angleToNormal, 2.6);
  vec3 skyColour = air(coord, 0.74 + 2.25*h);
  vec3 colour = mix(scatter, skyColour, fresnel + 0.15*(1.0-fresnel));

  // Short-lived, intense highlights among the broader sun path.
  vec2 delta = (coord - sun) * vec2(20.0, 5.6);
  vec3 light = dawn*vec3(0.98,0.925,0.78) + dusk*vec3(1.0,0.624,0.286) + night*vec3(0.48,0.67,0.99);
  colour += light * exp(-dot(delta,delta)) * (0.035 + 0.22*smoothstep(0.013,0.058,slopes.y));
  colour += light * (0.38 + 0.52*dusk) * exp(-11.0*dot(delta,delta));
  colour += 0.61 * (slopes.y + dot(circles, -ray.xz) * (1.0-breakup)) * (1.0-night*0.29);
  float overhead = smoothstep(0.36,0.81,h) * smoothstep(0.41,0.49,progress);
  colour = mix(colour, submerged, overhead);

  if (progress < 0.55) {
    // The reflection has zero travel from the waterline to the foot of
    // the sculpture. Perturb only the rest of the reflected light path.
    vec3 undisturbed = vec3(ray.x,h,ray.z);
    vec3 change = (reflected - undisturbed) * vec3(1.0,-1.0,1.0);
    float weight = clamp(point.y / max(0.1,cameraPosition.z),0.0,1.0);
    vec3 projected = mat3(viewMatrix) * (ray + change * (weight + 1.2*breakup));
    vec2 uv = vec2(1.0,-1.0) * lens * projected.xy / max(-projected.z,0.1) + 0.5;
    vec4 gate = texture2D(mirror, uv, -1.8);
    float strength = (1.0 - breakup) * smoothstep(-0.7,-0.4,point.y);
    vec3 reflection = sRGBTransferOETF(gate / max(0.003,gate.a)).rgb * gate.a;
    colour = mix(colour, reflection + colour * (1.0 - gate.a), strength * (0.41 + 0.46*fresnel));
    // Light catches narrow bands of the wakes around the two piers.
    float crest = dot(circles, -ray.xz);
    float glitter = smoothstep(0.025,0.064,crest + slopes.y*0.51) * smoothstep(0.006,0.043,crest);
    colour += light * glitter * (0.29 + 0.085*night) * (1.0-breakup);
    if (glass) {
      float caustic = sin(27.0*point.y + 11.0*slopes.y + 2.6*sin(edge.x*8.5 + point.y*1.5))
        + sin(point.y*11.2 + 38.0*slopes.x + edge.x*2.5);
      float pool = exp(-1.55*dot(edge,edge));
      colour += vec3(0.05,0.47,0.38) * pool * (1.0-breakup) * (0.27 + smoothstep(0.84,1.92,caustic));
    }
    float shadow = length(edge);
    colour *= 1.0 - (0.23*exp(-shadow*1.8) + 0.58*exp(-7.2*max(shadow-post.y,0.0))) * (1.0-breakup);
  }
  return colour;
}

void main() {
  vec3 ray = normalize(vRay);
  vec3 colour = ray.y > 0.0 ? air(angle(ray), 0.0) : water(ray);
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715)))) - 0.5;
  colour += grain * (0.011 + night*0.006);
  // Clip submerged post sections at the real water plane.
  gl_FragDepth = vRay.y < 0.0 ? min(1.0,0.5*(1.0-vClip.x-vClip.y*vRay.y/cameraPosition.y)) : 1.0;
  // Transmission samples a linear render target before the visible sRGB pass.
  gl_FragColor = sRGBTransferEOTF(vec4(clamp(colour,0.0,1.0),1.0));
  #include <colorspace_fragment>
}
`;
