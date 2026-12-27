import { crank, drawbar, stack, wheelRadius } from './engine';
import { connecting, coupling, piston, rim } from './plot';

const common = /* glsl */ `
  uniform float clock, travel, night, opacity, density, height, dpr, detail;
  varying vec4 tint;
  varying float letter;
  float sizeAt(vec4 view) {
    return .5 * height * projectionMatrix[1][1] * length(modelViewMatrix[1].xyz) / max(.001, -view.z);
  }
  float hash(float v) {
    return fract(v * 1234.847);
  }
`;

export const train = /* glsl */ `
  ${common}
  attribute vec4 paint;
  attribute vec3 facing, motion;
  const float r = ${wheelRadius};
  const float center = ${crank};
  const float arm = ${drawbar};
  mat2 spin(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c,s,-s,c);
  }
  vec3 ink(float mode, float t, float shine) {
    vec3 day = mix(vec3(.029,.081,.19),vec3(.07,.194,.325), t);
    vec3 evening = mix(vec3(.166,.332,.56),vec3(.77,.893,1.), .15+.45*t+.4*shine);
    if(mode == 1.) {
      day = mix(vec3(.052,.12,.23),vec3(.13,.308,.502),t);
      evening = mix(vec3(.44,.694,.90),vec3(1.),.48*t+.52*shine);
    }
    if(mode == 2.) {
      day = vec3(.71,.346,.075) * (.71+.34*t);
      evening = mix(vec3(1.,.44,.11),vec3(1.,.947,.642),t);
    }
    if(mode == 3.) {
      day = vec3(.829,.115,.054);
      evening = mix(vec3(.85,.154,.025),vec3(1.,.557,.21), t);
    }
    if(mode >= 4.) {
      day = mix(vec3(.59,.248,.085), vec3(.96,.534,.149),t);
      evening = mix(vec3(1.,.572,.204),vec3(1.,1.,.784),t);
    }
    return mix(day,evening,mode >= 2. ? night : smoothstep(.47,.76,night));
  }
  void main() {
    vec3 pos = position;
    float phase = step(pos.z,0.)*1.57079633;
    float gear = motion.x;
    if(gear == ${rim}.) {
      vec2 pivot = vec2(motion.y,motion.z);
      pos.xy = pivot + spin(phase - travel/motion.z)*(pos.xy-pivot);
    } else if(gear > 0.) {
      float angle = phase - travel/r;
      vec2 pin = .126 * vec2(cos(angle), sin(angle));
      float reach = sqrt(arm*arm-pin.y*pin.y);
      if(gear == ${coupling}.) pos.xy += pin;
      if(gear == ${connecting}.) {
        vec2 v = pos.xy - vec2(center,r);
        pos.xy += pin + mat2(reach,-pin.y,pin.y,reach)*v/arm-v;
      }
      if(gear == ${piston}.) pos.x += pin.x+reach-arm;
    }
    vec4 view = modelViewMatrix * vec4(pos, 1.);
    gl_Position = projectionMatrix * view;
    float px = sizeAt(view);
    float seed = paint.w;
    float side = dot(facing, facing) < .5 ? 1. : smoothstep(-.12, .17, dot(normalize(normalMatrix*facing), normalize(-view.xyz)));
    float facingWeight = .035 + .965*side;
    float shine = clamp((pos.y-.34)*1.9,0.,1.);
    float alpha = opacity*paint.z*facingWeight*(.73+.27*hash(seed));
    tint = vec4(ink(paint.x,hash(seed+.33),shine),alpha);
    float size = clamp(2.59 * pow(px/330., .50),1.26,4.4);
    gl_PointSize = size * (.74+.57*hash(seed*.371)) * paint.y * dpr * density;
    letter = 0.;
    if(paint.x >= 5.) {
      letter = paint.x == 5. ? -1. : -2.;
      gl_PointSize = dpr * clamp((letter == -1. ? .45 : .225) * px,3.4,218.);
      tint.a = opacity*paint.z*side;
    } else {
      // Give the hull more weight in silhouette, retaining the running lamps.
      float keep = .013 + px / 122.;
      tint.a *= 1.-smoothstep(.86*keep,1.14*keep,seed);
      if(tint.a < .004) gl_Position = vec4(2.,2.,2.,1.);
      if(paint.x == 4.) gl_PointSize *= 1.22;
      float glyph = detail * smoothstep(85.,238.,px);
      if(hash(seed*.506) < .041*glyph && paint.z > .65) {
        gl_PointSize = dpr*clamp(px*.037,6.,20.);
        letter = 1.+floor(hash(seed*.419)*32.);
      }
    }
  }
`;

export const steam = /* glsl */ `
  ${common}
  void main() {
    float t = fract(position.x + clock*.173);
    float seed = position.y;
    float a = position.z*6.2831853 + t*8. + .52*clock;
    float puff = 34.*t - 5.88*clock;
    float age = t + .018 * sin(puff)*smoothstep(0.,.053,t);
    float radius = (.014 + .53*(1.-exp(-3.6*age)))*sqrt(seed)*(.82+.18*cos(puff+.37));
    float curve = pow(age,1.52);
    vec3 p = vec3(
      ${stack} - curve*5.95 + radius*(hash(seed*.93)-.5),
      1. + .474*(1.-exp(-8.*age)) + age*.408,
      0.
    );
    p.y += radius*cos(a) + .112*age*sin(puff*.66);
    p.z += radius*sin(a) + age*.129*cos(puff*.35);
    vec4 view = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix*view;
    float px = sizeAt(view);
    float weight = opacity*(.33+.58*hash(seed))*(1.-smoothstep(.28,1.,t))*(.91-.17*t);
    vec3 color = mix(vec3(.071,.142,.262),mix(vec3(.318,.632,.867),vec3(.907,.973,1.),seed),night);
    tint = vec4(color,weight);
    gl_PointSize = dpr*density * clamp((.65+.85*hash(seed*.136))*pow(px/280.,.47)*2.,1.12,4.35);
    letter = 0.;
    if(seed > .925 && detail > .05 && px > 80. && t>.063) {
      letter = 1.+floor(hash(seed*.37)*32.);
      gl_PointSize = dpr * clamp(px*(.022+.04*t),6.,23.);
      tint.a = min(1.,tint.a*1.5);
    }
    float keep = .014+px/97.;
    tint.a *= 1.-smoothstep(.82*keep,1.18*keep,hash(seed*.41));
  }
`;

export const fragment = /* glsl */ `
  uniform sampler2D typecase;
  varying vec4 tint;
  varying float letter;
  void main() {
    vec2 xy = gl_PointCoord-.5;
    float d = dot(xy,xy);
    vec3 rgb = tint.rgb;
    float alpha = tint.a;
    if(letter > .5) {
      float tileId = floor(letter + .5) - 1.;
      vec2 tile = vec2(mod(tileId,8.),floor(tileId/8.));
      vec2 uv = (tile + clamp(gl_PointCoord,.037,.963)) / vec2(8.,4.);
      alpha *= texture2D(typecase,vec2(uv.x,1.-uv.y)).r;
    } else if(letter < -.5) {
      float shine = letter > -1.5 ? 1. : .42;
      float fire = exp(-36.*d);
      float ray = exp(-132.*min(abs(xy.x),abs(xy.y)))*exp(-12.*d);
      rgb = mix(vec3(1.,.437,.108),vec3(1.,.98,.851),exp(-143.*d));
      alpha *= shine*(.157*exp(-12.*d)+.37*fire+.68*exp(-490.*d)+ray*.84);
    } else {
      alpha *= 1.-smoothstep(.061,.25,d);
    }
    if(alpha < .006) discard;
    gl_FragColor = vec4(rgb,min(1.,alpha));
  }
`;
