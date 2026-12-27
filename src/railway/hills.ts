import { course } from '../torii/course';
import { fields, lines } from '../content/railway.en';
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
    // Keep the rising ridges below the optical centre of the gate.
    float shortView=1.-smoothstep(345.,675.,screenPx.y);
    float margin=mix(.357+.085*shortView,.464+.038*shortView,1.-step(1.08,aspect));
    strength*=mix(smoothstep(margin,margin+.066,y),1.,smoothstep(1.4,1.51,page));
    float glyph=star>.93?(magnitude>.74?-2.:-1.):letter.x;
    paint(color,strength,size,glyph,angle,star*.36);
  }
`;

// A current lifts a few words above the hills. Midway through the crossing
// their letters are still readable. The same grains join the night sky.
export function createDrift(ink: Ink) {
  const rand = seedRandom(1243);
  const path = course(
    [-1, 0, 1, 2, 2.5, 3, 4, 5, 6],
    [
      [-0.16, 0.085, 0.247, 0.415, 0.503, 0.61, 0.779, 0.918, 1.17],
      [0.38, 0.284, 0.237, 0.328, 0.298, 0.175, 0.24, 0.276, 0.111],
      [-0.29, 0.161, 0.489, 0.819, 1.24, 0.767, 0.486, 0.168, -0.24],
      [0.285, 0.218, 0.154, 0.225, 0.27, 0.393, 0.331, 0.428, 0.24],
    ],
  );
  const pos: number[] = [],
    marks: number[] = [];
  function stamp(u: number, code: number, offset: number) {
    const p = path(u);
    pos.push(p[0]!, p[1]!, p[2]!);
    marks.push(p[3]!, code, offset, rand());
  }
  fields.forEach((name, i) => {
    const word = [...name].map((c) => ink.type.get(c)!);
    let x = -word.reduce((total, c) => total + c.advance, 0) / 2;
    for (const { id, advance } of word) {
      stamp(i, id, x + advance * 0.5);
      x += advance;
    }
    stamp(i, -2, 0);
  });
  for (let i = 0; i < 7600; i++) {
    const u = rand() * 7 - 1;
    const current = Math.floor(12 * rand());
    const wave = (0.5 + 0.5 * Math.cos(2.7 * u + current * 0.42)) * Math.sin(4.28 * u + current * 0.81);
    const offset = 0.026 + 0.038 * wave + 0.005 * current + (rand() + rand() - 1) * (0.002 + 0.077 * rand() ** 6);
    stamp(u, -1, offset);
  }
  return ink.points(pos, { mark: [4, marks] }, air, 4);
}

const air = /* glsl */ `
  attribute vec4 mark;
  void main(){
    float tall=1.-step(1.08,screenPx.x/screenPx.y);
    vec2 p=mix(position.xy,vec2(position.z,mark.x),tall);
    float seed=mark.w;
    float glyph=mark.y;
    float word=step(-.5,glyph);
    float pin=1.-step(-1.5,glyph);
    float depth=.65+.32*sin(p.x*14.2-p.y*3.);
    float release=smoothstep(1.324,1.669,page-.081*p.x+.093*seed);
    float rise=1.-smoothstep(.372,.724,page+.117*p.x-.077*seed);
    float breath=sin(8.65*p.x+4.2*p.y+.38*clock);
    float em=min(screenPx.x*mix(.031,.073,tall),screenPx.y*.055);
    em*=.6+.435*depth;
    p.y+=.012*breath-(page-1.)*(.061+.047*depth);
    p.x+=.036*(p.x-.5)*(page-1.)+depth*hand.x*.009;
    p.y+=depth*hand.y*.009;
    p+=vec2(mark.z,-.855)*(em/screenPx.xy)*word;
    if(glyph == -1.)p.y+=mark.z*(1.-.32*tall);
    p.y+=rise*(.49-p.y+.04*seed)-release*(.43+.28*seed);
    p.x+=(rise+release)*(.093*sin(seed*12.)+.29*(p.x-.45));
    gl_Position=vec4(2.*p.x-1.,1.-2.*p.y,.76,1.);
    float loose=max(rise,release);
    float size=mix(.86+seed*1.17,em,word);
    size=mix(size,em*1.33,pin);
    size=mix(size,1.2+1.5*seed,loose);
    vec3 color=mix(ink,red,pin);
    color=mix(color,vec3(1.,.89,.675),smoothstep(.21,.55,sky));
    float opacity=mix((.115+.162*seed)*(1.-.25*tall),.59+.39*depth,word+pin);
    opacity*=(1.-smoothstep(.02,.94,rise))*(1.-smoothstep(.22,.9,release));
    float angle=loose*(seed-.5)*3.;
    paint(color,opacity,size,glyph,angle,.02);
  }
`;
