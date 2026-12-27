// Layers of a relief map. X is distance across the valley and s runs
// along it. The sun catches the west side of the ridges, with individual
// grains carried over from the sky as the peaks rise.
export function* relief(
  compact: boolean,
  random: () => number,
  point: (x: number, s: number, size: number, hue: number, strength: number, kind: number, altitude: number) => void,
) {
  const { sin, cos, abs, exp, max } = Math;
  const noise = () => random() + random() + random() - 1.5;
  const peaks = [
    [231, 22, 11],
    [249, 31, 14],
    [268, 23, 10],
    [287, 47, 21],
    [297, 43, 15],
    [307, 36, 17],
    [329, 29, 16],
    [348, 27, 17],
    [371, 12, 12],
  ] as const;
  function ridge(s: number, r: number) {
    const u = s + 2.4 * sin(0.22 * r + 0.1 * s) + 1.08 * cos(s * 0.54 - r * 0.45) + 0.44 * sin(1.36 * s - r * 0.67);
    let high = 0;
    for (const [summit, h, width] of peaks) high = max(high, h * max(0, 1 - abs(u - summit) / (width * 1.27)));
    return (
      (high + 1.9 * sin(u * 1.8) + 1.34 * sin(u * 0.84 + r * 0.44) + 2.7 * sin(0.43 * s + r * 0.8)) * (1 - r * 0.016)
    );
  }
  const rows = compact ? 67 : 123;
  for (let k = 0; k < rows; k++) {
    if (k % 4 === 0) yield;
    const r = (k / rows) * 37;
    const back = k < 2;
    const dust = random();
    for (let j = 0; j < (compact ? 480 : 856); j++) {
      const s = 205 + ((j + random()) / (compact ? 480 : 856)) * 178;
      const v = ridge(s, r);
      const x = -43 + r + 0.064 * noise() + 0.7 * cos(s * 0.39 + r * 0.13) + 0.28 * sin(s * 1.35 + 0.6 * r);
      const h = max(0, v) * (1 - r / 37);
      const sunlight = max(0.085, Math.min(0.98, 0.4 + (v - ridge(s - 0.16, r)) * 0.67));
      const snow = exp(-0.149 * r);
      const power =
        (back ? 0.95 : 0.057 + 0.72 * sunlight ** 2 + 0.32 * snow) * (0.58 + 0.57 * random()) * (0.42 + 0.56 * dust);
      const level = 0.18 + 0.38 * sunlight + 0.48 * snow;
      const grain = 1.04 + random() ** 2 * 1.27 + (back ? 0.56 : 0);
      if (h > 0 || r > 18) point(x, s, grain, level, power, 7, h);
    }
  }

  // The three settlements have different silhouettes. Low roofs, the
  // arched entrance to the hall and the larger roofs of the old works.
  const density = compact ? 0.55 : 1;
  for (const [s, x, w, count] of [
    [158, -8, 17, 44],
    [222, -1, 14, 27],
    [320, -10, 15, 39],
  ] as const) {
    for (let i = 0; i < count; i++) {
      const along = s + noise() * w;
      const depth = x - 3 - random() * 5 - Math.sin(along) * 0.6;
      const height = (0.64 + random() ** 3 * 3.07) * (s === 320 ? 1.27 : 1);
      const dx = 0.47 + random() * 0.83;
      const apex = height + dx * (s === 320 ? 0.24 : 0.78);
      for (let k = 0; k < 36 * density; k++) {
        const u = 2 * random() - 1;
        const roof = height + (apex - height) * (1 - abs(u));
        point(depth, along + dx * u, 1.91, 0.55 + 0.43 * random(), 0.48, 7, roof);
        if (k % 3 === 0) point(depth, along + Math.sign(u) * dx, 1.62, 0.74, 0.43, 7, height * random());
        if (k % 7 === 0)
          point(
            depth,
            along + dx * u * 0.71,
            1.47 + random() * 0.83,
            1.6,
            0.68,
            7,
            height * (random() > 0.3 ? 0.36 : 0.77),
          );
      }
    }
    const pen = (a: number, y: number, b: number, h: number, tone = 0.76) => {
      const steps = Math.max(4, Math.ceil(7.35 * Math.hypot(b - a, h - y) * density));
      for (let j = 0; j < steps; j++) {
        const t = (j + random()) / steps;
        point(x - 3, s + a + (b - a) * t + 0.019 * noise(), 1.85, tone, 0.71, 7, y + (h - y) * t);
      }
    };
    if (s === 158) {
      for (const k of [-1, 1]) {
        pen(k, 0, k, 5);
        pen(k * 1.2, 5, 0, 9);
        pen(k * 0.44, 2, k * 0.44, 3.1, 1.6);
      }
    } else if (s === 222) {
      for (let i = 0; i <= 7; i++) pen(i - 3.5, 0, i - 3.5, 3.85, i % 2 ? 0.85 : 0.64);
      for (const k of [-1, 1]) {
        pen(k * 4.2, 3.85, 0, 6.4);
        pen(k * 4.2, 3.85, 0, 3.85, 1.6);
        pen(k * 2.82, 3.82, k * 2.82, 6.6);
        pen(k * 2.82, 6.6, k * 2.3, 8.4);
      }
    } else {
      for (let i = 0; i < 4; i++) {
        pen(-4 + i * 2, 3.5, -2 + i * 2, 5);
        pen(-2 + i * 2, 5, -2 + i * 2, 1.3);
        pen(-4 + i * 2, 2.5, -2.5 + i * 2, 2.5, 1.5);
      }
      pen(-4.6, 1.75, -4.6, 9.2);
      pen(-4.1, 1.75, -4.1, 9.2);
      pen(-4.9, 9.2, -3.8, 9.2, 1.5);
    }
    for (let k = 0; k < 480 * density; k++) {
      const along = s + noise() * w * 1.72;
      point(x - 3 + noise() * 3.86, along, 1.46 + 0.92 * random(), 1.7, 0.54 * random(), 7, 0);
    }
    yield;
  }
}
