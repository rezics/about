import type { BufferGeometry } from 'three';

export interface Frame {
  progress: number;
  start?: number;
  time: number;
  width: number;
  height: number;
  dpr: number;
  quality: number;
  pointer: { x: number; y: number; pressure: number };
  light?: { hover: number; tappedAt?: number };
}

export type SceneMessage = { canvas: OffscreenCanvas; compact: boolean } | { frame: Frame };

export interface GatePart {
  name: string;
  geometry: BufferGeometry;
  finish: 'red' | 'black' | 'gold';
}

export interface Sculpture {
  update(frame: Frame): void;
  dispose(): void;
}
