import { type Group } from 'three';
import { pageHeight } from './book';
import { ease } from './course';
import { Paper, type Point, wash } from './islands/paper';
import type { Sculpture } from './types';

// A second cut of the same silhouette, folded lengthways to catch the light.
// One crease down each beam and a narrow return of gold on the upper edge.
function relief(card: Paper) {
  const red = 0xeb391c, shade = 0x841525, sun = 0xffbf59, black = 0x211c37;
  function strip(section: (t: number, s: number, d: number) => Point, count: number,
    base: number, light: number, dark: number) {
    for (let i = 0; i < count; ++i) {
      const a = i / count, b = (i + 1) / count;
      const left = section(a, -1, 0), right = section(a, 1, 0);
      const endLeft = section(b, -1, 0), endRight = section(b, 1, 0);
      const ridge = section(a, .26, 1), end = section(b, .26, 1);
      card.quad(left, endLeft, end, ridge, dark, dark, base, base);
      card.quad(ridge, end, endRight, right, base, light, light, light);
      card.quad(left, endLeft, section(b,-1,-1), section(a,-1,-1), dark);
      card.quad(right, endRight, section(b,1,-1), section(a,1,-1), light);
      card.quad(section(a,-1,-1), section(b,-1,-1), section(b,1,-1), section(a,1,-1), dark);
      if (!i) card.triangle(left,right,ridge,sun);
      else if (i+1 === count) card.triangle(endLeft,endRight,end,sun);
    }
  }
  function bar(width: number, y: number, h: number, depth: number, arc: number,
    dye: number, rim: number, edge: number, offset = 0) {
    strip((t,s,d) => {
      const u = t * 2 - 1;
      return [u * width, y + s*h*.5 + arc*Math.pow(Math.abs(u),2.65), offset + d*depth];
    }, arc ? 32 : 1, dye,rim,edge);
  }
  for (const sign of [-1, 1]) {
    const post = (low: number, high: number, width: number, dye: number, rim: number, edge: number) => {
      strip((t,s,d) => {
        const y = low + (high-low)*t;
        return [sign*(2.31-y*.051)+width*s, y, d*width*.76];
      }, 1, dye,rim,edge);
    };
    post(-.14,4.91,.216,red,0xff7425,shade);
    post(-.12,.64,.24,black,0x533339,0x100e23);
    post(.612,.686,.249,sun,0xffeba1,0xb34c10);
    post(4.59,4.72,.276,sun,0xffefa8,0x7e271d);
    post(4.73,4.99,.324,black,0x4c3545,0x100d1b);
    card.quad([sign*3.2,3.59,.1],[sign*3.01,3.59,.1],[sign*3.01,3.905,.1],[sign*3.2,3.905,.1],black);
  }
  bar(3.18,3.75,.29,.077,0,red,0xff8131,shade);
  bar(.235,4.39,.965,.078,0,0xe14613,0xf98823,0xb81612);
  bar(3.61,4.967,.328,.201,.39,red,0xff7943,shade);
  bar(3.76,5.164,.084,.226,.452,sun,0xfff5ae,shade);
  bar(3.87,5.264,.128,.29,.47,red,0xff5723,shade);
  bar(3.98,5.427,.213,.3,.533,black,0x654243,0x1b101a);
  bar(4.01,5.549,.043,.31,.54,sun,0xffdf7c,shade);
  const disc = (r: number, angle: number): Point => [r*Math.cos(angle),4.37+r*Math.sin(angle),.116];
  for (let i = 0; i < 24; ++i) {
    const a = i*Math.PI/12, b = a+Math.PI/12;
    card.triangle(disc(0,0),disc(.138,a),disc(.138,b),wash(sun,0xfffdda,.5+.5*Math.sin(a)));
  }
}

/** A pop-up hinge opens at the waterline. Once behind the eye, the next
 * fold opens from the book, bringing the threshold back into the picture. */
export function createFoldedGate(parent: Group, compact: boolean): Sculpture {
  const card = new Paper(compact);
  relief(card);
  const gate = card.mount();
  gate.name = 'Second fold';
  parent.add(gate);
  return {
    update({ progress: p }) {
      const onPaper = p >= .468;
      const open = onPaper ? ease(.605,.702,p) : ease(.15,.303,p);
      // The miniature folds out of the central gutter. A broad, flat
      // lintel here would cut through the curved page before it lifted.
      const fold = onPaper ? ease(.605,.647,p) : 1;
      const x = onPaper ? -.18 * fold : -.53;
      gate.visible = open > 0;
      const y = onPaper ? pageHeight(1.26*fold,p) : -.33*(1-open);
      gate.scale.setScalar(onPaper ? .578 * fold : .867);
      gate.position.set(x,y,onPaper ? -16.52 : -9.89);
      gate.rotation.set((open-1)*Math.PI*(onPaper ? .37 : .5), onPaper ? .104 : -.061, 0, 'YXZ');
    },
    dispose() {
      parent.remove(gate);
      gate.geometry.dispose();
      gate.material.uniforms.fibres!.value.dispose();
      gate.material.dispose();
    },
  };
}
