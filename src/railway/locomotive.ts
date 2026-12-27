import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Points,
  ShaderMaterial,
} from 'three';
import { drawTrain, length } from './locomotive/engine';
import { pointPen } from './locomotive/plot';
import { fragment, steam, train } from './locomotive/shaders';

type State = {
  time: number;
  travel: number;
  night: number;
  opacity: number;
  dpr: number;
  height: number;
  detail: number;
};

function typecase() {
  const w = 384,
    h = 192;
  const canvas =
    typeof OffscreenCanvas === 'undefined'
      ? Object.assign(document.createElement('canvas'), { width: w, height: h })
      : new OffscreenCanvas(w, h);
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'italic 41px Georgia, serif';
  const text = 'NightontheGalacticRailroadStars·';
  for (let i = 0; i < 32; i++) ctx.fillText(text[i]!, ((i % 8) + 0.5) * 48, (Math.floor(i / 8) + 0.55) * 48);
  const atlas = new CanvasTexture(canvas);
  atlas.magFilter = LinearFilter;
  atlas.minFilter = LinearMipmapLinearFilter;
  return atlas;
}

export function createLocomotive(compact = false) {
  const root = new Group();
  const pen = pointPen(compact);
  drawTrain(pen);
  const uniforms = {
    clock: { value: 0 },
    travel: { value: 0 },
    night: { value: 0 },
    opacity: { value: 1 },
    height: { value: 900 },
    dpr: { value: 1 },
    detail: { value: 1 },
    density: { value: compact ? 1.43 : 1 },
    typecase: { value: typecase() },
  };
  function cloud(geometry: BufferGeometry, vertexShader: string) {
    const material = new ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
    });
    const points = new Points(geometry, material);
    points.frustumCulled = false;
    root.add(points);
    return points;
  }
  const engine = cloud(pen.geometry(), train);
  const seeds = new Float32Array((compact ? 2150 : 5600) * 3);
  for (let i = 0; i < seeds.length; i++) seeds[i] = pen.rand();
  const plume = cloud(new BufferGeometry().setAttribute('position', new BufferAttribute(seeds, 3)), steam);

  return {
    root,
    length,
    update(state: State) {
      root.visible = state.opacity > 0.0001;
      uniforms.clock.value = state.time;
      uniforms.travel.value = state.travel;
      uniforms.night.value = state.night;
      uniforms.opacity.value = state.opacity;
      uniforms.dpr.value = state.dpr;
      uniforms.height.value = state.height;
      uniforms.detail.value = state.detail;
    },
    dispose() {
      root.removeFromParent();
      for (const p of [engine, plume]) {
        p.geometry.dispose();
        p.material.dispose();
      }
      uniforms.typecase.value.dispose();
    },
  };
}
