import { BufferGeometry, CylinderGeometry, TorusGeometry } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { plaque, postRadius, postX, roof, sweep, tie } from './architecture';
import { boss, braid, column, crescent, curvedBeam, paper, sleeveRadius, sleeveZ, stays, timber } from './joinery';
import type { GatePart } from './types';

const sides = [-1, 1];

/** Assemble the six-post gate in metres. Batch the hardware by material. */
export function createGate(compact = false): GatePart[] {
  const parts: GatePart[] = [];
  const red: BufferGeometry[] = [],
    black: BufferGeometry[] = [],
    gold: BufferGeometry[] = [];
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
    const beam = curvedBeam(half, y, height, depth, compact, name === 'cap' ? 0.124 : 0);
    if (finish === 'gold') gold.push(beam);
    else add(name, finish, beam);
  }
  const cap = roof[4];
  black.push(curvedBeam(cap.half, cap.y + cap.height + 0.095, 0.089, 0.135, compact, 0.035));
  const tieY = tie.y + tie.height / 2;
  add('tie', 'red', timber(2 * tie.half, tie.height, tie.depth, 0.021, 5).translate(0, tieY, 0));

  function roofEnd(side: number) {
    // Fit the two emblems to the rake of the end grain below the projecting eaves.
    const lintel = roof[0];
    const x = lintel.half - 0.021;
    const y = lintel.y + lintel.height / 2 + sweep(x);
    function face(g: BufferGeometry) {
      return g
        .rotateY((side * Math.PI) / 2)
        .rotateZ(-side * 0.115)
        .translate(side * x, y, 0);
    }
    black.push(face(timber(0.498, 0.373, 0.039, 0.01)));
    gold.push(face(ring(0.145, 0.007).translate(0, 0, 0.022)));
    const motif = side > 0 ? boss(0.096, compact) : crescent(compact);
    gold.push(face(motif.translate(0, 0, 0.025)));
    for (const dx of sides)
      for (const dy of sides) {
        gold.push(face(boss(0.014, compact).translate(dx * 0.194, dy * 0.134, 0.02)));
      }
  }

  function pillar(side: number) {
    const turn = column(side, 0, compact);
    red.push(turn(0.29, 4.944));
    black.push(turn(-0.12, 0.388, 0.026, 0.014), turn(4.69, 4.875, 0.062, 0.018, 0.026));
    gold.push(turn(0.37, 0.409, 0.033, 0.007), turn(0.46, 0.476, 0.006, 0.004), turn(4.655, 4.7, 0.035));

    // A key driven above the through-tenon locks the tie into each pillar.
    const tip = side * tie.half;
    black.push(timber(0.147, 0.365, 0.312, 0.014).translate(tip, tieY, 0));
    gold.push(timber(0.021, 0.372, 0.32, 0.005).translate(tip - side * 0.06, tieY, 0));
    gold.push(
      boss(0.041, compact)
        .rotateY((side * Math.PI) / 2)
        .translate(tip + side * 0.073, tieY, 0),
    );
    red.push(
      timber(0.47, 0.086, 0.208, 0.011)
        .rotateZ(-side * 0.105)
        .translate(side * 2.474, 3.945, 0),
    );
    for (const face of sides) {
      const pinX = side * postX(tieY);
      const z = face * postRadius(tieY);
      black.push(
        boss(0.061, compact)
          .rotateY(face < 0 ? Math.PI : 0)
          .translate(pinX, tieY, z),
      );
      gold.push(
        boss(0.035, compact)
          .rotateY(face < 0 ? Math.PI : 0)
          .translate(pinX, tieY, z + 0.015 * face),
      );
    }
  }

  function sleeve(side: number, z: number) {
    const turn = column(side, z, compact);
    red.push(turn(0.18, 2.435, -0.009), turn(2.358, 2.475, 0.016, 0.01, 0.032));
    black.push(turn(-0.12, 0.265), turn(2.456, 2.495, 0.051));
    gold.push(turn(0.254, 0.282, 0.005, 0.004), turn(2.333, 2.366, 0.024, 0.005));
    const x = side * postX(2.5);
    black.push(timber(0.46, 0.056, 0.46, 0.012).translate(x, 2.51, z));
    const hip = new CylinderGeometry(0.044, 0.317, 0.079, 4, 1, false, Math.PI / 4);
    black.push(hip.translate(x, 2.575, z));
  }

  function stay(side: number, y: number) {
    const x = side * postX(y);
    const reach = sleeveZ + 0.304;
    red.push(timber(0.162, 0.183, reach * 2, 0.014).translate(x, y, 0));
    for (const face of sides) {
      const z = face * reach;
      black.push(timber(0.169, 0.19, 0.062, 0.008).translate(x, y, z));
      gold.push(
        boss(0.029, compact)
          .rotateY(face < 0 ? Math.PI : 0)
          .translate(x, y, z + face * 0.031),
      );
    }
    for (const z of [-sleeveZ, 0, sleeveZ]) {
      const radius = z ? sleeveRadius(y) - 0.009 : postRadius(y);
      red.push(timber(0.169, 0.052, radius * 2 + 0.227, 0.007).translate(x, y + 0.109, z));
      const pin = boss(0.028, compact).rotateY((side * Math.PI) / 2);
      gold.push(pin.translate(x + side * radius, y, z));
    }
  }

  for (const side of sides) {
    roofEnd(side);
    pillar(side);
    for (const face of sides) sleeve(side, face * sleeveZ);
    for (const y of stays) stay(side, y);
  }

  const y = (plaque.top + plaque.bottom) * 0.5;
  red.push(timber(plaque.width, plaque.top - plaque.bottom, plaque.depth, 0.021, 5).translate(0, y, 0));
  gold.push(timber(0.456, 0.68, 0.067, 0.025, 5).translate(0, y, 0.115));
  black.push(timber(0.41, 0.628, 0.062, 0.023, 5).translate(0, y, 0.139));
  gold.push(boss(0.087, compact).translate(0, y, 0.171), ring(0.13, 0.009).translate(0, y, 0.175));

  add('joinery', 'red', mergeGeometries(red));
  add('fittings', 'black', mergeGeometries(black));
  add('gilding', 'gold', mergeGeometries(gold));
  add('rope-braid', 'gold', mergeGeometries(braid(compact)));
  add('shide-paper', 'gold', paper());
  return parts;
}
