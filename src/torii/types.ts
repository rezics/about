import type { BufferGeometry } from 'three';

export type Light = 'dawn' | 'dusk' | 'night';
export type PaintedFinish = 'lacquer' | 'raden' | 'porcelain';
export type Finish = PaintedFinish | 'blocks' | 'particles' | 'glass';

export const GLASS_SURFACE = 1;
export const GLASS_REFLECTION = 2;

export interface Frame {
  time: number;
  progress: number;
  light: Light;
  material: Finish;
  width: number;
  height: number;
  dpr: number;
  quality: number;
  reduced: boolean;
  boat?: { x: number; z: number; heading: number; size: number };
  focus?: { index: number; x: number; y: number; amount: number };
  touch?: { id: number; x: number; y: number; strength: number };
}

export type Painting = 'paper';
export type SceneMessage =
  | { canvas: OffscreenCanvas; compact: boolean }
  | { painting: Painting; image: ImageBitmap }
  | { frame: Frame };

export interface GatePart {
  name: string;
  geometry: BufferGeometry;
  finish: 'red' | 'black' | 'gold';
}

export interface Sculpture {
  update(frame: Frame): void;
  dispose(): void;
}

export type Lake = Sculpture;
