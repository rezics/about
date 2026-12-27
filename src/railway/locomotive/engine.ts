import {
  type Pen,
  type Stroke,
  type V,
  brass,
  connecting,
  coupling,
  iron,
  lamp,
  light,
  piston,
  red,
  rim,
  rivet,
  shadow,
  steel,
  tau,
  trim,
} from './plot';

export const wheelRadius = 0.232;
export const crank = -1.494;
export const drawbar = 0.75;
export const stack = -0.48;

function wheel(p: Pen, x: number, r: number, z: number, driver = false) {
  const { stroke, arc, dot, motion } = p;
  const side = Math.sign(z);
  motion(rim, x, r);
  arc(x, r, z, r, trim, 0, tau, driver ? 0.0055 : 0.009);
  arc(x, r, z - 0.032 * side, r, iron);
  arc(x, r, z, r * 0.854, driver ? red : iron);
  arc(x, r, z, r * 0.22, steel);
  const spokes = driver ? 16 : 8;
  for (let i = 0; i < spokes; i++) {
    const a = (tau * i) / spokes;
    const dx = r * Math.cos(a),
      dy = r * Math.sin(a);
    stroke([x + dx * 0.13, r + dy * 0.13, z], [x + dx, r + dy, z], iron, driver ? 0.008 : 0.013);
    if (driver) dot(x + 0.93 * dx, r + 0.93 * dy, z, rivet);
  }
  if (driver) {
    // The counterweight faces away from the crank pin.
    p.scatter(112, (u, v) => {
      const a = Math.PI + (u - 0.5) * 1.94;
      dot(x + Math.cos(a) * (r - v * 0.074), r + Math.sin(a) * (r - v * 0.074), z, iron);
    });
    arc(x + 0.126, r, z, 0.035, brass);
    arc(x, r, z, 0.018, rivet);
  }
  motion();
}

function chassis(p: Pen, side: number) {
  const { dot, stroke, arc, path, motion } = p;
  const z = 0.224 * side;
  const pin = 0.269 * side,
    rod = 0.282 * side;
  const r = wheelRadius;
  p.facing(0, 0, side);
  for (const x of [-0.265, -0.562]) wheel(p, x, 0.117, z);
  wheel(p, -2.542, 0.149, z);
  for (const x of [crank + 0.5, crank, crank - 0.5]) wheel(p, x, r, z, true);
  stroke([-2.79, 0.402, z - 0.07 * side], [-0.16, 0.402, z - 0.07 * side], iron);
  path(steel, [-2.72, 0.204, z], [-2.45, 0.2, z], [-2.286, 0.31, z], [-2.286, 0.475, z]);
  // Oil cylinder, guide bars and fixed crosshead track.
  const a = 0.303 * side;
  path(trim, [-0.326, 0.161, a], [-0.58, 0.161, a], [-0.58, 0.307, a], [-0.326, 0.307, a], [-0.326, 0.161, a]);
  p.scatter(142, (u, v) => dot(-0.33 - u * 0.242, 0.165 + v * 0.14, a, steel));
  for (const x of [-0.355, -0.548]) stroke([x, 0.161, a], [x, 0.305, a], brass);
  for (const dy of [0.046, -0.046]) stroke([-0.58, r + dy, rod], [-0.941, r + dy, rod], steel);
  // Animated linkage. Three wheels share the same radius and phase on each side.
  motion(coupling);
  for (const dy of [-0.014, 0, 0.014]) {
    stroke([crank - 0.5, r + dy, pin], [crank + 0.5, r + dy, pin], dy ? iron : red);
  }
  for (const x of [crank - 0.5, crank, crank + 0.5]) arc(x, r, pin, 0.028, trim);
  motion(connecting);
  for (const dy of [-0.016, -0.006, 0.006, 0.016]) {
    stroke([crank, r + dy, rod], [crank + drawbar, r + dy, rod], Math.abs(dy) < 0.01 ? steel : brass, 0.006);
  }
  arc(crank, r, rod, 0.042, trim);
  arc(crank, r, rod, 0.022, brass);
  motion(piston);
  arc(crank + drawbar, r, rod, 0.033, trim);
  stroke([crank + drawbar, r, rod], [-0.462, r, rod], trim, 0.005);
  motion();
}

function boiler(p: Pen) {
  const { facing, dot, stroke, scatter, rand } = p;
  const front = -0.227,
    height = 0.612,
    radius = 0.217;
  // Front ring and hinged smokebox door, deliberately offset latch and hinges.
  facing(1);
  function faceRing(x: number, y: number, r: number, style: Stroke) {
    const n = Math.ceil(r * 960);
    for (let i = 0; i < n; i++) dot(x, y + r * Math.sin((tau * i) / n), r * Math.cos((tau * i) / n), style);
  }
  for (const [r, x, style] of [
    [0.217, front, iron],
    [0.207, front, trim],
    [0.19, -0.214, brass],
    [0.168, -0.204, iron],
    [0.065, -0.17, trim],
  ] as const)
    faceRing(x, height, r, style);
  for (let i = 0; i < 26; i++) {
    const a = (tau * i) / 26;
    dot(-0.2, height + 0.179 * Math.cos(a), 0.179 * Math.sin(a), rivet);
  }
  scatter(780, (u, v) => {
    const r = Math.sqrt(u) * 0.212,
      theta = v * tau;
    dot(-0.18 - r * r, height + r * Math.cos(theta), r * Math.sin(theta), shadow);
  });
  // A compass rose on the door. Its four long points indicate the cardinal directions.
  const spike = (i: number): V => {
    const a = (i * tau) / 16,
      r = i % 2 ? 0.029 : i % 4 ? 0.058 : 0.095;
    return [-0.167, height + r * Math.cos(a), r * Math.sin(a)];
  };
  for (let i = 0; i < 16; i++) {
    stroke(spike(i), spike(i + 1), brass, 0.004);
    if (i % 2 === 0) stroke([-0.167, height, 0], spike(i), light, 0.006);
  }
  dot(-0.166, height, 0, [6, 0.5, 0.79]);
  for (const y of [0.52, 0.706]) stroke([-0.18, y, 0.046], [-0.19, y, 0.168], trim);
  for (const r of [0.034, 0.05, 0.062]) faceRing(-0.175, 0.864, r, r === 0.05 ? brass : trim);
  scatter(84, (a, r) =>
    dot(-0.17, 0.864 + 0.046 * Math.cos(a * tau) * Math.sqrt(r), 0.046 * Math.sin(a * tau) * Math.sqrt(r), light),
  );
  facing();
  dot(-0.161, 0.864, 0, lamp);
  faceRing(-0.295, 0.864, 0.052, trim);
  scatter(231, (u, v) => dot(-0.186 - u * 0.109, 0.864 + 0.054 * Math.cos(v * tau), 0.054 * Math.sin(v * tau), steel));
  for (const y of [0.81, 0.918]) stroke([-0.178, y, 0], [-0.295, y, 0], trim, 0.005);
  // The boiler is stippled in three dimensions. Bands connect sections of the pressure vessel.
  scatter(9310, (u, v) => {
    const a = v * tau,
      co = Math.cos(a);
    if (co < -0.62) return;
    dot(front - 1.97 * u, height + radius * co, radius * Math.sin(a), co > 0.35 && rand() < 0.3 ? steel : shadow);
  });
  for (const x of [-0.246, -0.362, -0.702, -0.72, -0.956, -1.208, -1.454, -1.796, -2.032, -2.135]) {
    scatter(174, (u) => {
      const a = (u - 0.5) * 4.73;
      dot(x, height + 0.222 * Math.cos(a), 0.222 * Math.sin(a), x === -0.702 || x === -2.032 ? brass : trim);
    });
  }
  for (const side of [-1, 1]) {
    facing(0, 0, side);
    const z = 0.236 * side;
    for (const y of [0.591, 0.672, 0.695]) {
      stroke([front - 0.05, y, z], [-2.22, y, z], y === 0.672 ? brass : steel);
    }
    for (let i = 0; i < 18; i++) dot(-0.32 - 0.105 * i, 0.672, z, rivet);
    p.path(iron, [-0.28, 0.601, z], [-0.44, 0.574, z], [-0.48, 0.403, z], [-0.51, 0.307, z]);
    p.path(brass, [-1.102, 0.875, 0], [-1.102, 0.72, z], [-1.19, 0.647, z], [-1.19, 0.444, z]);
  }
  facing();
  // Stack lip, two fluted domes, bell and whistle. Profiles are [height, radius].
  function spin(x: number, rings: [number, number][]) {
    rings.forEach(([y, r], i) => {
      const above = rings[i + 1];
      scatter(780 * r, (v) => dot(x + r * Math.cos(v * tau), y, r * Math.sin(v * tau), i === 1 ? brass : trim));
      if (above)
        scatter(16000 * r * Math.abs(above[0] - y), (u, v) => {
          const rho = r + (above[1] - r) * u;
          dot(x + rho * Math.cos(v * tau), y + (above[0] - y) * u, rho * Math.sin(v * tau), iron);
        });
    });
  }
  spin(stack, [
    [0.807, 0.092],
    [0.836, 0.067],
    [0.956, 0.085],
    [0.978, 0.104],
    [1, 0.104],
  ]);
  for (const x of [-1.104, -1.666]) {
    spin(x, [
      [0.79, 0.157],
      [0.85, 0.11],
      [0.906, 0.105],
      [0.936, 0.088],
      [0.952, 0.049],
    ]);
  }
  spin(-1.932, [
    [0.824, 0.028],
    [0.96, 0.027],
    [0.974, 0.016],
  ]);
  spin(-0.799, [
    [0.83, 0.059],
    [0.854, 0.044],
    [0.904, 0.026],
  ]);
}

function coachwork(p: Pen, x: number, rear: number, cab: boolean) {
  const { facing, dot, path, scatter, stroke } = p;
  const z = 0.29,
    y = cab ? 0.942 : 0.884;
  const length = x - rear;
  const bottom = cab ? 0.434 : 0.344;
  const windowCount = cab ? 2 : 11;
  const margin = cab ? 0.099 : 0.288;
  const span = (length - margin * 2) / windowCount;
  const width = span * 0.72;
  const sill = cab ? 0.642 : 0.51;
  const top = y - 0.086;
  const crown = (v: number) => y + 0.049 * (1 - v * v);
  // Rolled roof with a prominent eave and arched front profile.
  facing(0, 1);
  scatter((cab ? 1370 : 280) * length, (u, v) => {
    const a = v * 2 - 1;
    dot(x - length * u, crown(a), 0.316 * a, shadow);
  });
  for (const edge of [x, rear]) {
    facing(edge === x ? 1 : -1);
    scatter(150, (u, v) => dot(edge, bottom + u * (y - bottom), z * (2 * v - 1), shadow));
    for (let i = -28; i <= 28; i++) dot(edge, crown(i / 28), (0.316 * i) / 28, trim);
    stroke([edge, bottom, -z], [edge, bottom, z], steel);
  }
  for (const side of [1, -1]) {
    facing(0, 0, side);
    const s = z * side;
    for (const [level, style] of [
      [y, trim],
      [top + 0.044, iron],
      [sill - 0.026, brass],
      [bottom + 0.048, red],
      [bottom, trim],
    ] as const) {
      stroke([x, level, s], [rear, level, s], style, cab ? 0.006 : 0.016);
    }
    for (const edge of [x, rear]) stroke([edge, bottom, s], [edge, y, s], trim);
    for (let i = 0; i < windowCount; i++) {
      const center = x - margin - (i + 0.5) * span;
      const w = width * 0.5;
      const pane = (delta: number, h: number): V => [center + delta, h, s];
      path(cab ? trim : steel, pane(-w, sill), pane(-w, top), pane(w, top), pane(w, sill), pane(-w, sill));
      const dark = i % 7 === 3;
      scatter(cab ? 116 : 54, (u, v) => {
        if (dark && u > 0.085) return;
        dot(center + width * (u - 0.5), sill + v * (top - sill), s - side * 0.012, light);
      });
      if (!dark) dot(center, top - 0.064, s, [6, 1, 0.85]);
      stroke(pane(-w, top - 0.048), pane(w, top - 0.048), cab ? brass : steel, cab ? 0.008 : 0.014);
    }
    scatter(cab ? 968 : 1020, (u, v) => {
      const q = v * (y - bottom) + bottom;
      const dx = u * length - margin;
      if (q > sill && q < top && dx > 0 && dx < length - 2 * margin && Math.abs((dx % span) - span * 0.5) < width * 0.5)
        return;
      dot(x - length * u, q, s, shadow);
    });
    if (cab) {
      for (const level of [0.503, 0.572]) stroke([x - 0.194, level, s], [x - 0.46, level, s], brass);
      for (let i = 0; i < 7; i++) dot(x - 0.21 - i * 0.039, 0.542, s, rivet);
    } else {
      for (const edge of [x - 0.212, rear + 0.212]) {
        stroke([edge, bottom, s], [edge, y, s], steel);
        stroke([edge, bottom - 0.107, s], [edge, bottom, s], brass);
      }
    }
  }
}

function bogies(p: Pen, x: number, rear: number, tender = false) {
  const { facing, stroke, dot } = p;
  facing();
  stroke([x + 0.081, 0.244, 0], [rear - 0.081, 0.244, 0], iron, 0.016);
  for (const side of [1, -1]) {
    facing(0, 0, side);
    const z = 0.215 * side;
    // Buffers and suspension bridges keep each truck visibly attached to its coach.
    for (const y of [0.272, 0.326]) stroke([x + 0.128, y, 0.152 * side], [x - 0.016, y, 0.152 * side], trim);
    stroke([x + 0.058, 0.252, 0.152 * side], [x + 0.058, 0.336, 0.152 * side], brass);
    for (const pivot of [x - 0.306, rear + 0.306]) {
      p.path(
        iron,
        [pivot - 0.241, 0.345, z],
        [pivot - 0.189, 0.215, z],
        [pivot + 0.189, 0.215, z],
        [pivot + 0.241, 0.345, z],
      );
      stroke([pivot, 0.34, z], [pivot, 0.232, z], trim);
      stroke([pivot + 0.134, 0.287, z], [pivot - 0.134, 0.287, z], steel, 0.013);
      for (const offset of [-0.157, 0.157]) wheel(p, pivot + offset, 0.128, z);
      for (const y of [0.131, 0.221]) stroke([pivot + 0.236, y, z], [pivot - 0.236, y, z], steel, 0.012);
      for (const dx of [-0.146, 0.146]) dot(pivot + dx, 0.16, z, rivet);
    }
    if (!tender) stroke([x - 0.565, 0.223, z], [rear + 0.565, 0.223, z], iron, 0.018);
  }
}

function tender(p: Pen) {
  const x = -2.94,
    rear = -4.337;
  const { dot, path, stroke, scatter, facing } = p;
  bogies(p, x, rear, true);
  for (const side of [1, -1]) {
    facing(0, 0, side);
    const z = 0.281 * side;
    path(trim, [x, 0.32, z], [x, 0.696, z], [x - 0.174, 0.79, z], [rear, 0.79, z], [rear, 0.32, z], [x, 0.32, z]);
    stroke([x, 0.358, z], [rear, 0.358, z], red);
    stroke([x, 0.74, z], [rear, 0.74, z], brass);
    for (let i = 0; i < 16; i++) {
      const x0 = x - 0.04 - 0.087 * i;
      for (let j = 0; j < 6; j++) dot(x0, 0.36 + 0.065 * j, z, j % 5 ? steel : trim);
    }
    scatter(1170, (u, v) => dot(x - (x - rear) * u, 0.321 + 0.389 * v, z, shadow));
    for (const dx of [0.052, 0.177]) stroke([rear + dx, 0.272, z], [rear + dx, 0.79, z], trim);
    for (let j = 0; j < 7; j++) stroke([rear + 0.053, 0.302 + 0.07 * j, z], [rear + 0.177, 0.302 + 0.07 * j, z], steel);
  }
  facing(0, 1);
  scatter(1132, (u, v) =>
    dot(x - 0.135 - 1.14 * u, 0.742 + 0.061 * Math.sin(3.14 * u) + 0.057 * v, (p.rand() - 0.5) * 0.55, iron),
  );
}

function pilot(p: Pen) {
  const { facing, stroke, scatter, dot, path } = p;
  facing(1);
  for (let i = -8; i <= 8; i++) {
    const z = i * 0.035;
    stroke([-0.164, 0.244, z], [-Math.abs(z) * 0.23, 0.047, z], steel, 0.009);
  }
  path(trim, [-0.068, 0.047, -0.29], [0, 0.047, 0], [-0.068, 0.047, 0.29]);
  for (const y of [0.223, 0.249, 0.297, 0.32]) stroke([-0.139, y, -0.316], [-0.139, y, 0.316], red, 0.005);
  scatter(193, (u, v) => dot(-0.141, 0.223 + 0.095 * v, 0.616 * (u - 0.5), red));
  // A footplate below the circular door anchors the boiler to the frame.
  for (const y of [0.323, 0.351]) stroke([-0.157, y, -0.309], [-0.157, y, 0.309], trim);
  scatter(326, (u, v) => dot(-0.16 - 0.256 * u, 0.348, 0.586 * (v - 0.5), steel));
  for (const side of [1, -1]) {
    const z = side * 0.289;
    const pillar = side * 0.128;
    path(steel, [-0.225, 0.536, pillar], [-0.221, 0.348, pillar], [-0.159, 0.348, z]);
    stroke([-0.288, 0.473, pillar], [-0.195, 0.342, z], brass);
    facing();
    path(trim, [-0.136, 0.231, z], [-0.122, 0.542, z], [-0.253, 0.542, z], [-0.253, 0.322, z]);
    stroke([-0.141, 0.307, z], [-0.381, 0.474, z], iron);
    dot(-0.132, 0.39, z, [6, 0.8, 1]);
    facing(0, 0, side);
    path(trim, [-0.139, 0.327, z], [-0.324, 0.327, z], [-0.415, 0.474, z], [-2.805, 0.474, z]);
    stroke([-0.433, 0.489, z], [-2.818, 0.489, z], red, 0.006);
    for (let i = 0; i < 3; i++) {
      const y = 0.169 + i * 0.081;
      stroke([-2.645, y, z], [-2.802, y, z], trim);
    }
    for (const x of [-2.645, -2.802]) stroke([x, 0.169, z], [x, 0.431, z], iron);
  }
}

export const length = 16.825;
export function drawTrain(p: Pen) {
  boiler(p);
  for (const side of [1, -1]) chassis(p, side);
  pilot(p);
  coachwork(p, -2.115, -2.826, true);
  tender(p);
  for (let i = 0; i < 3; i++) {
    const x = -4.435 - i * 4.16;
    bogies(p, x, x - 4.07);
    coachwork(p, x, x - 4.07, false);
  }
}
