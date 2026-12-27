import { BufferGeometry, CylinderGeometry, TorusGeometry } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { plaque, postRadius, postX, roof, sweep, tie } from './architecture';
import { boss, braid, column, crescent, curvedBeam, paper, sleeveRadius, sleeveZ, stays, timber } from './joinery';
import type { GatePart } from './types';

const sides = [-1, 1];

/** Assemble the six-post gate in metres. Keep the glass lens profiles
 * separate and batch the remaining work by material, including the pins. */
export function createGate(compact = false): GatePart[] {
  const parts: GatePart[] = [];
  const red: BufferGeometry[] = [], black: BufferGeometry[] = [], gold: BufferGeometry[] = [];
  function add(name: string, finish: GatePart['finish'], geometry: BufferGeometry) {
    geometry.name = name;
    geometry.computeBoundingBox();
    parts.push({ name, finish, geometry });
  }
  function ring(radius: number, wire: number) {
    return new TorusGeometry(radius, wire, compact ? 4 : 6, compact ? 20 : 36);
  }

  for (const layer of roof) {
    const { name, finish, half, y, height, depth } = layer;
    const beam = curvedBeam(half, y, height, depth, compact, name === 'cap' ? .124 : 0);
    if (finish === 'gold') gold.push(beam);
    else add(name, finish, beam);
  }
  const cap = roof[4];
  black.push(curvedBeam(cap.half, cap.y + cap.height + .095, .089, .135, compact, .035));
  const tieY = tie.y + tie.height / 2;
  add('tie', 'red', timber(2 * tie.half, tie.height, tie.depth, .021, 5).translate(0, tieY, 0));

  function roofEnd(side: number) {
    // Fit the two emblems to the rake of the end grain below the projecting eaves.
    const lintel = roof[0];
    const x = lintel.half - .021;
    const y = lintel.y + lintel.height / 2 + sweep(x);
    function face(g: BufferGeometry) {
      return g.rotateY(side * Math.PI / 2).rotateZ(-side * .115).translate(side * x, y, 0);
    }
    black.push(face(timber(.498, .373, .039, .01)));
    gold.push(face(ring(.145, .007).translate(0, 0, .022)));
    const motif = side > 0 ? boss(.096, compact) : crescent(compact);
    gold.push(face(motif.translate(0, 0, .025)));
    for (const dx of sides) for (const dy of sides) {
      gold.push(face(boss(.014, compact).translate(dx * .194, dy * .134, .02)));
    }
  }

  function pillar(side: number) {
    const turn = column(side, 0, compact);
    red.push(turn(.29, 4.944));
    black.push(turn(-.12, .388, .026, .014), turn(4.69, 4.875, .062, .018, .026));
    gold.push(turn(.37, .409, .033, .007), turn(.46, .476, .006, .004), turn(4.655, 4.7, .035));

    // A key driven above the through-tenon locks the tie into each pillar.
    const tip = side * tie.half;
    black.push(timber(.147, .365, .312, .014).translate(tip, tieY, 0));
    gold.push(timber(.021, .372, .32, .005).translate(tip - side * .06, tieY, 0));
    gold.push(boss(.041, compact).rotateY(side * Math.PI / 2).translate(tip + side * .073, tieY, 0));
    red.push(timber(.47, .086, .208, .011).rotateZ(-side * .105).translate(side * 2.474, 3.945, 0));
    for (const face of sides) {
      const pinX = side * postX(tieY);
      const z = face * postRadius(tieY);
      black.push(boss(.061, compact).rotateY(face < 0 ? Math.PI : 0).translate(pinX, tieY, z));
      gold.push(boss(.035, compact).rotateY(face < 0 ? Math.PI : 0).translate(pinX, tieY, z + .015 * face));
    }
  }

  function sleeve(side: number, z: number) {
    const turn = column(side, z, compact);
    red.push(turn(.18, 2.435, -.009), turn(2.358, 2.475, .016, .01, .032));
    black.push(turn(-.12, .265), turn(2.456, 2.495, .051));
    gold.push(turn(.254, .282, .005, .004), turn(2.333, 2.366, .024, .005));
    const x = side * postX(2.5);
    black.push(timber(.46, .056, .46, .012).translate(x, 2.51, z));
    const hip = new CylinderGeometry(.044, .317, .079, 4, 1, false, Math.PI / 4);
    black.push(hip.translate(x, 2.575, z));
  }

  function stay(side: number, y: number) {
    const x = side * postX(y);
    const reach = sleeveZ + .304;
    red.push(timber(.162, .183, reach * 2, .014).translate(x, y, 0));
    for (const face of sides) {
      const z = face * reach;
      black.push(timber(.169, .19, .062, .008).translate(x, y, z));
      gold.push(boss(.029, compact).rotateY(face < 0 ? Math.PI : 0).translate(x, y, z + face * .031));
    }
    for (const z of [-sleeveZ, 0, sleeveZ]) {
      const radius = z ? sleeveRadius(y) - .009 : postRadius(y);
      red.push(timber(.169, .052, radius * 2 + .227, .007).translate(x, y + .109, z));
      const pin = boss(.028, compact).rotateY(side * Math.PI / 2);
      gold.push(pin.translate(x + side * radius, y, z));
    }
  }

  for (const side of sides) {
    roofEnd(side);
    pillar(side);
    for (const face of sides) sleeve(side, face * sleeveZ);
    for (const y of stays) stay(side, y);
  }

  const y = (plaque.top + plaque.bottom) * .5;
  red.push(timber(plaque.width, plaque.top - plaque.bottom, plaque.depth, .021, 5).translate(0, y, 0));
  gold.push(timber(.456, .68, .067, .025, 5).translate(0, y, .115));
  black.push(timber(.41, .628, .062, .023, 5).translate(0, y, .139));
  gold.push(boss(.087, compact).translate(0, y, .171), ring(.13, .009).translate(0, y, .175));

  add('joinery', 'red', mergeGeometries(red));
  add('fittings', 'black', mergeGeometries(black));
  add('gilding', 'gold', mergeGeometries(gold));
  add('rope-braid', 'gold', mergeGeometries(braid(compact)));
  add('shide-paper', 'gold', paper());
  return parts;
}
