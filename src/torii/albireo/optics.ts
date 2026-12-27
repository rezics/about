export const fragmentShader = /* glsl */ `
  uniform vec2 uViewport;
  uniform sampler2D uSky;
  uniform vec3 uBlue;
  uniform vec3 uGold;
  uniform mat3 uSapphire;
  uniform mat3 uTopaz;
  uniform vec2 uKey;
  uniform vec3 uStar;
  uniform float uOpacity;
  varying vec2 vPoint;

  const vec3 ice = vec3(.09, .51, 1.);
  const vec3 sun = vec3(1., .56, .077);
  const vec3 spectral = vec3(-1., 0., 1.);

  float sq(float x) { return x * x; }
  float fall(float x) { return 1. / (1. + x*x); }
  float ramp(float a, float b, float x) { return 1. - smoothstep(a, b, x); }

  // Give a line narrower than a pixel a wider, fainter footprint.
  float line(float distance, float width, float blur) {
    float w2 = width*width + blur*blur;
    return width*sqrt(w2)/(w2+distance*distance);
  }

  // The white lights share an axis. Curved reflections come directly from
  // directions sampled by the ray on each pass through the glass.
  vec3 stage(vec3 direction) {
    return vec3(dot(direction.xy, uKey), dot(direction.xy, vec2(uKey.y, -uKey.x)), direction.z);
  }

  float panels(vec3 d) {
    vec2 p = d.yz / max(d.x, .25);
    float a = p.y + p.x*.22;
    float window = smoothstep(.12,.60,d.x);
    float softbox = smoothstep(-.31,-.275,a) * sq(ramp(-.29,.14,a));
    float strip = fall(79.*(a+.36)) + .17*fall(108.*(a+.42));
    float panel = sq(ramp(.02,.74,abs(p.x+.24))) * (39.*softbox + 27.*strip);
    float fill = 2.23 * fall(1.6*(p.x+.34)) * fall(2.26*(a+.07));
    float silk = smoothstep(.48, .56,p.x) * ramp(.57,1.6,p.x)
      * (22.*fall((a+.35)*140.) + 7.*fall((a+.30)*21.));
    float lamp = max(0.,dot(d,normalize(vec3(.29,-.91,.36))));
    float stripe = dot(d,vec3(.73,.62,-.09));
    float edge = smoothstep(.42,.87,d.y) * ramp(.42,.66,abs(d.z+.08));
    return window * (panel + fill + silk)
      + edge * (3.8*fall(stripe*105.) + .42*fall((stripe+.048)*17.))
      + 48.*pow(lamp,6400.) + 2.9*pow(lamp,447.) + .24*pow(lamp,45.);
  }

  vec3 transmittedSky(vec2 center, vec2 offset, vec2 shift) {
    // Fold off-screen samples back over the sky to avoid stretching an
    // edge pixel across the rim, particularly on the portrait crop.
    vec2 uv = 1. - abs(mod((center + offset) / uViewport,2.) - 1.);
    vec3 sky = textureLod(uSky,uv,0.).rgb;
    #if !COMPACT
      vec2 delta = shift / uViewport;
      sky.r = textureLod(uSky,uv+delta,0.).r;
      sky.b = textureLod(uSky,uv-delta,0.).b;
    #endif
    return sky;
  }

  // The opposite edge of the key focuses into a narrow spectral crescent.
  vec3 caustic(vec3 d, float intensity, float offset) {
    float v = d.z + .55 + .16 * d.y + offset;
    float aperture = smoothstep(.04,.52,d.x) * ramp(.58,.87,abs(d.y-.023));
    vec3 path = v + spectral * .009;
    vec3 band = smoothstep(vec3(-.32),vec3(.005),path)
      * (1. - smoothstep(vec3(-.01),vec3(.022),path));
    vec3 core = .00011 / (.00011 + path*path);
    float steps = .18 * fall((v-.055)*105.) + .046 * fall((v-.108)*185.);
    float focus = fall(4.2*(d.y-.32)) + .66*fall(7.5*(d.y+.56));
    return aperture * (.19+1.9*focus) *
      (band * (.52+.83*focus) + (2.25+6.3*sq(focus))*core + steps + .046*fall(v*4.)) * intensity;
  }

  // Fold a reflected direction into the symmetry planes of an octahedron.
  // Subdivide that triangle and light each inner facet with its own normal.
  vec3 cut(vec3 p, vec3 key, float blur) {
    vec3 u = abs(p);
    vec3 light = key * sign(p);
    if(u.x < u.y) { u.xy = u.yx; light.xy = light.yx; }
    if(u.x < u.z) { u.xz = u.zx; light.xz = light.zx; }
    if(u.y < u.z) { u.yz = u.zy; light.yz = light.zy; }
    vec3 bary = vec3(u.x-u.y,u.y-u.z,u.z)/u.x;
    vec3 cell = fract(bary*3.);
    float invert = step(1.5,cell.x+cell.y+cell.z);
    cell = mix(cell,1.-cell,invert);
    float seam = min(cell.x,min(cell.y,cell.z));
    vec3 normal = normalize(u + .14*(.33-cell.zxy));
    float spark = max(0.,dot(reflect(-u,normal),light));
    float focus = .054 + 3.4*pow(spark,7.);
    float facets = smoothstep(-.2,.86,dot(light,normal));
    float strip = abs(cell.y+.82*cell.x-.44);
    return focus * (.13*facets*(.22+cell.x) + .078*line(strip,.026,blur)
      + .41*line(seam,.043,blur)*vec3(.79,.87,1.));
  }

  vec3 fleck(vec3 p) {
    vec3 q = fract(floor(p) * vec3(.1031,.103,.0973));
    q += dot(q,q.yzx+33.33);
    vec3 seed = fract((q.xxy+q.yzz)*q.zyx);
    vec3 v = fract(p)-.23-.54*seed;
    float k = dot(v,v);
    float size = .0012 + .0046*seed.z;
    return mix(vec3(1.), vec3(.68,.8,1.), seed.x)
      * (exp(-k/size) + .055*exp(-.15*k/size)) * (.16+2.8*sq(seed.x));
  }

  // A faint graduated circle engraved on the front surface, divided every
  // two degrees with longer graduations every ten.
  float scaleMarks(vec3 local, float blur) {
    float latitude = local.y-.13;
    if (abs(latitude) > .065) return 0.;
    float angle = atan(local.z,local.x)*28.64789;
    float tick = floor(angle+.5);
    float major = 1.-step(.5,mod(tick,5.));
    float arc = line(latitude,.0028,blur);
    float mark = line((angle-tick)/28.64789,.0026,blur);
    float height = .018+.022*major;
    mark *= smoothstep(-blur,blur,latitude) * ramp(height-blur,height+blur,latitude);
    return .081*arc + .205*mark;
  }

  // Camera at +z. Every chord inside a unit sphere has the same length
  // for a given incident angle, including after internal reflection. Snell's
  // law therefore gives the same normal correction at each surface.
  vec3 jewel(vec2 p, vec3 orb, vec3 other, mat3 spin, float warm, float pixel) {
    float rr = min(.999995, dot(p,p));
    vec3 n = vec3(p,sqrt(1.-rr));
    vec3 view = vec3(0.,0.,-1.);
    float ior = mix(1.63, 1.57, warm);
    vec3 reflected = reflect(view,n);
    float projected = sqrt(ior*ior - rr);
    float bend = projected - n.z;
    vec3 internal = (view - bend*n) / ior;
    float chord = 2. * projected / ior;
    vec3 back = n + chord*internal;
    vec3 ray = ior*internal - bend*back;
    vec3 bounce = reflect(internal,back);
    vec3 twice = ior*bounce - bend*(back+chord*bounce);
    float fresnel = .5 * (sq(bend/(projected+n.z)) + sq((ior*n.z-.5*chord)/(ior*n.z+.5*chord)));

    vec3 tint = mix(vec3(.008,.104,1.),vec3(1.,.233,.015),warm);
    vec3 light = mix(ice,sun,warm);
    vec3 attenuation = exp(-chord * mix(vec3(1.65,.71,.15),vec3(.17,.58,1.94),warm));
    vec2 offset = orb.z * (back.xy+1.94*ray.xy);
    // First-order change in the exit point and direction with wavelength.
    vec2 shift = -.009*orb.z*p*(back.z + 1.94*ray.z)/(ior*projected);
    vec3 sky = transmittedSky(orb.xy, offset, shift);
    vec3 inside = sky * (.168+1.72*attenuation);

    vec3 field = spin * (n+back)*.5;
    vec3 crystal = spin * back;
    vec3 l = stage(ray);
    vec2 tilt = vec2(.953,.303*(1.-2.*warm));
    l.xy = vec2(dot(l.xy,tilt),dot(l.xy,vec2(-tilt.y,tilt.x)));
    float stria = sin(27.*crystal.y+2.3*crystal.x) + .39*sin(71.*crystal.z+45.*crystal.x);
    float crease = smoothstep(.26,.87,rr) * stria;
    float side = smoothstep(-.44,.73,l.x);
    inside += tint * (.027 + side*(.162 + .177*rr) + .01*crease) * (1. + .216*warm);
    inside *= 1. - smoothstep(.47,.91,rr)*.54;
    vec3 beam = spin*vec3(uKey*.8,-.6);
    float blur = pixel / (orb.z*max(.135,n.z));
    vec3 cuts = cut(spin*reflected, beam, 2.8*blur);
    cuts += .61*cut(spin*vec3(-reflected.xy,reflected.z),beam,2.8*blur);
    inside += (.25*light+.67*tint) * smoothstep(.14,.92,rr) * cuts;
    inside += light * (.018*side + .081 * rr*rr*rr * sq(l.x));
    inside += caustic(l, .96+.21*stria, .017*crease) * (attenuation + .093*light);
    inside += light * (.068*fall((l.z+.16)*13.) + .085*fall((l.z+.27)*61.));
    inside += tint * .037 * smoothstep(-.05,.12,l.x)*fall((l.z+.73)*8.);
    inside += light * .16 * fall((stage(twice).y+.13)*49.) * rr;
    inside += light * fleck(field*25.) * smoothstep(18.,95.,orb.z);
    #if !COMPACT
      inside += .4 * fleck((field + crystal*.11)*54.) * smoothstep(60.,160.,orb.z);
    #endif

    // A second, much smaller image of the companion moves along the bevel.
    vec3 relative = vec3(other.xy-orb.xy,(2.*warm-1.)*.79*(orb.z+other.z)) - n*orb.z;
    float d = dot(relative, reflected);
    float r = length(relative-reflected*d) / max(1.,other.z);
    float image = ramp(.94,1.02,r)*smoothstep(0.,.15*orb.z,d);
    float facing = dot((relative-reflected*d).xy,uKey)/max(1.,other.z);
    vec3 ghost = mix(sun,ice,warm) * image * (.024 + smoothstep(.45,.89,facing)*.73*fall((r-.91)*52.));

    vec3 mirror = stage(reflected);
    mirror.xy = mix(mirror.xy, vec2(.862*mirror.x+.507*mirror.y,-.507*mirror.x+.862*mirror.y),warm);
    vec3 lightbox = vec3(panels(mirror)) * mix(vec3(.82,.923,1.),vec3(1.,.945,.821),warm);
    vec3 reflection = lightbox + ghost + light * (.025 + .24*rr*rr);
    vec3 color = mix(inside,reflection,fresnel);
    float scale = scaleMarks(spin*n, .39*blur) * smoothstep(.04,.41,n.z);
    color += (.37+.63*light) * scale * smoothstep(24.,96.,orb.z/pixel);
    float rim = smoothstep(.947,.999,rr);
    float fire = sq(dot(n.xy,uKey));
    float blazing = max(0., 1. - abs(dot(n.xy, vec2(-uKey.y,uKey.x))));
    color += light * (6.8*pow(blazing,63.) + .88*pow(blazing,11.)) *
      (fall((rr-.96)*144.) + .072*fall((rr-.92)*70.));
    float hot = pow(blazing,400.);
    color += (.163+.8*light) * hot * 2.4*rim;
    color += light * (.083 + .41*fire) * rim;
    color += (.063+.89*light) * (.38+2.13*fire) * smoothstep(.985,.999,rr);
    return color;
  }

  // Diffraction about the same two points that outlive the glass.
  float star(vec2 point, float pixel) {
    vec2 p = abs(point/uStar.x);
    float r = length(p);
    if (r >= 1.) return 0.;
    float spoke = line(min(p.x,p.y),.00575,.41*pixel/uStar.x);
    float diagonal = line(abs(p.x-p.y),.00495,.58*pixel/uStar.x);
    return (2.2*spoke*sq(ramp(.0,.86,r))+.67*diagonal*sq(ramp(.0,.45,r))
      + 6.1*fall(28.*r)+.16*fall(4.*r))*ramp(.6,.99,r);
  }

  float glint(vec2 p, float radius, float pixel) {
    float r = length(p) / max(4., .235*radius);
    if (r >= 1. || radius <= 23.) return 0.;
    vec2 q = abs(p);
    float fringe = line(abs(q.x-q.y), .32, .54*pixel);
    float axis = line(min(q.x,q.y), .48, .38*pixel);
    float flare = (.83*axis+.37*fringe) * sq(ramp(.02,.89,r));
    float dust = .076 * fall(3.8*r) + 1.45 * fall(17.*r);
    return (flare+dust) * ramp(.46,1.,r) * smoothstep(23.,86.,radius);
  }

  float halo(float distance, float radius, vec2 p) {
    float x = max(0.,distance)/max(1.,radius);
    if (x >= .57) return 0.;
    float lobe = sq(sq(dot(uKey,p)/max(1.,distance+radius)));
    return (.58+1.28*lobe)*(.21*fall(31.*x)+.081*fall(6.5*x))*ramp(.32,.57,x);
  }

  vec3 shoulder(vec3 c) {
    vec3 excess = max(c-.65,0.);
    return min(c,.65)+.35*excess/(.35+excess);
  }

  void main() {
    vec2 blue = vPoint - uBlue.xy;
    vec2 gold = vPoint - uGold.xy;
    float a = length(blue) - uBlue.z;
    float b = length(gold) - uGold.z;
    float pixel = fwidth(vPoint.x);
    float aa = .63*pixel;
    float ma = ramp(-aa,aa,a)*smoothstep(1.,10.,uBlue.z);
    float mb = ramp(-aa,aa,b)*smoothstep(1.,10.,uGold.z);
    // Only covered pixels trace rays. The double pass is confined to
    // the lens where both stones transmit light.
    vec3 sapphire = vec3(0.);
    vec3 topaz = vec3(0.);
    if (ma>0.) sapphire = jewel(blue/(uBlue.z+max(a,0.)),uBlue,uGold,uSapphire,0.,pixel);
    if (mb>0.) topaz = jewel(gold/(uGold.z+max(b,0.)),uGold,uBlue,uTopaz,1.,pixel);

    float overlap = ma * mb;
    vec3 color = sapphire*ma*(1.-mb) + topaz*mb*(1.-ma);
    if (overlap > 0.) {
      // Retain both sets of reflections through the green overlap.
      float light = sqrt(sapphire.b*topaz.r);
      float t = min(-a,-b)/max(1.,min(uBlue.z,uGold.z));
      float focus = .24*fall((t-.031)*108.) + .072*fall((t-.064)*95.);
      float corner = fall((a+b)*18./uBlue.z);
      vec3 lens = vec3(.029,1.,.338)*(.041+.77*light);
      lens += sapphire * vec3(.24,.3,.14) + topaz * vec3(.09,.37,.24);
      lens += vec3(.085,1.,.61) * (focus + .71*corner);
      color += overlap*lens;
    }
    float coverage = ma + mb - overlap;
    float hb = halo(a,uBlue.z,blue) * smoothstep(1.,24.,uBlue.z);
    float hg = halo(b,uGold.z,gold) * smoothstep(1.,24.,uGold.z);
    color += (1.-coverage) * (hb * ice + hg * sun);
    coverage += (1.-coverage)*(hb+hg);

    float reveal = 1.18*uStar.y;
    vec2 offB = .17*uStar.z*uBlue.z*uSapphire[2].xy;
    vec2 offG = .19*uStar.z*uGold.z*uTopaz[2].xy;
    float sb = star(blue-offB,pixel)*reveal;
    float sg = star(gold-offG,pixel)*reveal;
    sb += glint(blue - .98*uBlue.z*uKey, uBlue.z, pixel) * (.68+.24*uSapphire[1].z);
    sg += glint(gold + .98*uGold.z*uKey, uGold.z, pixel) * (.57+.31*uTopaz[1].z);
    color += sb*(ice+.13)+sg*(sun+.13);
    coverage += (1.-coverage)*min(1.,sb+sg);

    gl_FragColor = vec4(shoulder(color/max(.00001,coverage)),coverage*uOpacity);
    #include <colorspace_fragment>
  }
`;
