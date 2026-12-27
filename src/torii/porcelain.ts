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
