import {
  Euler,
  Matrix3,
  Matrix4,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  type Scene,
  type Texture,
} from 'three';
import { ease } from '../course';
import { fragmentShader } from './optics';

interface View {
  width: number;
  height: number;
  time: number;
  x: number;
  y: number;
  span: number;
  phase: number;
  opacity: number;
  texture: Texture;
}

/**
 * The two jewels share one small quad, including their intersecting silhouettes.
 * At phases 0 and 1 the stars are fixed at ±(.225, .09) spans from the centre in CSS
 * coordinates, sapphire upper left and topaz lower right.
 */
export function createAlbireo(scene: Scene, compact: boolean) {
  const blue = new Vector3();
  const gold = new Vector3();
  const angles = new Euler();
  const rotation = new Matrix4();
  const uniforms = {
    uViewport: { value: new Vector2() },
    uBounds: { value: new Vector4() },
    uSky: { value: null as Texture | null },
    uBlue: { value: blue },
    uGold: { value: gold },
    uSapphire: { value: new Matrix3() },
    uTopaz: { value: new Matrix3() },
    uKey: { value: new Vector2() },
    uStar: { value: new Vector3() },
    uOpacity: { value: 0 },
  };
  const material = new ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms,
    defines: { COMPACT: compact ? 1 : 0 },
    vertexShader: /* glsl */ `
      uniform vec2 uViewport;
      uniform vec4 uBounds;
      varying vec2 vPoint;
      void main() {
        vPoint = mix(uBounds.xy, uBounds.zw, uv);
        gl_Position = vec4(vPoint * 2.0 / uViewport - 1.0, 0.0, 1.0);
      }
    `,
    fragmentShader,
  });
  const plane = new Mesh(new PlaneGeometry(2, 2), material);
  plane.frustumCulled = false;
  plane.renderOrder = 90;
  plane.visible = false;
  scene.add(plane);

  return {
    update({ width, height, x, y, time, phase, span, opacity, texture }: View) {
      plane.visible = opacity > 0 && span > 0;
      if (!plane.visible) return;
      // Lift off the page, turn through the broad lens and settle into a
      // shallower overlap. Every position is a pure function of the clock
      // and phase so a reverse scrub takes the same path.
      const approach = ease(0, 0.245, phase);
      const lift = ease(0, 0.082, phase) - ease(0.082, 0.226, phase);
      const cross = ease(0, 0.53, phase);
      const rest = ease(0.24, 0.53, phase);
      const split = ease(0.565, 0.83, phase);
      const dissolve = ease(0.665, 0.977, phase);
      const settle = ease(0.796, 1, phase);
      const drift = Math.sin(0.38 * time + 3.8 * phase) * approach * (1 - settle);
      const cx = x * width;
      const cy = (1 - y) * height;
      const radius = span * (1 - dissolve);

      // Positive y points up here, matching the background render target.
      blue.set(
        cx + span * (-0.225 - 0.018 * lift + 0.056 * approach - 0.023 * rest - 0.046 * split + 0.013 * settle),
        cy +
          span *
            (0.09 + 0.041 * lift - 0.163 * approach + 0.153 * rest + 0.078 * split - 0.068 * settle + 0.006 * drift),
        radius * (0.105 + 0.217 * approach - 0.018 * rest - 0.021 * split),
      );
      gold.set(
        cx + span * (0.225 + 0.028 * lift - 0.024 * approach + 0.037 * rest + 0.028 * split - 0.041 * settle),
        cy +
          span *
            (-0.09 - 0.053 * lift + 0.149 * approach - 0.184 * rest - 0.053 * split + 0.088 * settle - 0.005 * drift),
        radius * (0.087 + 0.189 * approach - 0.022 * rest + 0.029 * split),
      );
      const spin = 4.6 * phase + 0.058 * time;
      rotation.makeRotationFromEuler(angles.set(0.29 * spin, spin, -0.37));
      uniforms.uSapphire.value.setFromMatrix4(rotation);
      rotation.makeRotationFromEuler(angles.set(0.57 * spin + 0.88, -0.83 * spin, 0.61));
      uniforms.uTopaz.value.setFromMatrix4(rotation);
      const light = 2.61 - 0.51 * cross + 0.35 * split + 0.034 * drift;
      uniforms.uKey.value.set(Math.cos(light), Math.sin(light));
      const star = Math.min(span * 0.18, Math.max(35, Math.min(78, span * 0.103)));
      uniforms.uStar.value.set(star, 0.36 + 0.64 * ease(0.58, 0.95, phase), approach * (0.22 + 0.78 * rest));
      uniforms.uSky.value = texture;
      uniforms.uViewport.value.set(width, height);
      uniforms.uOpacity.value = opacity;
      // Include the full halo and the excursion of each star in the crop.
      const a = Math.max(blue.z * 1.58, star + 0.17 * blue.z);
      const b = Math.max(gold.z * 1.58, star + 0.19 * gold.z);
      uniforms.uBounds.value.set(
        Math.min(blue.x - a, gold.x - b),
        Math.min(blue.y - a, gold.y - b),
        Math.max(blue.x + a, gold.x + b),
        Math.max(blue.y + a, gold.y + b),
      );
    },
    dispose() {
      plane.removeFromParent();
      uniforms.uSky.value = null;
      plane.geometry.dispose();
      material.dispose();
    },
  };
}
