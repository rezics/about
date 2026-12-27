import type { Group } from 'three';
import type { Frame, Sculpture } from '../types';
import { sanctuary } from './hall';
import { Paper } from './paper';
import { autumn, pines } from './pines';
import { ranges } from './ranges';
import { contactShadow } from './shadow';
import { shore } from './shore';

export function createIslands(parent: Group, compact: boolean): Sculpture {
  const card = new Paper(compact);
  ranges(card);
  shore(card);
  pines(card);
  autumn(card);
  sanctuary(card);
  const mesh = card.mount();
  parent.add(mesh);
  const shadow = contactShadow(parent, mesh.geometry);

  return {
    update(frame: Frame) {
      shadow.update(frame);
    },
    dispose() {
      shadow.dispose();
      parent.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.uniforms.fibres!.value.dispose();
      mesh.material.dispose();
    },
  };
}
