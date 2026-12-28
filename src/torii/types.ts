import type { Lettering } from '../railway/lettering';

export interface Frame {
  progress: number;
  poster?: boolean;
  time: number;
  width: number;
  height: number;
  dpr: number;
  quality: number;
  pointer: { x: number; y: number; pressure: number };
}

export type SceneMessage = { canvas: OffscreenCanvas; compact: boolean; text: Lettering } | { frame: Frame };
