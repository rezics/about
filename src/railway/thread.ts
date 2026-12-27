import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Group, Points, ShaderMaterial, Vector3 } from 'three';
import { step } from '../torii/framing';
import type { Frame } from '../torii/types';
import { baseline, filmSurface, noteX, ring, shaft, staff } from './crossings/plates';
import { nightAt, stations } from './layout';

const departure = 3.27;
const [startX, startY] = stations[3];
const { sin, cos } = Math;
const X = new Vector3(1, 0, 0);
const Y = new Vector3(0, 1, 0);
const Z = new Vector3(0, 0, 1);
const [tilt, radius] = ring(7, 1);

// Follow the pin through the first part of the map's turn into the reel.
function observatory(p: Vector3, t: number, { pointer }: Frame) {
  const turn = step(0, 1, step(3.3, 3.72, t));
  const arc = sin(Math.PI * turn);
  const up = startY * 1.36;
  p.set(startX, startY, 0).applyAxisAngle(Z, turn * 1.32);
  p.x += (-up - p.x) * turn;
  p.y += (0.22 * sin(5 * up) + startX * 0.24 - p.y) * turn + arc * startX * 0.38;
  p.z = arc * (0.46 * cos(3 * startY) + 0.74 * startX);
  p.x += pointer.x * p.z * 0.142;
  p.y += pointer.y * p.z * 0.142;
  return p;
}

// Apply the same pointer tilt and clock as the prints in crossings/shaders.ts.
function reel(p: Vector3, t: number, { time, pointer }: Frame) {
  const u = -1.93 + 1.62 * step(3.55, 4.05, t);
  const v = 0.31 - 0.81 * step(3.56, 3.745, t);
  p.set(...filmSurface(u, v));
  // The third and eighth notes lie on the same line of the staff.
  const x = noteX(2) + (noteX(7) - noteX(2)) * step(4, 4.42, t);
  const [y, z] = staff(x);
  const drop = step(3.88, 4, t);
  p.x += (x - p.x) * drop;
  p.y += (y + 0.023 - p.y) * drop;
  p.z += (z - p.z) * drop;
  p.y += 0.015 * sin(p.x * 4.1 - time * 0.54 + 2.4 * p.z);
  p.applyAxisAngle(Y, -0.067 * sin(time * 0.399) - 0.12 * pointer.x);
  return p.applyAxisAngle(X, -0.084 * sin(time * 0.28) + 0.077 * pointer.y);
}

function readers(p: Vector3, t: number, { time, pointer }: Frame) {
  const angle = -1.35 + 5.15 * step(4.44, 5.51, t) - 0.1 * sin(time * 0.44);
  p.set(cos(angle) * radius, sin(angle) * radius, 0);
  p.applyAxisAngle(X, tilt * 3.4).applyAxisAngle(Z, tilt * 4.3);
  p.applyAxisAngle(X, 0.847 + 0.044 * sin(time * 0.3) - pointer.y * 0.13);
  p.applyAxisAngle(Z, 0.356 + 0.083 * pointer.x);
  p.z *= 0.66;
  return p;
}

function studio(p: Vector3, t: number, { time, pointer }: Frame) {
  const along = 0.95 * (1 - step(5.5, 6, t));
  p.set(...shaft(along, 0, 0.044 - 0.028 * step(0.12, 0.15, along)));
  // Hold the spark on the nib, then follow the first line of type into paper.
  const touch = step(6.05, 6.12, t);
  p.x += 0.61 * step(6.05, 6.52, t);
  p.y += (baseline(p.x, 0) + 0.029 - p.y) * touch;
  p.z += (0.042 + 0.029 * sin(3 * p.x) - p.z) * touch;
  const blade = step(-0.444, -0.28, p.y);
  p.y += (1 - blade) * 0.012 * sin(p.x * 6 - time) + blade * 0.022 * sin(time * 0.92 + p.x);
  p.x += 0.048 * blade * sin(time * 0.55) * (p.y + 0.28);
  p.applyAxisAngle(Y, -0.042 * cos(time * 0.33) - pointer.x * 0.126);
  return p.applyAxisAngle(X, -0.033 * sin(time * 0.27) + pointer.y * 0.116);
}

// Ride the centre of the ascending ribbon of type. The sixteen bands
// twist to either side of this arc as the catalogue opens.
function paper(p: Vector3, t: number, { time }: Frame) {
  const u = -0.165 + 0.25 * step(6.435, 6.69, t);
  const arc = 3.04 * u + 0.17 * sin(time * 0.33);
  p.set(u, 0.48 * sin(arc), 0.381 * cos(arc));
  return p.applyAxisAngle(Y, -0.23).applyAxisAngle(Z, 0.19);
}

function guide(p: Vector3, next: Vector3, t: number, frame: Frame) {
  if (t < 3.555) return observatory(p, t, frame);
  if (t < 3.665) return observatory(p, t, frame).lerp(reel(next, t, frame), step(3.555, 3.665, t));
  if (t < 4.36) return reel(p, t, frame);
  if (t < 4.59) return reel(p, t, frame).lerp(readers(next, t, frame), step(4.36, 4.59, t));
  if (t < 5.36) return readers(p, t, frame);
  if (t < 5.59) return readers(p, t, frame).lerp(studio(next, t, frame), step(5.36, 5.59, t));
  if (t < 6.4) return studio(p, t, frame);
  if (t < 6.5) return studio(p, t, frame).lerp(paper(next, t, frame), step(6.4, 6.5, t));
  return paper(p, t, frame);
}

export function createThread(compact: boolean) {
  const root = new Group();
  const tip = new Vector3();
  const next = new Vector3();
  const count = compact ? 128 : 224;
  const geometry = new BufferGeometry();
  const positions = new BufferAttribute(new Float32Array(count * 3), 3).setUsage(DynamicDrawUsage);
  geometry.setAttribute('position', positions);
  const uniforms = {
    night: { value: 1 },
    dpr: { value: 1 },
    opacity: { value: 0 },
  };
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms,
    vertexShader: /* glsl */ `
      uniform float dpr, opacity, night;
      varying vec4 shade;
      void main() {
        float age = float(gl_VertexID) / ${count - 1}.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        gl_PointSize = dpr * (2.7 - 1.2 * age);
        shade = vec4(mix(vec3(.83,.22,.09), vec3(1.,.79,.4), night), opacity * (1. - age) * (1. - .5 * age));
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec4 shade;
      void main() {
        vec2 d = 2. * gl_PointCoord - 1.;
        gl_FragColor = vec4(shade.rgb, shade.a * (1. - smoothstep(.03, 1., dot(d,d))));
      }
    `,
  });
  const trail = new Points(geometry, material);
  trail.frustumCulled = false;
  root.renderOrder = 1;
  root.add(trail);
  return {
    root,
    update(frame: Frame) {
      const t = frame.progress * 7;
      uniforms.dpr.value = frame.dpr;
      uniforms.night.value = nightAt(t);
      uniforms.opacity.value = 0.52 * step(departure, 3.4, t) * (1 - step(6.35, 6.68, t));
      trail.visible = uniforms.opacity.value > 0;
      if (trail.visible) {
        // Resample from scroll on every frame so a jump or reverse scroll
        // leaves exactly the same tail, with the tip at sample zero.
        for (let i = count - 1; i >= 0; i--) {
          guide(tip, next, Math.max(departure, t - (0.145 * i) / count), frame);
          positions.setXYZ(i, tip.x, tip.y, tip.z);
        }
        positions.needsUpdate = true;
      } else guide(tip, next, t, frame);
      return tip;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
