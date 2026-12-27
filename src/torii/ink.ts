import { Vector2, type MeshBasicMaterial, type Texture } from 'three';

/** Align the moving 3D faces with the images in the final grid. */
export function printInk(texture: Texture, face: MeshBasicMaterial) {
  const layout = { value: new Vector2() };
  const aspect = { value: 1 };
  face.onBeforeCompile = shader => {
    shader.uniforms.uPaper = { value: texture };
    shader.uniforms.uLayout = layout;
    shader.uniforms.uRatio = aspect;
    shader.vertexShader = `
      uniform vec2 uLayout;
      uniform float uRatio;
      varying vec3 vPrint;
    ` + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec2 pivot = instanceMatrix[3].xz / vec2(uRatio, -1.) * .1 + .5;
      vPrint = vec3(pivot + (uv - .5) / uLayout, smoothstep(.033, .25, instanceMatrix[3].y));`);
    shader.fragmentShader = `
      uniform sampler2D uPaper;
      varying vec3 vPrint;
    ` + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec4 ink = texture2D(uPaper, vPrint.xy);
      diffuseColor.rgb = mix(diffuseColor.rgb, ink.rgb, ink.a * vPrint.z);`);
  };

  return (ratio: number, cols: number, rows: number) => {
    layout.value.set(cols, rows);
    aspect.value = ratio;
  };
}
