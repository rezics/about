import { Material, type Group, type IUniform, type Mesh } from 'three';
import { postX, tie } from './architecture';
import { paperCurve } from './book';

/** Project the real and mirrored sightlines through the same space between
 * the posts. Work from clip coordinates to include instancing and folds. */
export function frameOpening(world: Group, relief: Group, openBook: IUniform<number>) {
  const seen = new Set<Material>();
  world.traverse(node => {
    const surface = (node as Mesh).material;
    if (!surface) return;
    for (const mat of Array.isArray(surface) ? surface : [surface]) {
      if (seen.has(mat)) continue;
      seen.add(mat);
      const prepare = mat.onBeforeCompile;
      const key = mat.customProgramCacheKey();
      const stands = node.parent === relief;
      mat.customProgramCacheKey = () => 'through-gate-' + stands + '-' + key;
      mat.onBeforeCompile = (shader, renderer) => {
        prepare.call(mat, shader, renderer);
        const ray = 'varying vec3 vSightline;\n';
        if (stands) {
          shader.uniforms.openBook = openBook;
          shader.vertexShader = paperCurve + shader.vertexShader.replace(/}\s*$/, `
            gl_Position += projectionMatrix * modelViewMatrix * vec4(0., crown(position.x), 0., 0.);
          }`);
        }
        shader.vertexShader = ray + shader.vertexShader.replace(/}\s*$/, `
          vSightline = transpose(mat3(viewMatrix)) * vec3(
            gl_Position.xy / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -gl_Position.w);
        }`);
        shader.fragmentShader = ray + shader.fragmentShader.replace(/void main\s*\(\s*\)\s*{/, `
          void main() {
            if (cameraPosition.z > 0.) {
              if (vSightline.z >= 0.) discard;
              vec2 edge = abs(cameraPosition.xy - vSightline.xy * (cameraPosition.z / vSightline.z));
              if (edge.y > ${tie.y + tie.height / 2} || edge.x > ${postX(0)} - .045 * edge.y) discard;
            }
        `);
      };
    }
  });
}
