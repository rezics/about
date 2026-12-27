import { Group, Mesh, PlaneGeometry, ShaderMaterial } from 'three';
import { lines } from '../content/railway.en';
import type { Frame } from '../torii/types';
import { seedRandom, type Ink } from './ink';

const paper = /* glsl */ `
  uniform float page, sky, clock;
  uniform vec3 screenPx;
  float noise(vec2 uv){
    vec3 p=fract(uv.xyx*.1031);
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  void main(){
    vec2 st=gl_FragCoord.xy/(screenPx.xy*screenPx.z);
    float a=screenPx.x/screenPx.y;
    vec2 uv=(st-.5)*vec2(a,1.);
    float dusk=sin(3.14159265*sky);
    float edge=dot(uv,uv)/max(.8,a);
    float bank=exp(-3.9*abs(uv.y+.11-cos(uv.x*3.41+clock*.04)*.06));
    vec3 day=vec3(.995,.997,1.)-vec3(.077,.049,.028)*bank-vec3(.016,.009,0.)*edge;
    vec3 dark=vec3(.013,.042,.102)+vec3(.021,.056,.093)*bank+vec3(.009,.019,.024)*(1.-st.y);
    float rise=exp(-length((uv-vec2(.35,-.13))*vec2(1.29,2.15))*3.1);
    dark+=vec3(.024,.034,.065)*rise;
    // Dusk travels down the sky. Letter peaks at the horizon catch the last light.
    float height=sky+dusk*(st.y-.48)*.72;
    float twilight=smoothstep(.05,.62,height);
    float horizon=exp(-13.*abs(height-.435))*dusk;
    float galacticY=.02+sin(4.45*uv.x+.87+page*.32+clock*.031)*.092+uv.x*.55;
    float dust=exp(-8.*abs(uv.y-galacticY));
    float milky=sky*(1.-smoothstep(2.14,2.8,page));
    dark+=vec3(.048,.118,.208)*dust*milky;
    vec3 blue=vec3(.11,.241,.48)+vec3(.12,.098,.082)*rise;
    vec3 evening=mix(blue,dark,smoothstep(.35,.93,height));
    vec3 color=mix(day,evening,twilight);
    color=mix(color,vec3(1.,.746,.578),clamp(horizon*.92+rise*.83*dusk,0.,1.));
    float grain=noise(gl_FragCoord.xy);
    gl_FragColor=vec4(color+(grain-.5)*(.016+.006*sky),1.);
  }
`;

// A row follows the local tangent of a ridge. The change in size between
// layers represents depth. Near the crest individual sorts leave the row.
const ridge = /* glsl */ `
  attribute vec4 letter;
  attribute vec3 tone;
  float profile(float u,float n,float t) {
    float x=u*6.283185;
    float valley=.052*cos(x*.98+.15+t*.50);
    float ripple=.048*sin(x*1.72-5.4*n+t*.48)+.022*cos(x*2.38+2.61*n-.45*t);
    return .657+.196*n+valley+ripple;
  }
  void main() {
    float layer=position.z;
    float near=layer*layer;
    float id=letter.x;
    float speed=.23+.12*near;
    float ratio=screenPx.x/screenPx.y;
    float portrait=1.-smoothstep(.8,1.24,ratio);
    float advance=clamp(screenPx.y/900.,.82,1.48);
    float unit=advance*(.81+.19*smoothstep(380.,860.,screenPx.x));
    float toward=smoothstep(.024,.85,page);
    float away=smoothstep(1.04,1.98,page);
    float move=smoothstep(.02,.94,page);
    float travel=clock*speed*.47+1.2*move;
    float zoom=1.+.85*layer*toward+1.43*away;
    float x=position.x*unit*zoom/screenPx.x;
    x+=(.047*near+.064*layer)*toward+.25*layer*away-.018*near*hand.x;
    float ridgeTime=layer*1.2+travel;
    float scaleX=mix(.69,1.,smoothstep(.46,1.4,ratio));
    float u=x*scaleX-layer*.23*move-away*.09;
    float line=position.y;
    float slope=(profile(u+.002,layer,ridgeTime)-profile(u-.002,layer,ridgeTime))/.004;
    float base=profile(u,layer,ridgeTime)-.039*(1.-layer)+.041*portrait;
    base+=.022*near*portrait*sin(5.*u*6.283185+ridgeTime);
    float rowY=line*letter.y*(.87+.12*layer)*unit*zoom/screenPx.y;
    float y=base+rowY*(1.+.14*cos(12.*u+ridgeTime));
    y+=(.043+.005*layer)*toward+(.11*layer-.032)*away;
    y+=.008*near*hand.y+sin(8.*u+.07*line+.77*clock)*.005;
    float k=letter.z,seed=letter.w;
    float endline=smoothstep(.14,.39,abs(x));
    float gust=endline*step(.973,seed)*(.47+.53*sin(3.54*ridgeTime+8.*k))*(1.-smoothstep(.012,.16,rowY));
    float wind=pow(k,12.)*(.5+.42*sin(u*13.2-ridgeTime*3.2+layer*21.));
    float takeoff=clamp((1.-smoothstep(0.,.086,rowY))*wind+.003*near+gust,0.,1.);
    float free=smoothstep(1.12,1.92,page+.18*seed-.05*line);
    float drift=takeoff+free;
    x+=(.069+.053*cos(clock*.52+seed*33.))*drift+.16*free;
    y-=drift*(.305+.083*sin(clock*.8+seed*133.))+.42*free*seed;
    vec2 d=(vec2(x*2.,1.-y*2.)-hand.xy)*vec2(ratio,1.);
    float touch=hand.z*exp(-21.*dot(d,d));
    x+=touch*d.x*.28;
    y-=touch*d.y*.24;
    gl_Position=vec4(x*2.,1.-y*2.,.7,1.);
    float fade=1.-smoothstep(1.47,2.03,page);
    float alpha=mix(.104,.815,pow(layer,2.1))*(.87+seed*.29);
    float focus=1.-smoothstep(.12,.51,abs(x));
    float shelter=mix(.66,.70,portrait);
    alpha*=smoothstep(shelter-.061,shelter+.071,y+.077*(1.-focus)+.2*toward+drift*.48);
    // Only the front of each ridge is visible. A few lifted letters cross the skyline.
    float next=layer+.25;
    float nextU=u-.0575*move;
    float lip=profile(nextU,next,ridgeTime+.30)-.039*(1.-next)+.041*portrait+(.043+.005*next)*toward;
    float hidden=smoothstep(lip-.019,lip+.004,y);
    alpha*=1.-max(hidden,smoothstep(.054,.164,rowY))*(1.-step(.89,layer));
    alpha*=1.-.53*smoothstep(.895,.964,y);
    alpha*=1.-.53*drift;
    alpha*=1.-.78*smoothstep(.07,.43,takeoff)*(1.-endline);
    alpha*=1.-.32*(1.-layer)*step(.5,layer);
    vec3 color=mix(ink,vec3(.24,.34,.48),1.-layer);
    color=mix(color,red,tone.x);
    float size=letter.y*unit*zoom*(1.+wind*.21+gust*.85);
    float tilt=atan((slope-1.68*rowY*sin(12.*u+ridgeTime))*scaleX/ratio)+drift*(.7*sin(clock*.54+seed*22.)+.6*seed)+touch*1.04;
    paint(mix(color,vec3(.77,.85,1.),sky),alpha*fade,size,id,tilt,free*.28);
  }
`;

const stars = /* glsl */ `
  attribute vec4 grain;
  void main(){
    float z=position.z;
    float a=screenPx.x/screenPx.y;
    float r=grain.r, seed=grain.g;
    float free=grain.a;
    float rise=smoothstep(1.1,1.94,page+z*.19);
    float sheet=1.-smoothstep(5.14,5.9,page);
    float night=rise*sheet;
    float zoom=1.+.2*sin(page*1.71+z*2.3);
    vec2 p=position.xy*zoom;
    p.x+=.078*cos(clock*.18+seed*144.+z)+.19*page;
    p.y+=.05*sin(clock*.22+seed*163.)-.145*page;
    p=fract((p+.7)/1.4)*1.4-.7;
    float river=step(.33,seed);
    vec2 air=p;
    float skyRoute=smoothstep(1.37,1.9,page)*(1.-smoothstep(2.16,2.86,page));
    float u=p.x*mix(1.,a,skyRoute);
    float arc=sin(4.45*u+.87+page*.32+clock*.031)*.092+u*.55+.02;
    float band=sin(4.2*p.x+.64*page+clock*.031)*.121+p.x*.45+.057;
    band=mix(band,arc,skyRoute);
    float dust=p.y*(.125+z*z*.53);
    p.y=mix(p.y,band+dust,river);
    float weather=1.-smoothstep(.033,.25,abs(air.y+.147));
    vec2 d=vec2(p.x*2.,p.y*2.)-hand.xy;
    float weight=exp(-9.*dot(d*vec2(a,1.),d*vec2(a,1.)))*hand.z;
    p+=d*weight*.09;
    p.x+=hand.x*.031*z;
    p.y+=hand.y*.03*z;
    p+=vec2(.06*(-p.y),.08*p.x)*sin(page*.43+z*.12)*night;

    float lens=.5+.5*sin(clock*.73+seed*395.1);
    float zoomIn=smoothstep(.04,.66,page)*(1.-smoothstep(.66,1.64,page));
    air*=1.+zoomIn*(.14+.49*z);
    float breeze=sin(clock*.37+seed*43.);
    air.x+=.015*breeze+hand.x*.04*z;
    air.y+=.018*lens+.013*breeze;
    vec2 here=mix(air,p,night);
    gl_Position=vec4(here*2.,.88,1.);
    bool type=free>.986;
    float magnitude=pow(r,17.);
    float pulse=(.55+.45*pow(lens,2.));
    float cross=step(.988,r);
    float close=smoothstep(.68,1.,z);
    float size=mix(.93+z*1.36,.86+z*.89+skyRoute*.41,night);
    float font=(8.+17.*close+8.*z)*clamp(screenPx.y/860.,.72,1.6);
    if(type)size=mix(font*(1.+.91*zoomIn),font*.39,night);
    else size+=cross*magnitude*night*(12.+13.*pulse);
    float airInk=(type?.158+.32*r:.037+.058*r)*(.49+.63*weather);
    float safe=1.-smoothstep(.18,.355,length(air*vec2(1.4,.76)));
    airInk*=1.-.8*safe;
    airInk*=1.+.51*zoomIn;
    float opacity=mix(airInk,(.186+2.15*magnitude)*(.5+.5*z)*pulse,night);
    // Give the type a clear patch of sky on either side of the orbit.
    float west=1.-smoothstep(-.24,.06,here.x);
    float east=smoothstep(.02,.225,here.x);
    float turn=step(1.3,a)*smoothstep(4.31,4.68,page)*(1.-smoothstep(5.28,5.64,page));
    float avoid=smoothstep(1.65,1.98,page)*mix(west,east,turn);
    avoid*=mix(smoothstep(.06,.25,here.y),1.,smoothstep(2.34,2.79,page));
    avoid=mix(avoid,smoothstep(.03,.21,here.y),1.-step(1.08,a));
    float clearSky=1.-.85*avoid*night;
    float bottom=smoothstep(-.5,-.37,here.y);
    opacity*=clearSky*(1.+skyRoute*.97)*mix(1.,.12+.88*bottom,night);
    opacity*=mix(1.,1.-smoothstep(.6,.699,abs(air.y)),night*river);
    float gold=step(.91,fract(seed*14.23));
    vec3 hue=mix(mix(ink,red,gold),mix(vec3(.62,.795,1.),vec3(1.,.782,.467),gold),night);
    float glyph=type?grain.b:mix(-1.,-2.,cross*night);
    paint(hue,opacity,size,glyph,seed*7.+.4*sin(clock*.43+23.*z),type?close*.75:.28);
  }
`;

export function createLandscape(ink: Ink, compact: boolean) {
  const root = new Group();
  const sheet = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      uniforms: ink.uniforms,
      vertexShader: 'void main(){gl_Position=vec4(position.xy,.99,1.);}',
      fragmentShader: paper,
      depthTest: false,
      depthWrite: false,
    }),
  );
  sheet.frustumCulled = false;
  sheet.renderOrder = -100;
  root.add(sheet);
  const rand = seedRandom(42987);
  const pos: number[] = [],
    letters: number[] = [],
    warmth: number[] = [];
  for (let bank = 0; bank < 5; bank++) {
    const layer = bank * 0.25;
    const size = [9.5, 11, 13, 16, 20][bank]!;
    const rows = [13, 14, 13, 11, 15][bank]!;
    for (let row = 0; row < rows; row++) {
      const line = lines[(row + bank * 3) % lines.length]!;
      let at = Math.floor(rand() * line.length);
      let x = -(compact ? 1120 : 1510);
      const highlight = Math.floor(rand() * 100);
      while (x < (compact ? 1120 : 1510)) {
        const char = line[at++ % line.length]!;
        const { id, advance } = ink.type.get(char)!;
        x += size * advance * 0.5;
        if (char !== ' ') {
          pos.push(x, row, layer);
          letters.push(id, size, rand(), rand());
          warmth.push(row === 0 && at % 147 < 6 && highlight > 65 ? 0.85 : 0, 0, 0);
        }
        x += size * advance * 0.5;
      }
    }
  }
  const type = ink.points(pos, { letter: [4, letters], tone: [3, warmth] }, ridge, 5);
  const places: number[] = [],
    specks: number[] = [];
  for (let i = 0; i < (compact ? 10240 : 24576); i++) {
    places.push(rand() * 1.4 - 0.7, rand() * 1.4 - 0.7, rand());
    specks.push(rand(), rand(), Math.floor(1 + rand() * (ink.type.size - 1)), rand());
  }
  const dust = ink.points(places, { grain: [4, specks] }, stars, 1);
  root.add(type, dust);
  return {
    root,
    update(frame: Frame) {
      type.visible = frame.progress * 7 < 2.03;
    },
    dispose() {
      sheet.material.dispose();
      sheet.geometry.dispose();
    },
  };
}
