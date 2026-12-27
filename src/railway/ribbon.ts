// Adjacent sculptures share a register of flowing type. Keep the phase and
// the projected coordinates identical on both sides of the hand-off.
export const ribbon = /* glsl */ `
  vec2 manuscript(float phase, float u, float seed) {
    float trace=fract(39.*seed);
    float strand=2.*(floor(seed*39.)+.5)/39.-1.;
    float fleck=fract(798.315*seed)-.5;
    float x=2.34*u-1.107;
    float drift=phase+sin(clock*.37+strand)*.058;
    float arch=1.-smoothstep(-.75,-.434,phase);
    float flex=.7*x+.22*sin(5.17*x+5.13*drift+2.)+.13*cos(3.72*x);
    float incoming=mix(flex,.77-1.58*x*x,arch);
    float outgoing=-.12-.23*x+.215*sin(4.63*x+5.27*drift+.095);
    float y=mix(incoming,outgoing,step(0.,phase));
    float flutter=sin(x*4.+drift*6.37+strand*.8);
    y+=strand*(.21+.17*flutter)+.083*sin(strand*3.12+7.*drift-4.88*x);
    y+=fleck*(.005+.073*pow(trace,6.));
    y+=.03*sin(43.15*strand)*(.5+.5*flutter);
    float tall=1.-step(1.08,screenPx.x/screenPx.y);
    return vec2(x,y*(1.-.47*tall)-.235*tall);
  }
`;
