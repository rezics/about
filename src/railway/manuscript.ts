import { Matrix4, Vector3 } from 'three';
import type { Ink } from './ink';

// A single line in the right-hand page carries the title from the gate.
// Both the nib and the printed characters follow the same curved leaf.
export const margin = 0.107;
export const headline = -0.821;

export function manuscript(ink: Ink) {
  const title = [...ink.text.motto].map((c) => ({ ...ink.type.get(c)!, space: c === ' ' }));
  const width = title.reduce((sum, c) => sum + c.advance, 0);
  const size = Math.min(0.072, 0.735 / width);
  const uniforms = {
    bound: { value: new Matrix4() },
    pen: { value: new Vector3() },
    phase: { value: 0 },
  };
  return { title, size, length: size * width, uniforms };
}
export type Manuscript = ReturnType<typeof manuscript>;

// Each leaf follows an arc of fixed length. Alter the angle at the binding
// and the curvature while keeping every character attached to the paper.
export const page = /* glsl */ `
  uniform mat4 bound;
  uniform vec3 pen;
  uniform float phase;
  vec3 openPage(float u, float v, float lift, float side) {
    float turning=max(0.,lift);
    float stack=max(0.,-lift);
    float arrive=1.-smoothstep(-.686,-.061,phase);
    float release=smoothstep(.018,.691,phase);
    float flex=.057*sin(v*2.3+clock*.65+turning*3.8+side)*turning;
    float start=.661+turning*1.31+flex-.088*stack;
    start=mix(start,.087+.27*turning,arrive)+release*(.61*turning-.26);
    float bend=.81-.299*turning+.032*side+.134*sin(v*2.2+turning*4.+side);
    bend=mix(bend,.128,arrive);
    float phi=start-bend*u;
    float x=(sin(start)-sin(phi))/bend;
    float y=(cos(phi)-cos(start))/bend;
    y-=.126*stack+.286;
    y+=.031*sin(u*3.1416)*cos(v*3.7+lift)+.04*turning;
    float corner=turning*u*u;
    y+=corner*(.122*sin(v*3.1+.41*clock+lift*4.)+.064*cos(v*1.76-side));
    x+=corner*(.113*sin(v*2.35+lift*6.1+1.1*side)+.051*cos(v*4.22+clock*.41));
    x+=.019*tanh(u*6.);
    return vec3(side*x,y,.762*v+.042*sin(u*3.7)*turning);
  }

  vec4 nibPoint() {
    return bound*vec4(openPage(pen.z,${headline},0.,1.),1.);
  }
  vec2 framePage(vec4 nib) {
    return (pen.xy-nib.xy/nib.w)*(1.-smoothstep(-.759,-.146,phase));
  }
`;
