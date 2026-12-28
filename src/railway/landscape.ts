import { Group, Mesh, PlaneGeometry, ShaderMaterial, Vector2, type Vector3 } from 'three';
import { createFirmament, milkyWay } from './firmament';
import { createDrift, createHills } from './hills';
import type { Frame } from '../torii/types';
import { seedRandom, type Ink } from './ink';

const paper = /* glsl */ `
  uniform float page, sky, clock;
  uniform vec3 screenPx;
  uniform vec2 signal;
  ${milkyWay}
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
    float grain=noise(gl_FragCoord.xy);
    float milky=smoothstep(1.44,1.84,page)*(1.-smoothstep(2.46,2.91,page));
    milky+=smoothstep(4.45,4.815,page)*(1.-smoothstep(4.944,5.182,page));
    if(milky>0.) {
      vec3 space=vec3(.016,.035,.092)+vec3(.009,.02,.04)*st.y;
      dark=mix(dark,space+starlight(st-.5,grain),milky);
    }
    vec3 blue=vec3(.11,.241,.48)+vec3(.12,.098,.082)*rise;
    vec3 evening=mix(blue,dark,smoothstep(.35,.93,height));
    vec3 color=mix(day,evening,twilight);
    color=mix(color,vec3(1.,.746,.578),clamp(horizon*.92+rise*.83*dusk,0.,1.));
    // Dawn starts as a point in the far doorway. Its reflection runs
    // along the sleepers before the paper takes the colour of the sky.
    if(page>5.05 && page<5.92) {
      vec2 p=(st-.5-.5*signal)*vec2(a,1.);
      float depart=smoothstep(5.05,5.68,page);
      float spread=smoothstep(5.151,5.58,page);
      float dawn=smoothstep(5.257,5.805,page);
      float hue=smoothstep(5.168,5.49,page);
      float reflection=smoothstep(.0,.29,-p.y);
      float width=.031+.61*depart*depart;
      float clouds=texture2D(flecks,p*vec2(.087,.44)+vec2(.226,.93)).x-.5;
      clouds+=.42*(texture2D(flecks,p*vec2(.19,2.1)+vec2(.5,page*.014)).z-.5);
      float altitude=abs(p.y)+.035*clouds*hue;
      float mist=exp(-max(.0,altitude)*5.4-.53*abs(p.x));
      vec3 toward=vec3(.052,.113,.261)+vec3(.186,.109,.125)*mist;
      toward+=vec3(.053,.062,.086)*clouds;
      vec3 air=mix(dark,toward,hue);
      float ray=length(p*vec2(.69,1.12));
      float scatter=exp(-ray/width);
      vec3 warm=vec3(1.,.512,.201);
      vec3 rose=vec3(1.,.667,.474);
      air+=rose*mist*.156*hue+warm*scatter*mix(.243,.77,hue);
      air+=vec3(.406,.172,.171)*mist*mist*spread*(1.+.25*clouds);
      air+=vec3(.113,.057,.031)*exp(-2.17*abs(p.x)/(width+.008))*reflection*hue;
      float core=exp(-length(p)*371.)+exp(-length(p*vec2(.16,1.))*211.);
      core+=.43*exp(-length(p*vec2(1.,.13))*573.);
      air+=vec3(1.,.907,.689)*core*1.9;
      float paperLight=smoothstep(.14,.995,dawn+.26*scatter+.065*mist*hue);
      vec3 clear=mix(air,day,paperLight);
      float reach=smoothstep(5.05,5.199,page)*(1.-smoothstep(5.709,5.919,page));
      color=mix(color,clear,reach);
    }
    gl_FragColor=vec4(color+(grain-.5)*(.016+.006*sky),1.);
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
    float band=sin(4.2*p.x+.64*page+clock*.031)*.121+p.x*.45+.057;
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
    float cross=step(.988,r)*smoothstep(1.68,2.53,page);
    float close=smoothstep(.68,1.,z);
    float size=mix(.93+z*1.36,.86+z*.89,night);
    float font=(8.+17.*close+8.*z)*clamp(screenPx.y/860.,.72,1.6);
    if(type)size=mix(font*(1.+.91*zoomIn),font*.39,night);
    else size+=cross*magnitude*smoothstep(.37,.91,night)*(12.+13.*pulse);
    float airInk=(type?.158+.32*r:.037+.058*r)*(.49+.63*weather);
    float safe=1.-smoothstep(.18,.355,length(air*vec2(1.4,.76)));
    airInk*=1.-.8*safe;
    airInk*=1.+.51*zoomIn;
    float opacity=mix(airInk,(.186+2.15*magnitude)*(.5+.5*z)*pulse,night);
    // Give the type a clear patch of sky on either side of the crossing.
    float west=1.-smoothstep(-.24,.06,here.x);
    float east=smoothstep(.02,.225,here.x);
    float turn=step(1.08,a)*smoothstep(4.32,4.68,page)*(1.-smoothstep(5.28,5.64,page));
    float avoid=smoothstep(1.65,1.98,page)*mix(west,east,turn);
    avoid*=mix(smoothstep(.06,.25,here.y),1.,smoothstep(2.34,2.79,page));
    avoid=mix(avoid,smoothstep(.03,.21,here.y),1.-step(1.08,a));
    float clearSky=1.-.85*avoid*night;
    float centre=smoothstep(2.71,3.095,page)*(1.-smoothstep(3.22,3.57,page));
    clearSky*=1.-.94*centre*(1.-smoothstep(.112,.34,length(here-vec2(0.,.024))));
    float bottom=smoothstep(-.5,-.37,here.y);
    opacity*=clearSky*mix(1.,.12+.88*bottom,night);
    opacity*=mix(1.,1.-smoothstep(.6,.699,abs(air.y)),night*river);
    float gold=step(.91,fract(seed*14.23));
    vec3 hue=mix(mix(ink,red,gold),mix(vec3(.62,.795,1.),vec3(1.,.782,.467),gold),night);
    float crossing=smoothstep(.36,.54,page)*(1.-smoothstep(1.4,1.62,page));
    float top=mix(.09,-.027,1.-step(1.08,a));
    opacity*=1.-.86*crossing*smoothstep(top-.105,top,here.y);
    opacity*=1.-smoothstep(1.35,1.68,page)+smoothstep(2.53,2.93,page);
    float glyph=type?grain.b:mix(-1.,-2.,cross*step(.37,night));
    paint(hue,opacity,size,glyph,seed*7.+.4*sin(clock*.43+23.*z),type?close*.75:.28);
  }
`;

export function createLandscape(ink: Ink, compact: boolean) {
  const root = new Group();
  const sky = createFirmament(ink, compact);
  const signal = new Vector2();
  const sheet = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      uniforms: { ...sky.uniforms, signal: { value: signal } },
      vertexShader: 'void main(){gl_Position=vec4(position.xy,.99,1.);}',
      fragmentShader: paper,
      depthTest: false,
      depthWrite: false,
    }),
  );
  sheet.frustumCulled = false;
  sheet.renderOrder = -100;
  root.add(sheet);
  // Stable across changes to the number of letters in the hills.
  const rand = seedRandom(compact ? 2940600109 : 3111487275);
  const type = createHills(ink, compact);
  const places: number[] = [],
    specks: number[] = [];
  for (let i = 0; i < (compact ? 10240 : 24576); i++) {
    places.push(rand() * 1.4 - 0.7, rand() * 1.4 - 0.7, rand());
    specks.push(rand(), rand(), Math.floor(1 + rand() * (ink.type.size - 1)), rand());
  }
  const dust = ink.points(places, { grain: [4, specks] }, stars, 1);
  const drift = createDrift(ink);
  root.add(type, drift, dust, sky.cloud);
  return {
    root,
    update(frame: Frame, beacon?: Vector3) {
      signal.set(beacon?.x ?? 0, beacon?.y ?? 0);
      drift.visible = frame.progress * 7 > 0.41 && frame.progress * 7 < 1.73;
      type.visible = frame.progress * 7 < 2.03;
      dust.visible = frame.progress * 7 < 1.68 || frame.progress * 7 > 2.53;
      sky.update(frame);
    },
    dispose() {
      sky.dispose();
      sheet.material.dispose();
      sheet.geometry.dispose();
    },
  };
}
