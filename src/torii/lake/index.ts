import {
  Color,
  LinearMipmapLinearFilter,
  MathUtils,
  Matrix4,
  Mesh,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderTarget,
  type WebGLRenderer,
} from 'three';
import { postRadius, postX } from '../architecture';
import { landscapeView, positionCamera } from '../camera';
import { GLASS_REFLECTION, GLASS_SURFACE, type Frame, type Lake } from '../types';
import { makeField } from './field';
import { inkSky, sky } from './sky';
import { water } from './water';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vRay;
  varying vec2 vClip;
  void main() {
    vUv = uv;
    vClip = vec2(projectionMatrix[2][2], projectionMatrix[3][2]);
    vec2 lens = vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
    vRay = transpose(mat3(viewMatrix)) * vec3(position.xy / lens, -1.0);
    gl_Position = vec4(position.xy,1.0,1.0);
  }
`;

// The sculpture can reach slightly past the edges of the viewport as
// its reflection is displaced. Keep some overscan in the mirror camera.
const overscan = 1.14;

export function createLake(renderer: WebGLRenderer, scene: Scene, camera: PerspectiveCamera, compact = false): Lake {
  const field = makeField();
  // Software still draws the boat, eaves and sun at the final resolution.
  // Reduce the two distant panoramas independently of the subject.
  const skyScale = compact ? .625 : 1;
  const paintTarget = (width: number, height: number) => new WebGLRenderTarget(width * skyScale, height * skyScale, {
    minFilter: LinearMipmapLinearFilter,
    generateMipmaps: true,
    depthBuffer: false,
  });
  const panorama = paintTarget(1920, 720);
  const nocturne = paintTarget(2048, 672);
  const mirror = new WebGLRenderTarget(1, 1, {
    minFilter: LinearMipmapLinearFilter,
    generateMipmaps: true,
  });
  const uniforms = {
    post: { value: new Vector2(postX(0), postRadius(0)) },
    boat: { value: new Vector4() },
    glass: { value: false },
    field: { value: field },
    mode: { value: new Vector3() },
    sun: { value: new Vector2() },
    contacts: { value: Array.from({ length: 3 }, () => new Vector4(0, 0, -5, 0)) },
    lastTouch: { value: -5 },
    time: { value: 0 },
    progress: { value: 0 },
    lens: { value: new Vector2() },
    sky: { value: panorama.texture },
    ink: { value: nocturne.texture },
    mirror: { value: mirror.texture },
  };
  const quad = new PlaneGeometry(2, 2);
  function backdrop(fragmentShader: string, target: Scene) {
    const material = new ShaderMaterial({
      vertexShader, fragmentShader, uniforms, depthTest: fragmentShader === water, depthWrite: fragmentShader === water,
    });
    const mesh = new Mesh(quad, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = -1000;
    target.add(mesh);
    return mesh;
  }
  const environment = new Scene();
  const atmosphere = backdrop(sky, environment);
  const beyond = new Scene();
  const innerSky = backdrop(inkSky, beyond);
  const lake = backdrop(water, scene);
  const virtual = new PerspectiveCamera();
  const flip = new Matrix4().makeScale(1, -1, 1);
  const lastPose = camera.matrixWorld.clone();
  const lastLens = camera.projectionMatrix.clone();
  const clear = new Color();
  const waterline = new Plane();
  const clip = new Vector4(), opposite = new Vector4();
  let reflectedAt = -1;
  let lastLight: Frame['light'] | undefined;
  let lastAspect = 0;
  let reflection: Pick<Frame, 'light' | 'material' | 'progress'> | undefined;

  const ray = new Vector3();
  let lastTouch: Frame['touch'];
  let nextContact = 0;
  function touchWater(frame: Frame) {
    if (!frame.touch || lastTouch?.id === frame.touch.id) return;
    lastTouch = frame.touch;
    const { x, y, strength } = frame.touch;
    ray.set(x, y, .5).unproject(camera).sub(camera.position).normalize();
    if (ray.y >= -.03) return;
    const distance = -camera.position.y / ray.y;
    if (distance > 42) return;
    ray.multiplyScalar(distance).add(camera.position);
    const contacts = uniforms.contacts.value;
    contacts[nextContact]!.set(ray.x, ray.z, frame.time, strength);
    nextContact = (nextContact + 1) % contacts.length;
    uniforms.lastTouch.value = frame.time;
  }

  function paintSky(frame: Frame) {
    const { light, width, height } = frame;
    const aspect = width / height;
    if (light === lastLight && aspect === lastAspect) return;
    const landscape = landscapeView(aspect);
    const wide = Math.min(2.35, aspect);
    // Compose the sun to the right of the opening shot, then leave it
    // anchored in world space while the camera moves or scroll rewinds.
    positionCamera(virtual, { ...frame, progress: 0 });
    const facing = virtual.matrixWorld.elements;
    const heading = Math.atan2(-facing[8], facing[10]);
    const clearEaves = landscape * (1 - MathUtils.smootherstep(aspect, 1.21, 1.41));
    const portrait = .19 + .099 * MathUtils.smootherstep(aspect, .43, .715);
    const altitude = light === 'night' ? 0.204 : light === 'dawn' ? 0.149 : 0.109;
    uniforms.mode.value.set(+(light === 'dawn'), +(light === 'dusk'), +(light === 'night'));
    uniforms.sun.value.set(
      heading + Math.atan(wide * (0.257 + 0.006 * landscape + 0.026 * clearEaves)),
      landscape ? MathUtils.lerp(altitude, .205, clearEaves) : portrait,
    );
    const target = renderer.getRenderTarget();
    if (!lastLight) {
      renderer.setRenderTarget(nocturne);
      renderer.render(beyond, camera);
    }
    renderer.setRenderTarget(panorama);
    renderer.render(environment, camera);
    renderer.setRenderTarget(target);
    lastLight = light;
    lastAspect = aspect;
  }

  function reflect(frame: Frame) {
    const moving = compact && frame.quality < .99;
    const limit = moving ? 480 : compact ? 960 : 1440;
    const scale = Math.min(1, frame.quality * frame.dpr * (moving ? .54 : .78), limit / Math.max(frame.width, frame.height));
    const width = Math.ceil(frame.width * scale);
    const height = Math.ceil(frame.height * scale);

    // Ambient movement is smaller in the reflection. Update it at a lower
    // rate between dolly moves while waves and pointer wakes stay live.
    const interval = compact ? 1/8 : frame.quality < .8 ? 1/15 : 1/30;
    if (frame.time >= reflectedAt && frame.time < reflectedAt + interval &&
      reflection?.material === frame.material &&
      reflection.light === frame.light && reflection.progress === frame.progress &&
      width === mirror.width && height === mirror.height &&
      camera.matrixWorld.equals(lastPose) && camera.projectionMatrix.equals(lastLens)) return;

    reflectedAt = frame.time;
    mirror.setSize(width, height);
    virtual.copy(camera, false);
    virtual.layers.disable(GLASS_SURFACE);
    virtual.layers.enable(GLASS_REFLECTION);
    virtual.zoom /= overscan;
    virtual.updateProjectionMatrix();
    // Conjugate the pose by a Y reflection, preserving handedness.
    virtual.matrix.multiplyMatrices(flip, camera.matrixWorld).multiply(flip);
    virtual.matrix.decompose(virtual.position, virtual.quaternion, virtual.scale);
    virtual.updateMatrixWorld();
    const projection = virtual.projectionMatrix.elements;
    uniforms.lens.value.set(projection[0] * 0.5, projection[5] * 0.5);

    // Make the lake surface the near plane of this camera. A portion of
    // the hull dipping into the water must never occlude the boat above it.
    waterline.setComponents(0, 1, 0, 0).applyMatrix4(virtual.matrixWorldInverse);
    clip.set(waterline.normal.x, waterline.normal.y, waterline.normal.z, waterline.constant);
    opposite.set(Math.sign(clip.x)/projection[0], Math.sign(clip.y)/projection[5],
      -1, (1+projection[10])/projection[14]);
    clip.multiplyScalar(2/clip.dot(opposite));
    projection[2] = clip.x;
    projection[6] = clip.y;
    projection[10] = clip.z + 1;
    projection[14] = clip.w;
    virtual.projectionMatrixInverse.copy(virtual.projectionMatrix).invert();

    const target = renderer.getRenderTarget();
    const alpha = renderer.getClearAlpha();
    renderer.getClearColor(clear);
    renderer.setClearColor(0, 0);
    lake.visible = false;
    renderer.setRenderTarget(mirror);
    renderer.render(scene, virtual);
    renderer.setRenderTarget(target);
    lake.visible = true;
    renderer.setClearColor(clear, alpha);
    lastPose.copy(camera.matrixWorld);
    lastLens.copy(camera.projectionMatrix);
    reflection = { light: frame.light, material: frame.material, progress: frame.progress };
  }

  return {
    update(frame) {
      paintSky(frame);
      touchWater(frame);
      uniforms.time.value = frame.reduced ? 0 : frame.time;
      uniforms.progress.value = frame.progress;
      uniforms.glass.value = frame.material === 'glass';
      const boat = frame.boat;
      if (boat) uniforms.boat.value.set(boat.x, boat.z, boat.heading, boat.size);
      else uniforms.boat.value.w = 0;
      if (frame.progress < .91) reflect(frame);
    },
    dispose() {
      scene.remove(lake);
      atmosphere.material.dispose();
      innerSky.material.dispose();
      lake.material.dispose();
      quad.dispose();
      field.dispose();
      mirror.dispose();
      panorama.dispose();
      nocturne.dispose();
    },
  };
}
