import { CanvasTexture, RepeatWrapping } from 'three';

export type Point = [number, number];
type Ink = string | CanvasGradient;

/** The print and the knife use the same coordinates. Up is positive Y, even in a worker. */
export class Print {
  readonly brush: OffscreenCanvasRenderingContext2D;
  readonly texture: CanvasTexture<OffscreenCanvas>;
  readonly uv: (x: number, y: number) => Point;

  constructor(left: number, bottom: number, right: number, top: number, resolution: number) {
    const width = right - left,
      height = top - bottom;
    const canvas = new OffscreenCanvas(Math.ceil(width * resolution), Math.ceil(height * resolution));
    this.texture = new CanvasTexture(canvas);
    this.texture.anisotropy = 4;
    this.brush = canvas.getContext('2d')!;
    this.brush.scale(canvas.width / width, -canvas.height / height);
    this.brush.translate(-left, -top);
    this.uv = (x, y) => [(x - left) / width, (y - bottom) / height];
  }

  stroke(path: string | Path2D, ink: Ink, width: number) {
    const c = this.brush;
    c.strokeStyle = ink;
    c.lineWidth = width;
    c.stroke(typeof path === 'string' ? new Path2D(path) : path);
  }

  fill(path: string | Path2D, ink: Ink) {
    const c = this.brush;
    c.fillStyle = ink;
    c.fill(typeof path === 'string' ? new Path2D(path) : path);
  }

  dot(x: number, y: number, radius: number, ink: Ink, h = radius) {
    const c = this.brush;
    c.fillStyle = ink;
    c.beginPath();
    c.ellipse(x, y, radius, h, 0, 0, Math.PI * 2);
    c.fill();
  }

  rect(x: number, y: number, w: number, h: number, ink: Ink) {
    this.brush.fillStyle = ink;
    this.brush.fillRect(x, y, w, h);
  }

  wash(y0: number, y1: number, ...colors: string[]) {
    const gradient = this.brush.createLinearGradient(0, y0, 0, y1);
    colors.forEach((ink, i) => gradient.addColorStop(i / (colors.length - 1), ink));
    return gradient;
  }

  bloom(x: number, y: number, r: number, color: string) {
    const gradient = this.brush.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, color.slice(0, 7) + '00');
    this.rect(x - r, y - r, 2 * r, 2 * r, gradient);
  }
}

export function path(points: Point[], closed = false) {
  const contour = new Path2D();
  for (const [x, y] of points) contour.lineTo(x, y);
  if (closed) contour.closePath();
  return contour;
}

export function rayStar(x: number, y: number, size: number, rays = 4, rotation = 0): Point[] {
  return Array.from({ length: 2 * rays }, (_, i) => {
    const angle = (Math.PI * i) / rays + rotation;
    const radius = size * (i % 2 ? 0.215 : rays === 8 && i % 4 ? 0.54 : 1);
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  });
}

export function etch(seed: number) {
  return () => {
    seed = Math.imul(seed, 1664525) + 1013904223;
    return (seed >>> 0) / 4294967296;
  };
}

/** A small repeat in model space keeps the same fibres attached to each
 * moving page. The red channel is pulp, the green channel is book cloth. */
export function fibres() {
  const size = 256;
  const surface = new OffscreenCanvas(size, size);
  const c = surface.getContext('2d')!;
  const rand = etch(1931);
  const grain = c.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const x = i % size,
      y = Math.floor(i / size);
    const warp = x % 4 < 2 ? 1 : -1;
    const weft = y % 4 < 2 ? 1 : -1;
    grain.data[4 * i] = 255 * rand();
    grain.data[4 * i + 1] = 84 + 88 * rand() + 37 * warp + 26 * weft + 32 * warp * weft;
    grain.data[4 * i + 3] = 255;
  }
  c.putImageData(grain, 0, 0);
  for (let i = 0; i < 1140; i++) {
    const x = size * rand(),
      y = size * rand();
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + (rand() - 0.5) * 16, y + (rand() - 0.5) * 6);
    c.lineWidth = 0.7 + 0.47 * rand();
    c.strokeStyle = i % 2 ? '#ff7f0057' : '#087f0059';
    c.stroke();
  }
  const tile = new CanvasTexture(surface);
  tile.wrapS = tile.wrapT = RepeatWrapping;
  return tile;
}
