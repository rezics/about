import { shared } from '../characters';
import { tie } from '../architecture';

const path = /* glsl */ `
  ${shared}
  float unwrap(vec3 p) {
    return smoothstep(.038,.169,progress+.018*(p.y-4.)-.003*p.x+.006*sin(3.*p.x+p.y*6.7));
  }
  vec3 driftPaper(vec3 p, float phase, float length) {
    p.x += length*length*.033*sin(phase*41.+clock*1.91);
    p.z += length*.084*sin(phase*36.+clock*1.65+length);
    return p;
  }
`;

export const coreVertex = /* glsl */ `
  ${path}
  uniform float metal;
  varying vec3 point, face;
  void main() {
    point = metal>2.5 ? driftPaper(position,uv.x,uv.y) : position;
    face = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.);
  }
`;

export const coreFragment = /* glsl */ `
  ${path}
  uniform float metal;
  varying vec3 point, face;
  void main() {
    vec3 p = point;
    vec3 n = normalize(face);
    vec3 eye = normalize(cameraPosition-p);
    float rim = pow(1.-abs(dot(n,eye)),2.4);
    float thread = p.y- .51*pow(abs(p.x)/3.95,2.55);
    bool bar = p.y>4.74 || (p.y>${tie.y} && p.y<${tie.y + tie.height});
    vec2 line = vec2(p.x+.82*p.z,p.y);
    if (bar) line = vec2(p.x,p.y>4.74 ? thread+.56*p.z : p.y+.76*p.z);
    else if (abs(p.x)>1.62 && abs(p.x)<2.69) line.x = atan(n.x,n.z)*.223;
    vec2 grid = line * vec2(15.3,14.1);
    vec2 cell = floor(grid);
    float seed = hash21(cell);
    float noise = hash21(floor(p.xy*163.)+floor(p.zy*163.)*19.63);
    float coarse = hash21(floor(p.xy*34.)-floor(p.zy*34.));
    float dissolve = unwrap(p);
    float contact = p.y - swell(p.xz + vec2(.057,-.101)*clock);
    if (contact < .38*(noise+.48*seed)-.026) discard;
    if (dissolve>.12+.48*seed+.32*noise || p.y < .06*noise) discard;
    float light = max(0.,dot(n,vec3(-.42,.56,.71)));
    float edge = smoothstep(.51,.91,max(abs(n.y),abs(n.x)))*.36;
    float burn = .5+.5*sin(line.y*4.+line.x*3.+1.67*coarse-clock*.67);
    float lineInk = letter(fract(grid)*vec2(1.,-1.)+vec2(0.,1.),floor(128.*seed));
    float density = smoothstep(.041,.159,length(fwidth(grid)));
    float dust = (noise*.78 + .22*coarse);
    float shoji = mix(max(.074*coarse,lineInk)*(.32+.73*seed),dust*.64,density*.55);
    float reflectivity = .78*pow(dust,4.)+shoji;
    float ignited = rim*.47 + edge + .32*burn;
    float glow = (.21+.92*light)*(.42+.72*ignited);
    vec3 base = vec3(.047,.046,.116);
    vec3 tint = mix(vec3(1.,.174,.097),vec3(1.,.75,.45),clamp(.13+burn*.63+edge,0.,1.));
    vec3 ink = base+tint*(.026*glow+glow*reflectivity*1.38);
    if (metal==1.) ink = vec3(.026,.05,.104)+vec3(.42,.68,.95)*(.54+.64*rim)*reflectivity;
    if (metal==2.) ink = vec3(1.,.48,.27)*(.34+.66*light+.29*rim)*(.4+.83*noise);
    if (metal==3.) ink = vec3(1.,.975,.859)*(.71+.16*noise+.36*light);
    ink += vec3(.14,.33,.42)*rim*rim*(.36+noise);
    ink = mix(vec3(.135,.265,.49),ink,smoothstep(.03,.83,contact));
    gl_FragColor = sRGBTransferEOTF(vec4(ink,1.));
    #include <colorspace_fragment>
  }
`;

export const sparkVertex = /* glsl */ `
  ${path}
  attribute vec4 surface;
  attribute vec2 seed;
  varying vec4 glow;
  varying vec3 shape;

  void main() {
    vec2 salt = vec2(hash21(seed+.02),hash21(seed.yx));
    float flare = pow(salt.y,13.);
    float grit = pow(salt.x,4.7);
    float fall = unwrap(position);
    float release = smoothstep(.036,.995,fall*.74+seed.x*.58-.12);
    float phase = seed.y*124.91 + clock*(.72+salt.x*.42);
    float phase2 = salt.y*399.1 + clock*.39;
    float cycle = fract(salt.y*41.+.043*clock);
    float wind = smoothstep(.816,1.,seed.y);
    float motes = wind*cycle;
    float spark = .72+.28*sin(phase*2.);
    vec3 v = position;
    v += surface.xyz*(.007+.025*seed.x+.116*grit*grit+.67*motes);
    v.y += .86*motes + (grit*.047+.44*motes)*sin(phase);
    v.x += (grit*.106+1.69*motes)*cos(phase2);
    v.z += motes*.74;
    float tear = fall*release;
    v += tear*vec3(sign(v.x)*.67+1.89*sin(phase),.71+cos(phase2*1.8),.72+1.54*cos(phase));
    vec4 eye = modelViewMatrix * vec4(v,1.);
    vec4 clip = projectionMatrix*eye;
    vec2 uv = clip.xy/max(.11,clip.w);
    vec2 d = (uv-pointer.xy)*vec2(windowSize.x/windowSize.y,1.);
    float heat = pointer.z*exp(-3.5*length(d));
    clip.xy += d*heat*.53*clip.w;
    gl_Position = clip;
    float pixels = windowSize.y*projectionMatrix[1][1]*.5 / max(.42,-eye.z);
    float size = clamp((.013+salt.x*.014)*pixels,1.05,13.);
    float big = step(.931,salt.x)*step(seed.y,.91);
    size = mix(size,clamp((.069+.035*fall)*pixels,4.,26.),big);
    float shine = pow(flare,3.)*(1.-big)*spark;
    size *= 1.+.51*release*fall;
    gl_PointSize = size*windowSize.z*(1.+9.*shine);
    shape = vec3(big,floor(seed.x*128.),shine);
    float key = dot(surface.xyz,vec3(-.51,.57,.64));
    float brilliance = (.49+.59*max(0.,key))*(.42+.67*seed.y);
    float vein = cos(position.x*3.2 + position.y*5. +3.*sin(position.z*3.+clock*.43));
    float gold = smoothstep(.15,.89,salt.y+.26*vein);
    vec3 ink = mix(vec3(1.,.372,.196),vec3(1.,.955,.794),gold);
    ink = mix(ink,vec3(.61,.86,1.),.93*step(.84,seed.x));
    ink += .31*spark*flare+.28*fall+.44*heat;
    float alpha = (.53+1.1*brilliance+.32*heat)*spark;
    alpha *= mix(1.,1.-smoothstep(.3,1.,cycle),wind);
    alpha *= mix(surface.w,1.,max(motes,fall))*(1.-smoothstep(.32,1.,fall));
    float contact = v.y - swell(v.xz + vec2(.057,-.101)*clock);
    alpha *= smoothstep(-.17,.29,contact);
    ink += .32*exp(-abs(contact)*2.);
    glow = vec4(ink,min(1.,alpha)*.85);
  }
`;

export const sparkFragment = /* glsl */ `
  ${shared}
  varying vec4 glow;
  varying vec3 shape;
  void main() {
    if (glow.a<.01) discard;
    vec2 q = (gl_PointCoord-.5)*2.;
    float d = dot(q,q);
    float strength;
    if (shape.x>.5) {
      strength = letter(gl_PointCoord,shape.y)*1.5;
    } else {
      strength = 1.-smoothstep(.02,1.,d*(1.+shape.z*65.));
      float ray = exp(-28.*min(abs(q.x),abs(q.y)))*smoothstep(.53,.97,shape.z);
      strength += (.29*exp(-3.7*d) + ray*(1.-min(1.,d)))*shape.z;
    }
    gl_FragColor = sRGBTransferEOTF(vec4(glow.rgb,min(1.,glow.a*strength)));
    #include <colorspace_fragment>
  }
`;
