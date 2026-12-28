// Axes of the inclined star chart in fractions of the frame, measured
// from the upper left. The links and both WebGL layers use the same sky.
export const wide = [0.348, -0.134, 0.056, 0.262] as const;
export const tall = [0.312, -0.055, 0.019, 0.294] as const;
export const centre = 0.476;
const places = ['books', 'manga', 'anime', 'games', 'visual-novels'] as const;

function project(axes: readonly [number, number, number, number], angle: number) {
  const x = Math.cos(angle);
  const y = Math.sin(angle);
  return [100 * (0.5 + axes[0] * x + axes[2] * y), 100 * (centre + axes[1] * x + axes[3] * y)] as const;
}

export const stars = places.map((id, i) => {
  const angle = Math.PI * (-185 / 180 + (2 * i) / places.length);
  return [id, ...project(wide, angle), ...project(tall, angle)] as const;
});
