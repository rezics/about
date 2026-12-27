import { lines } from '../content/railway.en';
import { seedRandom, type Ink } from './ink';

// Precompute advances and a shared tint for each word. One point per glyph
// lets the wind lift letters out of the same lines that form the hills.
export function createHills(ink: Ink, compact: boolean) {
  const random = seedRandom(12971);
  const pos: number[] = [],
    letters: number[] = [];
  const width = compact ? 65 : 112;
  for (let row = 0; row < 54; row++) {
    const section = (row * 3 + Math.floor(row / lines.length)) % lines.length;
    const line = lines[section]!;
    let at = Math.floor(random() * line.length);
    let word = random();
    const depth = row * 0.083 - 4;
    for (let x = -width; x < width;) {
      const char = line[at++ % line.length]!;
      const { id, advance } = ink.type.get(char)!;
      if (char === ' ') word = random();
      else {
        pos.push(x + advance * 0.5, depth, row);
        letters.push(id, random(), word, section === 2 ? 1 : 0);
      }
      x += advance;
    }
  }
  return ink.points(pos, { letter: [4, letters] }, ridge, 5);
}

const ridge = /* glsl */ `
  attribute vec4 letter;

  float along(vec4 samples,float y) {
    float k=clamp((y-.55)/.15,0.,3.);
    return mix(mix(samples.x,samples.y,min(k,1.)),mix(samples.z,samples.w,max(k-2.,0.)),clamp(k-1.,0.,1.));
  }

  // A high, rolling skyline behind a succession of nearer headlands.
  float summit(float x, float d, float t, float tall) {
    float flank=smoothstep(.012,.363+.172*tall,abs(x));
    float crest=.187+.057*sin(15.6*x-2.*d+t)+.022*cos(25.*x+d+.8);
    float fold=.044*cos(10.8*x+1.42*d-.8*t)+.011*sin(18.*x-2.*d);
    float hill=flank*crest+(.27+.73*flank)*fold;
    float broad=.122*flank+.026*sin(12.7*x-1.38*d+t)+.007*cos(18.*x+2.*d);
    return mix(hill,broad,tall)*(1.-.28*smoothstep(.22,1.6,d));
  }

  void main() {
    float aspect=screenPx.x/screenPx.y;
    float tall=1.-smoothstep(.68,1.16,aspect);
    float open=smoothstep(.03,.64,page);
    float launch=smoothstep(1.2,1.82,page);
    float travel=page*.39+.81*open+.45*launch;
    // Logarithmic row spacing keeps distant lines distinct. The offset
    // puts the closest print inside the lens as the camera moves forward.
    float z=exp(-position.y-travel)-.54;
    float d=1./max(.35,z);
    float em=(.0049+.028*d)*(1.-.22*tall);
    float x=position.x*em/aspect;
    if(z<.39||d<.1||abs(x)>.67) {
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }

    float horizon=mix(.711,.516+.035*tall,open);
    float depth=.345*d;
    float t=.18*clock+travel*1.35;
    x+=.022*d*sin(t*.52)-.017*hand.x*d;
    float height=.59+.41*open;
    float heightHere=summit(x,d,t,tall)*height;
    float slope=(heightHere-summit(x+.001,d,t,tall)*height)/(.001*aspect);
    float y=horizon+depth-heightHere+.009*hand.y*d;
    // The first sample can be a distant bend beyond the light. Only part
    // the hills where the track crosses the ground in front of the reader.
    vec4 route=trackBend;
    route.x=clamp(route.x,.46,.54);
    float bend=along(route,y)-.5;
    float gap=along(trackWidth,y);
    float bank=abs(x-bend)-gap;
    float edge=smoothstep(.002,.053+gap*.28+.021*tall,bank);
    float shore=mix(1.,edge,smoothstep(horizon-.038,horizon+.056,y));
    float mist=1.-smoothstep(.04,.23+.05*tall,abs(x-bend));
    shore*=1.-.79*mist*(1.-smoothstep(horizon+.03,horizon+.23,y));
    float focus=smoothstep(.105,.46,d);
    float light=.825+.175*sin(12.2*x+9.8*d-t);
    float strength=(.68+.41*focus)*light*(.86+.14*letter.z)*smoothstep(.136,.245,d);
    strength*=shore*(.86+.14*open);
    strength*=smoothstep(horizon-.115*open-.079,horizon-.115*open-.009,y);
    strength*=1.-.59*smoothstep(.855,.953,y);
    strength*=1.-smoothstep(1.0,1.06,y);

    // The distant letters detach first. The last few strokes in the
    // foreground catch the sunset before shrinking to points of light.
    float seed=letter.y;
    float wind=smoothstep(.975,1.,seed)*wave(x*21.+clock*1.08+position.z)*(1.-smoothstep(.23,.56,d));
    float up=smoothstep(1.325,1.68,page+.11*pow(seed,5.)+.028*letter.z-.088*d);
    float loft=up*(.44+.75*seed)+wind*.11;
    float flutter=smoothstep(.08,.68,up);
    x+=loft*(.09+.24*flutter*cos(146.*seed)+.13*sin(12.*y+clock*.33));
    y-=loft*(.56+.43*letter.z);
    vec2 v=(vec2(x*2.,1.-2.*y)-hand.xy)*vec2(aspect,1.);
    float touch=hand.z*exp(-17.*dot(v,v));
    x+=touch*v.x*.13/aspect;
    y-=touch*v.y*.13;
    gl_Position=vec4(x*2.,1.-y*2.,.7,1.);

    vec3 color=mix(vec3(.122,.285,.506),ink,smoothstep(.15,1.05,d));
    color=mix(color,red,.87*letter.w*step(.87,letter.z));
    float star=smoothstep(.24,.74,up+.19*sky);
    float magnitude=pow(seed,15.);
    float size=em*screenPx.y*min(1.22,1.+.32*abs(slope));
    float angle=atan(slope)+loft*(6.*seed-3.);
    size=mix(size,1.3+1.28*seed+6.*magnitude,star);
    vec3 glow=mix(vec3(.77,.893,1.),vec3(1.,.79,.49),step(.89,letter.z));
    color=mix(color,glow,smoothstep(.21,.61,sky+.31*loft-.11*y));
    strength*=1.-smoothstep(1.6,1.91,page);
    strength*=1.-.54*wind;
    strength*=1.-.74*up*(1.-magnitude);
    // The edition links stack below the heading in the portrait layout.
    float shortView=1.-smoothstep(345.,675.,screenPx.y);
    float margin=mix(.357+.085*shortView,.464+.038*shortView,1.-step(1.08,aspect));
    strength*=mix(smoothstep(margin,margin+.066,y),1.,smoothstep(1.4,1.51,page));
    float glyph=star>.93?(magnitude>.74?-2.:-1.):letter.x;
    paint(color,strength,size,glyph,angle,star*.36);
  }
`;
