/** Each half-pleat is cut across the grain into eight leaves, one per rising plate. */
export const fanLeaf = /* glsl */ `
  attribute vec3 corner;
  attribute vec3 landing;
  attribute vec3 ink;
  uniform float uAspect, uSpan, uRadius, uUnfold, uProgress;
  uniform mat4 uPose;
  varying vec2 paper, page;
  varying vec3 dye;
  varying float shade, settle, facing;

  void main() {
    vec2 st = position.xy;
    float a = (st.x * 2. - 1.) * uSpan;
    bool dish = uSpan > 3.;
    paper = vec2(sin(a),cos(a)) * mix(dish ? 0. : .4, 1., st.y);
    page = dish ? corner.xy : st;
    float pleat = mix(.32,1.,st.y)*position.z*(1.-smoothstep(.84,1.,st.y));
    float depth = dish ? .39 * (pow(st.y,4.)-1.) : pleat * .22;
    vec3 leaf = (uPose * vec4(paper * uRadius, depth, 1.)).xyz;
    float x = (st.x-.5) * 7.;
    vec3 gate = vec3(x, 4.842 + st.y * .27 + .51*pow(abs(x)/3.95,2.55), .018);
    vec3 at = mix(gate,leaf,uUnfold);

    // Straighten each painted pleat into a column without losing the image.
    // The top edge peels open first, then a wave turns the leaves into tiles.
    float ripple = landing.z - .74;
    vec2 size = vec2(10.*uAspect, 10.);
    vec2 middle = st - .5;
    float unfold = smoothstep(.68 + .009*(1.-st.y), .783, uProgress);
    float arch = 1. - 4.*middle.x*middle.x;
    vec3 sheet = vec3(middle.x*size.x*.87, 1.01 + .31*arch + pleat*.65,
      -middle.y*size.y*.683 + .62 - arch*1.086);
    if (dish) {
      // Concentric rings separate at their seams while the paint stays rigid.
      float split = smoothstep(.653 + .036*(1.-position.z), .755, uProgress);
      vec2 axis = vec2(sin(corner.z),-cos(corner.z));
      at.xz += axis * split * (.08 + position.z*position.z*.745);
      at.y += split * (.84 + .28*sin(corner.z*5.));
    } else {
      at = mix(at, sheet, unfold);
      // Adjust the painted horizon as the fan widens. Keep the sun round in portrait.
      vec2 span = uAspect < 1. ? vec2(1., .785/uAspect) : vec2(1.57*uAspect, 1.23);
      paper = mix(paper, vec2(0.,.62) + middle*span, unfold);
    }
    float drop = smoothstep(.72 + ripple*.74, landing.z+.098, uProgress);
    float cut = sin(drop*3.141593);
    float rise = smoothstep(landing.z, landing.z+.115, uProgress);
    vec2 cell = size / (uAspect<1.?vec2(12.,24.):vec2(24.,16.));
    vec2 target = (landing.xy-.5)*size;
    vec2 corners = corner.xy*cell;
    float phase = (2.*landing.y + landing.x) * 6.283185;
    float turn = cut * (1.21 + sin(phase)*.29);
    vec3 edge = vec3(corners.x, -corners.y*sin(turn), corners.y*cos(turn));
    vec3 imprint = vec3(target.x, .003 - .23*rise, target.y) + edge;
    at = mix(at,imprint,drop);
    at.y += cut * (.45 + .23*sin(phase));
    vec3 n = mat3(uPose)*normalize(vec3((corner.z-.5)*1.18*cos(a),-(corner.z-.5)*1.18*sin(a),1.));
    if (dish) n = mat3(uPose) * normalize(vec3(-paper*.4*st.y*st.y,1.));
    facing = dot(normalize(cameraPosition-at), normalize(n));
    shade = .73 + .28 * dot(normalize(n),normalize(vec3(-.56,.78,.4))) + .17*pleat;
    shade += .17 * pow(abs(facing),8.);
    dye = ink * (.43 + .57*rise);
    settle = smoothstep(.31,.965,drop);
    gl_Position = projectionMatrix * viewMatrix * vec4(at,1.);
  }
`;

/** Gilded sun or pearl moon, combed silk, mountain silhouettes and distant birds. */
export const fanSilk = /* glsl */ `
  uniform float uDark, uPearl;
  varying vec2 paper, page;
  varying vec3 dye;
  varying float shade, settle, facing;

  float grain(vec2 p) {
    vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
    q += dot(q, q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float ridge(float x) {
    float n = 0.;
    float amp = .065;
    for(int i=0; i<6; i++) {
      float f = fract(x);
      float m = floor(x);
      n += mix(grain(vec2(m,2.)),grain(vec2(m+1.,2.)),f*f*(3.-2.*f))*amp;
      amp *= .54;
      x = x*2.21+22.8;
    }
    return n;
  }
  float swallow(vec2 p, float scale) {
    vec2 k = p / scale;
    float bias = k.x*.23;
    float x = abs(k.x);
    float wing = x*(1.-x*.75)+bias;
    float d = abs(k.y-wing) + x*.12;
    return (1.-smoothstep(.09,.09+fwidth(k.y),d)) * (1.-smoothstep(.75,1.,x));
  }

  void main() {
    vec2 p = paper;
    float x = p.x;
    float y = p.y;
    float aa = max(.0005, fwidth(y));
    float fibres = grain(floor(p*830.));
    float fleck = grain(floor(p*310.));
    float m = max(0.,1.-abs(facing));
    vec3 ochre = vec3(1.,.62,.169) * (.87+.28*fibres);
    vec3 shell = mix(vec3(.15,.82,.82),vec3(.77,.58,.92),.5+.5*sin(facing*7.9+x*6.+2.*fleck));
    vec3 gold = mix(ochre,shell,uPearl);
    vec3 vermilion = mix(vec3(.42,.009,.005),vec3(.97,.081,.016),.56*y+.42*page.y);
    vec3 ink = mix(vec3(.124,.008,.009),vec3(.004,.01,.024),uPearl);
    vec3 silk = mix(vermilion,vec3(.005,.029,.057) + vec3(.006,.058,.091) * y,uPearl);
    float sun = 1.-smoothstep(.182-aa,.182+aa,length(p-vec2(.076,.721)));
    silk = mix(silk,gold * (.95+.32*m+.13*fleck),sun);

    for(int i=0; i<4; i++) {
      float f = float(i);
      float line = .601 - f*.079 + (f-2.)*.012 + .115*sin(x*5.+f*2.8-.71) - .22*abs(x);
      float horizon = line+ridge(7.3*x + 11.*f);
      float alpha = 1. - smoothstep(horizon-aa,horizon+aa,y);
      vec3 rock = mix(gold,ink,.44+.18*f);
      silk = mix(silk,rock,alpha);
      float rim = 1.-smoothstep(.0002,.0012+aa,abs(horizon-y));
      silk = mix(silk,gold,rim*(.67-.13*f));
    }
    float tide = .41+.015*sin(15.*x);
    float sea = 1.-smoothstep(tide-aa,tide+aa,y);
    float trail = abs(fract((y + .017*sin(x*9.+3.*y)+.033*sin(x*4.7-y*8.))*59.)-.5);
    float breaker = 1. - smoothstep(.005, .034 + aa*32., trail);
    silk = mix(silk, mix(ink,gold,.1+.38*breaker),sea);
    float birds = swallow(p-vec2(-.26,.76),.046) + swallow(p-vec2(-.351,.778),.031)
      + swallow(p-vec2(-.40,.731),.023) + swallow(p-vec2(-.19,.787),.023);
    silk = mix(silk,mix(vec3(.022,.004,.004),gold,uPearl),min(birds,1.));
    silk += (.11 + .44*sea + .3*m) * gold * pow(fleck,25.);
    float trim = min(page.y,1.-page.y);
    silk = mix(silk,gold,1.-smoothstep(.0,.004+aa,abs(trim-.026)));
    vec3 color = silk * (shade * (.92+.152*fibres) + .065) * (1.-.24*uDark);
    gl_FragColor = vec4(mix(color,dye,settle),1.);
    #include <colorspace_fragment>
  }
`;
