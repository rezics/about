import {
  Color, DataTexture, DataUtils, DirectionalLight, EquirectangularReflectionMapping,
  HalfFloatType, HemisphereLight, RGBAFormat, type Scene,
} from 'three';
import type { Light } from './types';

/** A small HDR light probe. Long soft reflections define the lacquer's edges. */
function lightProbe() {
  const width = 256, height = 128;
  const data = new Uint16Array(width * height * 4);
  for (let row = 0; row < height; row++) {
    const y = Math.sin(((row + .5) / height - .5) * Math.PI);
    for (let column = 0; column < width; column++) {
      const angle = ((column + .5) / width - .5) * 2 * Math.PI;
      const x = Math.cos(angle) * Math.sqrt(1 - y * y);
      const z = Math.sin(angle) * Math.sqrt(1 - y * y);
      const sky = .105 + .46 * Math.max(0, y) + .33 * Math.exp(-Math.abs(y) * 8);
      const rim = 7.6 * Math.pow(Math.max(0, .63 * x - .72 * z + .29 * y), 38);
      const panel = (z > 0 && Math.abs(x + .58) < .105 && Math.abs(y - .15) < .54 ? 3.4 : 0)
        + (z > 0 && Math.abs(x - .82) < .048 && Math.abs(y - .18) < .37 ? 2.3 : 0)
        + (Math.abs(y - .67) < .06 && z > 0 ? 1.3 : 0);
      const idx = (row * width + column) * 4;
      data[idx] = DataUtils.toHalfFloat(sky * .92 + rim + panel);
      data[idx + 1] = DataUtils.toHalfFloat(sky + rim * .87 + panel * .94);
      data[idx + 2] = DataUtils.toHalfFloat(sky * 1.12 + rim * .71 + panel * .85);
      data[idx + 3] = DataUtils.toHalfFloat(1);
    }
  }
  const texture = new DataTexture(data, width, height, RGBAFormat, HalfFloatType);
  texture.mapping = EquirectangularReflectionMapping;
  texture.needsUpdate = true;
  return texture;
}

const weather = {
  dawn: { sun: '#fff2d9', fill: '#d0ebff', main: '#fff2e1', ground: '#a8b5ca', intensity: 1.08 },
  dusk: { sun: '#ffbd86', fill: '#ecddff', main: '#ffdfd2', ground: '#bd96a1', intensity: .83 },
  night: { sun: '#b5dfff', fill: '#8b9ada', main: '#ffa175', ground: '#526dbe', intensity: .38 },
};

export function lightSculpture(scene: Scene) {
  const probe = lightProbe();
  scene.environment = probe;
  const sun = new DirectionalLight();
  const key = new DirectionalLight();
  const bounce = new HemisphereLight();
  const rim = new DirectionalLight();
  sun.position.set(.48, .75, -.56);
  key.position.set(-.55, .64, .78);
  rim.position.set(-.9, .1, -.36);
  scene.add(sun, key, rim, bounce);
  function illuminate(light: Light) {
    const w = weather[light];
    const night = light === 'night';
    sun.color.set(w.sun);
    sun.intensity = night ? 3.25 : 3.9;
    key.color.set(w.main);
    key.intensity = night ? 1.37 : 1.7 * w.intensity;
    bounce.color.set(w.fill);
    bounce.groundColor.set(w.ground);
    bounce.intensity = night ? .59 : .83;
    rim.color.copy(night ? new Color('#ff5b2d') : sun.color);
    rim.intensity = night ? 2.3 : .71;
    scene.environmentIntensity = w.intensity;
  }
  return { illuminate, dispose: () => probe.dispose() };
}
