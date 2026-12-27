// Paint a cylindrical view once per lighting setup. Coordinates are azimuth
// and sine of elevation. The lake reads this same sky along reflected rays.
const atmosphere = /* glsl */ `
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

`;

export const sky = /* glsl */ `${atmosphere}
void main() {
  vec2 p = vec2(vUv.x * 3.7 - 1.97, vUv.y * .72);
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

// A second panorama stays fixed behind the gate for the whole crossing.
// Leave enough headroom for the upward look toward the distant islands.
export const inkSky = /* glsl */ `${atmosphere}
void main() {
  vec2 p = vec2((vUv.x - .5) * 3.2, vUv.y * .72);
  float h = p.y;
  float azimuth = p.x - .07;
  vec3 high = vec3(.017, .019, .129);
  vec3 blue = vec3(.037, .138, .391);
  vec3 peacock = vec3(.012, .493, .647);
  float wash = clouds(p * vec2(3.1, 7.4) + 17.1);
  vec3 colour = mix(high, blue, exp(-4.8 * max(.0, h - .135 + .1 * wash)));
  colour = mix(colour, peacock, .91 * exp(-9.8*h) * (.56 + .87*wash));

  // Sweep broken strokes from either shore. The warm undersides fade
  // with height, revealing a second layer of finer strands behind.
  float curl = wash * .078 + .027*cos(azimuth*7.0) - .168*sqrt(azimuth*azimuth + .045);
  vec2 q = vec2(p.x, h + curl);
  float bank = clouds(q * vec2(4.3, 22.) + vec2(17.,4.1));
  float veil = clouds(q * vec2(12., 67.) + vec2(wash*4.5,bank*1.84));
  float silk = clouds(q * vec2(35., 210.) + veil*3.2);
  float brush = .54*bank + .34*veil + .12*silk;
  float cloud = smoothstep(.48,.725,brush);
  float lower = smoothstep(.42,.61,brush) * (1.-smoothstep(.56,.69,brush));
  float duskGlow = exp(-3.8*abs(azimuth));
  vec3 gold = vec3(1.,.662,.307);
  vec3 jade = vec3(.060,.59,.739);
  vec3 edge = mix(jade, gold, exp(-8.6*h) * (.52 + .6*duskGlow));
  colour = mix(colour, vec3(.043,.064,.208), cloud*.72);
  colour = mix(colour, edge, lower*(.18+.76*silk) * exp(-3.8*h));

  // A narrow line of gilt remains where the last light meets the sea.
  float horizon = exp(-h * (25. + 16.*wash));
  colour = mix(colour, vec3(.722,.394,.357), exp(-10.*h) * (.14+.37*duskGlow));
  colour = mix(colour, gold, horizon*(.38+.64*duskGlow));
  float shores = smoothstep(.05, .55, abs(azimuth));
  vec3 spur = vec3(.015,.062,.199);
  colour = mix(colour, spur, .77*ridge(p.x,h,141.,.008+.037*shores,.175));
  colour = mix(colour, jade, .42*silk*exp(-32.*h));
  colour = mix(colour, spur*.54, .94*ridge(p.x,h,67.,.003+.023*shores,.129));
  // Distant lights collect at the foot of the islands. Preserve a
  // dark band of water on the horizon between the lights and their wakes.
  float haven = exp(-38.*abs(p.x+.67)) + .72*exp(-27.*abs(p.x+.452))
              + .56*exp(-31.*abs(p.x-.54));
  vec3 fog = mix(vec3(.111,.495,.593),gold,min(1.,.28 + duskGlow + haven));
  float mist = noise(vec2(p.x*13., h*118.));
  colour += fog * horizon * (.22 + .32*haven) * (.65+.79*mist);
  float pier = floor(p.x*98.);
  vec4 lot = textureLod(field, vec2(pier+.5,68.5)/256.,0.);
  float road = .0028 + .006*lot.b;
  vec2 light = vec2(fract(p.x*98.)-.16-.68*lot.r, (h-road)*71.);
  float lights = smoothstep(.707, .985, lot.a + .73*haven) * smoothstep(.11,.29,abs(azimuth));
  lights *= exp(-83.*dot(light,light)) + .27*exp(-18.*dot(light,light));
  colour += lights*vec3(1.,.75,.324)*(.44+.705*lot.g);
  float pinpoints = stars(p*41.) + .66*stars(p*93.) + .4*stars(p*146.);
  float clear = (1.-.78*cloud)*(1.-smoothstep(.60,.72,h));
  gl_FragColor = vec4(colour, pinpoints*clear);
}`;
