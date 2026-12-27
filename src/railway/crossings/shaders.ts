export const vertexShader = /* glsl */ `
  attribute vec4 printInk;
  attribute vec4 orbit;
  attribute vec2 stream;
  attribute vec3 quill;
  attribute vec3 nib;
  attribute vec4 seed;
  uniform float phase, night, clock, opacity, pixelRatio, height, compact;
  uniform vec2 pointer;
  varying vec4 colorInk;
  varying vec3 mark;

  vec2 turn(vec2 p, float a) {
    return mat2(cos(a), sin(a), -sin(a), cos(a)) * p;
  }

  vec3 palette(float tone,float sky) {
    vec3 cold = mix(vec3(.295,.58,.908),vec3(.93,.985,1.),tone);
    vec3 light = mix(vec3(1.,.862,.548),vec3(1.,.484,.246),tone-1.);
    vec3 blue = mix(vec3(.284,.467,.692), vec3(.017,.074,.192),tone);
    vec3 red = mix(vec3(.933,.314,.208), vec3(.707,.081,.091),tone-1.);
    float hot = step(1.,tone);
    return mix(mix(blue,red,hot),mix(cold,light,hot),sky);
  }

  vec3 film(out float playing) {
    vec3 reel = position;
    float wing = max(0.,printInk.w);
    playing = max(0.,-printInk.w)*pow(max(0.,cos(3.8*position.x-clock*1.73)),8.);
    float beat = 1.78*clock+1.43*reel.x;
    reel.y += wing*(.062*cos(beat)-.044);
    reel.z -= wing*.083*sin(beat);
    reel.y += sin(reel.x*4.1-clock*.54 + 2.4*reel.z)*.015;
    reel.xz = turn(reel.xz,.067*sin(clock*.399) + .12*pointer.x);
    reel.zy = turn(reel.zy,.084*sin(clock*.28) - .077*pointer.y);
    return reel;
  }

  vec3 galaxy(float special, out float racer, out float strength) {
    float rim = orbit.w;
    float t = orbit.x - clock*.044;
    float rad = orbit.z;
    vec3 way = vec3(cos(t),sin(t),orbit.y)*rad;
    if (rim>.5) {
      way.z = way.y * sin(orbit.y*3.4);
      way.y *= cos(orbit.y*3.4);
      way.xy = turn(way.xy,orbit.y*4.3);
    }
    way.yz = turn(way.yz,.847+.044*sin(clock*.3) - pointer.y*.13);
    way.xy = turn(way.xy,.356+.083*pointer.x);
    racer = pow(max(0.,cos(5.*t+orbit.y*5.-clock*1.13)),12.);
    float core = clamp(.81+.35*way.z+.22*rim,.32,1.);
    strength = stream.x * core * (.87+1.83*racer);
    strength = mix(strength,1.,special);
    way.z *= .66;
    return way;
  }

  vec3 feather() {
    vec3 plume = quill;
    float blade = smoothstep(-.444,-.28,quill.y);
    plume.y += mix(.012*sin(quill.x*6.-clock),.022*sin(clock*.92+quill.x),blade);
    plume.x += .048*blade*sin(clock*.55)*(plume.y+.28);
    plume.xz = turn(plume.xz,.042*cos(clock*.33) + pointer.x*.126);
    plume.zy = turn(plume.zy,.033*sin(clock*.27) - pointer.y*.116);
    return plume;
  }

  void main() {
    float lively = sin(clock * 1.37 + seed.x * 126. + seed.y * 37.);
    float bundle = (floor(seed.x*16.)-7.5)/15.;
    float stagger = .164*bundle+.038*(seed.z-.5);
    // Stagger narrow bands to keep the source recognizable during each turn.
    float first = smoothstep(-.868,-.231,phase+stagger-.071*position.y);
    float a = smoothstep(.291,.709,phase+.086*position.y+stagger);
    float b = smoothstep(1.291,1.709,phase+.073*quill.y+stagger);
    float last = smoothstep(2.27,2.822,phase+.105*quill.y+stagger);
    float aa = a*(1.-a)*4.;
    float bb = b*(1.-b)*4.;
    float cc = last*(1.-last)*4.;
    float surge = aa + bb + cc;

    float playing, racer, strength;
    float special = step(.9941,seed.x);
    vec3 reel = film(playing);
    vec3 way = galaxy(special,racer,strength);
    vec3 plume = feather();
    vec3 cloud = mix(mix(reel,way,a),plume,b);
    float wave = seed.y * 6.283185 + clock*.72;
    cloud.xy = turn(cloud.xy, (aa-bb)*.43);
    cloud.z += (.53*seed.w - .281)*surge;
    cloud.xy += surge*vec2(cos(7.*seed.x+wave),sin(7.*seed.x+wave))*(.02+.1*seed.z);
    // The engraved ellipses of the eyepiece unwind into the film leader.
    float azimuth = seed.w * 6.283185;
    float band = .679 + bundle * .067 + .023 * (seed.y - .5);
    float plane = step(.5, seed.z);
    vec2 circle = band * vec2(cos(azimuth), .58*sin(azimuth));
    vec3 field = vec3(turn(circle,mix(.55,-.489,plane)), .13*sin(azimuth));
    cloud = mix(field,cloud,first);
    // Let the two streams of type run past the outer edges of the
    // Library and Atlas covers as the camera pulls back.
    float side = sign(seed.x - .5);
    float edge = .47 + .31*seed.z + .13*sin(seed.y * 3.14);
    float across = (2.*seed.w - 1.)*1.16;
    float curl = .38*sin(4.2*across + .7*side + .21*clock + .53*bundle);
    vec3 trail = vec3(across,side*(edge + curl + .112*bundle),.36*cos(3.2*across + side));
    cloud = mix(cloud,trail,last);

    // Each transformation travels along a family of curves. For a moment the
    // score, the galactic lanes and the ruled lines of writing share one scale.
    float initial = first*(1.-first)*4.;
    float u = seed.w * 2. - 1.;
    float lane = .5+bundle;
    float strand = bundle*.43 + (seed.y-.5)*(.011+.099*step(.77,seed.z));
    float arc = 3.04*u + 2.48*strand + .17*sin(clock*.33);
    float twist = .19*cos(3.5*u+lane*8.+clock*.42);
    vec3 current = vec3(u, .48*sin(arc)+.64*strand+twist,.381*cos(arc));
    vec3 coil = vec3(.73*sin(arc+2.88)+twist,.622*u+strand,.391*cos(arc+2.88));
    float guide = max(max(aa,bb),max(initial,cc));
    vec3 ribbon = mix(current,coil,aa);
    ribbon.xz = turn(ribbon.xz,.23);
    ribbon.xy = turn(ribbon.xy,.482*bb-.542*initial+.19*cc);
    cloud = mix(cloud,ribbon,.996*smoothstep(.029,.681,guide));

    vec4 eye = modelViewMatrix*vec4(cloud,1.);
    gl_Position = projectionMatrix * eye;
    float light = night + sin(3.14159265*night)*.72*(.02+.5*gl_Position.y/gl_Position.w);
    float sky = smoothstep(.435,.502,light+.045*(seed.y-.5));
    vec3 ink = mix(mix(palette(printInk.y,sky),palette(stream.y,sky),a),palette(nib.y,sky),b);
    ink += (.104+.194*racer)*a*(1.-b)*night + .32*playing*(1.-a);
    float alpha = mix(mix(printInk.x,strength,a),nib.x,b);
    alpha *= (.9 + .17*lively) * (.68 + .46*seed.w);
    alpha *= 1. - .29*surge;
    alpha *= mix(.145,1.,first);
    alpha *= 1. - .28*last;

    float scale = .5*height*projectionMatrix[1][1]*length(modelViewMatrix[0].xyz)/max(.05,-eye.z);
    float size = clamp(pow(scale/367.,.66),.59,1.42);
    float brush = (1.17+.93*seed.w)*size*mix(1.,1.27,compact);
    brush *= 1. + (1.-a) * (.065 + .4*playing + .39*max(0.,printInk.z));
    float letter = b*step(.5,nib.z)*(1.-last);
    float flare = (1.-a)*max(0.,-printInk.z) + special*a*(1.-b)*(.44+1.69*seed.z*seed.z+.25*lively);
    flare *= (.75+.39*lively) * (1.-step(.01,letter));
    float diam = mix(brush,clamp(scale*mix(.049,.057,step(1.,nib.y)),4.,31.),letter);
    gl_PointSize = max(1.,pixelRatio * diam*(1.+10.*flare));
    float slope = .27*cos(4.4*(quill.x+.6))-.19*cos(7.*quill.x+4.2);
    mark = vec3(letter>.24 ? nib.z : 0.,flare,slope*letter);
    colorInk = vec4(ink,clamp(alpha,0.,1.)*opacity);
  }
`;
export const fragmentShader = /* glsl */ `
  uniform sampler2D letters;
  varying vec4 colorInk;
  varying vec3 mark;
  void main() {
    if (colorInk.a < .012) discard;
    vec2 xy = gl_PointCoord;
    vec2 uv = xy*2.-1.;
    float r = dot(uv,uv);
    float dotInk = 1.-smoothstep(.09,.998,r);
    if (mark.x > .5) {
      // Round the interpolated number before looking up the atlas row.
      float glyph = floor(mark.x-.5);
      vec2 tile = vec2(mod(glyph,12.),floor(glyph/12.));
      vec2 rotated = mat2(cos(mark.z),sin(mark.z),-sin(mark.z),cos(mark.z))*(xy-.5)+.5;
      vec2 coord = (tile+clamp(rotated,.018,.982))/12.;
      dotInk = texture2D(letters,vec2(coord.x,1.-coord.y)).r;
    } else if (mark.y > .02) {
      vec2 d = abs(uv);
      float ray = exp(-min(d.x,d.y)*44.)*(1.-smoothstep(.01,.9,r));
      float halo = exp(-7.*r)*.23;
      dotInk = min(1.,ray+.89*exp(-r*(16.+34.*mark.y))+halo);
    }
    gl_FragColor = vec4(colorInk.rgb,colorInk.a*dotInk);
  }
`;
