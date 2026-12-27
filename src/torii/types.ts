import type { Lettering } from '../railway/lettering';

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

export type SceneMessage = { canvas: OffscreenCanvas; compact: boolean; text: Lettering } | { frame: Frame };
