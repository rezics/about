// The points, lifted type and printed links must agree before the paper
// unfolds. Each row holds the wide and narrow centres, roll and delay.
const fan = [
  [0.254, 0.328, 0.23, 0.316, -21, 0.005],
  [0.491, 0.203, 0.704, 0.25, 11, 0.016],
  [0.723, 0.291, 0.483, 0.443, 23, 0.001],
  [0.118, 0.627, 0.119, 0.538, -13, 0.022],
  [0.353, 0.711, 0.823, 0.565, 16, 0.009],
  [0.576, 0.756, 0.307, 0.742, -16, 0.024],
  [0.861, 0.594, 0.686, 0.718, 19, 0.012],
] as const;

export const covers = fan.length;
export function printOrigin(width: number, i: number) {
  const [x, y, narrowX, narrowY, roll, delay] = fan[i]!;
  return { x: width < 760 ? narrowX : x, y: width < 760 ? narrowY : y, roll, delay };
}

export function coverPoints() {
  const data = new Float32Array(2 * covers);
  let lastWidth = 0;
  return {
    value: data,
    resize(width: number) {
      if (width === lastWidth) return;
      lastWidth = width;
      for (let i = 0; i < covers; i++) {
        const { x, y } = printOrigin(width, i);
        data[2 * i] = 2 * x - 1;
        data[2 * i + 1] = 1 - 2 * y;
      }
    },
  };
}
