// Paint a cylindrical view once per lighting setup. Coordinates are azimuth
// and sine of elevation. The lake reads this same sky along reflected rays.
export const sky = /* glsl */ `
varying vec2 vUv;
uniform sampler2D field;
uniform vec2 sun;
uniform vec3 mode;

#define dawn mode.x
#define dusk mode.y
#define night mode.z

float noise(vec2 p) {
  vec2 f = fract(p);
  return textureLod(field, (floor(p) + f*f*(3.0-2.0*f) + 0.5) / 256.0, 0.0).b;
}

float clouds(vec2 p) {
  mat2 turn = mat2(1.86, 0.87, -0.87, 1.86);
  float n = 0.48 * noise(p);
  p = turn * p;
  n += 0.27 * noise(p);
  p = turn * p;
  n += 0.14 * noise(p);
  p = turn * p;
  return n + 0.075 * noise(p) + 0.035 * noise(turn*p);
}

float stars(vec2 p) {
  vec4 n = textureLod(field, (floor(p) + 0.5) / 256.0, 0.0);
  vec2 delta = fract(p) - (n.rb * 0.7 + 0.15);
  float g = dot(delta,delta);
  return smoothstep(0.898, 1.0, n.a) * (1.35*exp(-275.0*g) + 0.18*exp(-39.0*g));
}

// Layered broken ridgelines, separated by low bands of fog.
float ridge(float x, float h, float key, float base, float size) {
  if (h > base + 0.65*size) return 0.0;
  vec2 p = vec2(x * 4.7, key);
  float profile = clouds(p) + 0.09 * clouds(12.0*p) + 0.026 * noise(p * 87.6);
  float peak = base + size * (profile - 0.49);
  float mask = 1.0 - smoothstep(peak - 0.0009, peak + 0.0009, h);
  float valley = smoothstep(0.0, 0.017 + 0.32 * size, h);
  float trees = noise(vec2((x + h*0.3) * 107.0, key + h * 69.0));
  return mask * mix(0.33, 1.0, valley) * (0.936 + 0.064*trees);
}

void main() {
  vec2 p = vec2(vUv.x * 3.7 - 1.97, vUv.y * 0.43);
  float x = p.x;
  float h = p.y;
  vec2 delta = p - sun;
  float radius = length(delta);
  float glow = exp(-2.25 * radius);
  vec3 high = dawn*vec3(0.564,0.738,0.815) + dusk*vec3(0.405,0.425,0.640) + night*vec3(0.012,0.019,0.092);
  vec3 belt = dawn*vec3(0.971,0.956,0.908) + dusk*vec3(0.996,0.667,0.544) + night*vec3(0.125,0.213,0.345);
  vec3 low = dawn*vec3(1.0,0.950,0.850) + dusk*vec3(1.0,0.860,0.612) + night*vec3(0.34,0.465,0.56);
  vec3 highlight = dawn*vec3(1.0,0.983,0.920) + dusk*vec3(1.0,0.875,0.668) + night*vec3(0.565,0.76,1.0);
  vec3 sky = mix(high, belt, exp(-6.2 * max(h-0.028, 0.0)));
  sky = mix(sky, low, glow * exp(-6.0*h));
  sky += (0.057 + 0.105 * dusk) * glow * highlight;
  if (night > 0.0) sky += (stars(p*56.0) + stars(p*118.0)*0.56) * highlight * smoothstep(0.045, 0.2, h);

  // Two winds, one combing the high cirrus and one accumulating in the pass.
  vec2 q = p * vec2(4.8, 14.0) + vec2(4.3*dusk, 6.4*night);
  float rolls = clouds(q);
  float silk = clouds(q*vec2(1.65,2.6) + 2.7*rolls);
  float threads = clouds(q*vec2(6.7,9.2) + 6.9*silk);
  float vapour = smoothstep(0.38, 0.81, 0.26*rolls + 0.49*silk + 0.25*threads);
  vec3 shade = dawn*vec3(0.75,0.835,0.87) + dusk*vec3(0.605,0.50,0.637) + night*vec3(0.012,0.018,0.06);
  sky = mix(sky, shade, smoothstep(0.57,0.78,silk) * smoothstep(0.04,0.33,h) * 0.65);
  sky = mix(sky, highlight, vapour * (0.54 + 0.18*dusk - 0.42*night));

  float disc = 0.018 + 0.006*dusk - 0.005*night;
  vec3 halo = dawn*vec3(1.00,0.97,0.89) + dusk*vec3(1.0,0.58,0.24) + night*vec3(0.36,0.66,1.0);
  sky = mix(sky, halo, (0.64 - 0.36*night) * exp(-5.9 * radius));
  sky += halo * (0.024 + 0.38*dusk + 0.22*night) * exp(-34.0 * max(0.0, radius - disc*0.4));
  float moon = night > 0.0 && radius < 0.015 ? 0.26 * clouds(delta * 159.0) : 0.0;

  // Keep the central valley open to the light, with nearer wooded spurs
  // entering the frame at the edges.
  float pass = smoothstep(0.05, 0.49, abs(delta.x));
  vec3 stone = dawn*vec3(0.355,0.552,0.620) + dusk*vec3(0.270,0.238,0.366) + night*vec3(0.009,0.017,0.064);
  float mist = clouds(p*vec2(19.2,103.0) + 2.9*rolls);
  sky = mix(sky, stone, 0.36 * ridge(x,h,43.1,0.044+0.028*pass,0.178));
  sky = mix(sky, stone, 0.46 * ridge(x,h,95.6,0.008+0.035*pass,0.153));
  sky = mix(sky, low, 0.66 * smoothstep(0.35, 0.69, mist) * exp(-7.0*h));
  sky = mix(sky, stone, 0.68 * ridge(x,h,173.8,0.009+0.010*pass,0.081));
  sky = mix(sky, stone*0.68, 0.70 * ridge(x,h,111.5,-0.02+0.026*pass,0.042));
  sky = mix(sky, low, 0.33 * exp(-65.0*h));
  sky = mix(sky, highlight, (0.47 + dawn*0.23) * exp(-4.8*abs(delta.x)) * exp(-10.0*h));
  gl_FragColor = vec4(sky, 1.0 - moon - 0.025*vapour);
}
`;
