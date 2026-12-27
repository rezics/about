// A dark cobalt wash under a clear glaze. Two narrow cobalt bands frame
// the brushwork and keep the white silhouette readable against the sky.
export const porcelain = /* glsl */ `
  float band = .43 + .58 * sin(uvGrain.x * 8.7 + y*1.8);
  float wash = .06*sin(uvGrain.x*19.+.77*sin(y*27.)) + (tooth-.5)*.053;
  float surf = 1.38 + .25*band + .10*sin(uvGrain.x*5. + y*4.5);
  float low = 1. - smoothstep(surf-.4, surf, y+wash*.62);
  float crest = 1.-smoothstep(.012,.035,abs(uvGrain.y-surf+.023*band));
  float nearWater = scallop(uvGrain*.9) * (1.-smoothstep(1.28,1.4,y));
  float border = min(abs(y - .71), abs(y-4.52));
  float pinstripe = 1.-smoothstep(.014, .028, border);
  float ring = 1.-smoothstep(.006,.02, abs(border-.066));
  float trim = (pinstripe + ring) * step(.6,abs(q.x)) + (1.-smoothstep(.009,.02, abs(y-3.635)));
  float tile = abs(sin(uvGrain.x*13.5) * cos((uvGrain.y-5.)*11.1));
  float bloom = smoothstep(.46,.82,tile+.12*band) * smoothstep(4.78,4.92,y);
  float end = smoothstep(2.5,3.36,abs(q.x));
  float top = smoothstep(4.76,4.85,y);
  float mountain = 4.84 + .054*sin(q.x*2.7) + .068*sin(q.x*6.3) + .061*sin(q.x*8.5+.22);
  float mist = top * (1. - smoothstep(mountain-.112,mountain+.11,uvGrain.y+wash*.56));
  float dye = clamp(.95*low + .28*crest - .74*nearWater + trim + bloom*end + .76*mist + end*top*.16,0.,1.);
  vec3 base = totalDiffuse * mix(vec3(.89,.94,1.),vec3(.009,.068,.335), dye);
  base *= (.952 + wash * (.34 + dye) + uneven) * mix(1.,1.29,uEvening);
  vec3 painted = base + glint * mix(vec3(.69,.77,.89),vec3(.8,.91,1.),edge);
  outgoingLight = (painted / (1.+.21*painted)) * shadow;
  outgoingLight += vec3(.035,.063,.133)*(.12+uEvening);
`;

// The small surface ripples and the gold lip follow the shape of the bowl.
export const dishPaint = /* glsl */ `
  uniform sampler2D uCarp;
  uniform float uDark, uProgress;
  varying vec2 paper, page;
  varying vec3 dye;
  varying float shade, settle, facing;

  float line(float d, float w) {
    return 1.-smoothstep(w-.0015, w+.0015+fwidth(d), abs(d));
  }

  void main() {
    vec2 p = paper;
    float r = length(p);
    float a = atan(p.y,p.x);
    vec3 blue = vec3(.006,.049,.238);
    vec3 yellow = vec3(.96,.52,.11);
    vec3 bone = vec3(.85,.904,.903);
    float ridge = .31 * sin(a*3.+r*4.) + .25 * cos(a*7.2-r*5.);
    float depth = smoothstep(.58,1.,r);
    vec3 porcelain = bone * (.965 - .177*depth);
    float pigment = .005*sin(171.*p.y+.11*sin(p.x*198.));
    for(int i=0; i<5; i++) {
      float j = float(i);
      pigment += .19*line(r-.233-.046*j-.008*ridge,.001);
    }
    porcelain = mix(porcelain,blue,pigment);
    vec4 motif = texture2D(uCarp,p*.553+.5);
    porcelain = mix(porcelain,motif.rgb,motif.a);
    float rim = smoothstep(.811,.835,r);
    porcelain = mix(porcelain,blue*(.91+.43*ridge),rim);
    float petal = .894 + .032*cos(24.*a);
    float border = line(r-.799,.005)+line(r-.755,.002)+line(r-.973,.012);
    porcelain = mix(porcelain,blue,min(1.,border));
    float blossom = line(r-petal,.005) + line(r-(1.788-petal),.005);
    float seeds = line(length(vec2(sin(a*24.)*.059,r-.894))-.012,.003);
    porcelain = mix(porcelain,bone,clamp(blossom + seeds + line(r-.941,.004),0.,1.));
    porcelain = mix(porcelain,yellow,line(r-.959,.006)+line(r-.827,.003));
    float seam = .5 - max(abs(page.x), abs(page.y));
    float gilded = 1. - smoothstep(.005, .013 + fwidth(seam), seam);
    porcelain = mix(porcelain, yellow, gilded * smoothstep(.643,.695,uProgress));

    // Rolled lip and a soft moving rectangular reflection in the glaze.
    float form = .92 + (.11-.35*p.x+.21*p.y)*depth;
    float reflectance = pow(clamp(facing*.7+.28+p.x*.16,0.,1.),6.);
    float shine = pow(max(0.,1.-abs(p.x + .38*p.y + .53 - .21*r*r)),23.);
    vec3 color = porcelain * form * (1.-uDark*.43);
    color += vec3(.076,.109,.159) * reflectance + vec3(.125,.124,.104)*shine;
    gl_FragColor = vec4(mix(color,dye,settle),1.);
    #include <colorspace_fragment>
  }
`;
