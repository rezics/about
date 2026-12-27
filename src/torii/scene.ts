import {
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import { createAlbireo } from './albireo';
import { positionCamera } from './camera';
import { composition } from './framing';
import { createScript } from './characters';
import { course, ease } from './course';
import { createFolio } from './folio';
import { createGate } from './model';
import { createOrbits } from './orbits';
import { createParticles } from './particles';
import { createSea } from './sea';
import { createSky } from './sky';
import type { Frame } from './types';

const angle = course(
  [0.21, 0.315, 0.403, 0.489, 0.545, 0.581],
  [
    [-0.91, -0.48, -0.26, 0.019, 0.107, 0],
    [0.25, 0.445, 0.324, 0.294, 0.163, 0.071],
    [0.21, 0.092, -0.012, -0.041, 0.015, 0],
  ],
);

// At the end of the dolly the two stars on the paper subtend the same
// angle as the two lights inside the spheres. The pull back begins there.
export function telescope(aspect: number, progress: number) {
  const book = composition(aspect);
  const close = Math.min(1.76, aspect * 1.2);
  const leave = ease(0.595, 0.682, progress);
  const fill = ease(0.477, 0.583, progress) * (1 - leave);
  return {
    x: book.x + (0.5 - book.x) * fill,
    y: book.y + (0.5 - book.y) * fill,
    span: close + (book.span - close) * leave,
  };
}

export function readPage(camera: PerspectiveCamera, frame: Frame, target: Vector3) {
  const p = frame.progress;
  const aspect = frame.width / frame.height;
  const { span } = composition(aspect);
  const glass = telescope(aspect, p);
  const enter = ease(0.21, 0.324, p);
  const dive = ease(0.477, 0.583, p);
  const hand = enter * (1 - ease(0.472, 0.538, p));
  const lens = angle(p);
  const rotation = lens[0]! + frame.pointer.x * hand * 0.12;
  const tilt = lens[1]! - frame.pointer.y * hand * 0.081;
  const size = (10.64 / span) * (1 - dive) + (1.77 / (glass.span * 0.45)) * dive;
  camera.aspect = aspect;
  camera.fov = 36 + 7 * dive;
  const depth = size / (2 * Math.tan((camera.fov * Math.PI) / 360));
  target.set(0.085 * dive, 1.19 + 1.51 * dive, -2.028 * dive);
  camera.position
    .set(
      depth * Math.sin(rotation) * Math.cos(tilt),
      depth * Math.sin(tilt),
      depth * Math.cos(rotation) * Math.cos(tilt),
    )
    .add(target);
  camera.lookAt(target);
  camera.rotateZ(lens[2]!);
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8] = (0.5 - glass.x) * 2 * enter;
  camera.projectionMatrix.elements[9] = (glass.y - 0.5) * 2 * enter;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  camera.updateMatrixWorld();
}

function screenPass(transparent: boolean) {
  const scene = new Scene();
  const target = new WebGLRenderTarget(1, 1, { colorSpace: SRGBColorSpace });
  const material = new MeshBasicMaterial({ map: target.texture, depthTest: false, depthWrite: false, transparent });
  const quad = new Mesh(new PlaneGeometry(2, 2), material);
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <project_vertex>',
      'gl_Position = vec4(position.xy,0.,1.);',
    );
  };
  quad.frustumCulled = false;
  scene.add(quad);
  return {
    scene,
    target,
    material,
    dispose() {
      quad.geometry.dispose();
      material.dispose();
      target.dispose();
    },
  };
}

export function createScene(canvas: HTMLCanvasElement | OffscreenCanvas, compact = false) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: false,
    antialias: !compact,
    powerPreference: 'high-performance',
  });
  renderer.autoClear = false;
  renderer.setClearColor(0, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.055, 240);
  const script = createScript();
  const sky = createSky(scene, camera, script.uniforms);
  const field = createSea(scene, script.uniforms, compact);
  const orbits = createOrbits(scene, script.uniforms, compact);
  const model = createGate(compact);
  const gate = createParticles(scene, model, script.uniforms, compact);
  const pages = new Scene();
  const reading = new PerspectiveCamera(36, 1, 0.2, 96);
  const folio = createFolio(pages, compact);
  const center = new Vector3();
  const paper = screenPass(true);
  const glass = screenPass(false);
  const lens = createAlbireo(glass.scene, compact);
  // Upload paper and foil on a single pixel. A fast first scroll can
  // reach the first fold before all of the textures have reached the GPU.
  renderer.setRenderTarget(paper.target);
  renderer.clear();
  reading.position.z = 18;
  renderer.render(pages, reading);
  renderer.setRenderTarget(null);
  let w = 0,
    h = 0,
    ratio = 0;
  return {
    render(frame: Frame) {
      const { width, height, progress: p } = frame;
      if (width !== w || height !== h || frame.dpr !== ratio) {
        w = width;
        h = height;
        ratio = frame.dpr;
        renderer.setDrawingBufferSize(w, h, ratio);
      }
      const px = Math.floor(width * ratio),
        py = Math.floor(height * ratio);
      const refract = p > 0.564 && p < 0.96;
      const dissolve = ease(0.558, 0.606, p);
      const page = p > 0.218 && dissolve < 1;
      script.update(frame);
      positionCamera(camera, frame);
      gate.update(frame);
      field.update(frame);
      sky.update(frame);
      orbits.update(frame);
      if (page) {
        readPage(reading, frame, center);
        const entry = ease(0.218, 0.325, p);
        folio.root.scale.setScalar(Math.max(0.0001, entry));
        folio.root.position.y = 1.19 * (1 - entry);
        folio.update(ease(0.238, 0.383, p), frame.time);
        // Only render the pages offscreen during the short lap dissolve.
        if (dissolve > 0) {
          paper.target.setSize(px, py);
          renderer.setRenderTarget(paper.target);
          renderer.clear();
          renderer.render(pages, reading);
          paper.material.opacity = 1 - dissolve;
        }
      }
      if (refract) glass.target.setSize(px, py);
      renderer.setRenderTarget(refract ? glass.target : null);
      renderer.clear();
      renderer.render(scene, camera);
      if (page) {
        if (dissolve > 0) renderer.render(paper.scene, camera);
        else renderer.render(pages, reading);
      }
      if (refract) {
        renderer.setRenderTarget(null);
        const { x, y, span } = telescope(camera.aspect, p);
        const phase = ease(0.595, 0.9, p);
        const free = Math.sin(Math.PI * phase);
        lens.update({
          width,
          height,
          time: frame.time,
          phase,
          x: x + frame.pointer.x * 0.021 * free,
          y: y - frame.pointer.y * 0.021 * free,
          span: height * span,
          texture: glass.target.texture,
          opacity: ease(0.564, 0.597, p) * (1 - ease(0.87, 0.96, p)),
        });
        renderer.render(glass.scene, camera);
      }
      renderer.getContext().flush();
    },
    dispose() {
      for (const part of [gate, field, sky, orbits, script, folio, lens, glass, paper]) part.dispose();
      for (const part of model) part.geometry.dispose();
      renderer.dispose();
    },
  };
}
