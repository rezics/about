import {
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
} from 'three';

// Periodic surface slopes in RG and uncorrelated weather noise in BA.
// Keeping slopes in a mip chain flattens the waves naturally in the distance.
export function makeField(): DataTexture {
  let state = 1265;
  function random() {
    state = Math.imul(state, 1664525) + 1013904223;
    return (state >>> 0) / 4294967296;
  }

  const side = 256;
  const samples = side * side;
  const mask = side - 1;
  const cos = Float32Array.from({ length: side }, (_, i) => Math.cos(2 * Math.PI * i / side));
  const bytes = new Uint8Array(samples * 4);
  const across = new Float32Array(samples);
  const along = new Float32Array(samples);

  // Integer wave numbers meet at the tile edges. A cone of headings gives
  // connected crests with short, overlapping peaks in the crosswind.
  for (let i = 0; i < 42; i++) {
    const heading = (random() - 0.5) * 1.9;
    const length = 7 + 17 * random();
    const kx = Math.round(Math.sin(heading) * length);
    const kz = Math.round(Math.cos(heading) * length);
    const start = Math.floor(random() * side);
    for (let row = 0, j = 0; row < side; row++) {
      let phase = start + kz * row;
      for (let col = 0; col < side; col++, j++, phase += kx) {
        const slope = cos[phase & mask]! / length;
        across[j] = across[j]! + kx * slope;
        along[j] = along[j]! + kz * slope;
      }
    }
  }

  for (let i = 0; i < samples; i++) {
    bytes[i * 4] = Math.min(255, Math.max(0, 128 + across[i]! * 16));
    bytes[i * 4 + 1] = Math.min(255, Math.max(0, 128 + along[i]! * 10));
    bytes[i * 4 + 2] = 256 * random();
    bytes[i * 4 + 3] = 256 * random();
  }

  const field = new DataTexture(bytes, side, side);
  field.wrapS = field.wrapT = RepeatWrapping;
  field.minFilter = LinearMipmapLinearFilter;
  field.magFilter = LinearFilter;
  field.generateMipmaps = true;
  field.needsUpdate = true;
  return field;
}
