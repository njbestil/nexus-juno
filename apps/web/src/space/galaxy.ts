const tau = 2 * Math.PI;

// A face-on density map. Seeded noise keeps the same dust structures after remounts.
function disk() {
  let seed = 61991;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const grid = Float32Array.from({ length: 65536 }, () => random() - 0.5);
  function noise(x: number, y: number) {
    const ix = Math.floor(x),
      iy = Math.floor(y);
    const u = x - ix,
      v = y - iy;
    const a = u * u * (3 - 2 * u),
      b = v * v * (3 - 2 * v);
    const i = ix + 256 * iy;
    return (
      (grid[i & 65535] * (1 - a) + grid[(i + 1) & 65535] * a) * (1 - b) +
      (grid[(i + 256) & 65535] * (1 - a) + grid[(i + 257) & 65535] * a) * b
    );
  }
  const canvas = document.createElement("canvas");
  const size = innerWidth < 850 ? 576 : 832;
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const map = ctx.createImageData(size, size);
  const data = map.data;
  for (let j = 0; j < size; j++) {
    const y = (j * 2) / size - 1;
    for (let i = 0; i < size; i++) {
      const x = (i * 2) / size - 1;
      const r = Math.sqrt(x * x + y * y);
      if (r >= 1) continue;
      const knots = noise(x * 13, y * 13);
      const clouds = noise(x * 37 + knots, y * 37 - knots);
      const gas =
        noise(x * 86, y * 86) +
        noise(x * 173, y * 173) * 0.75 +
        noise(x * 329, y * 329) * 0.5;
      const grain = random() - 0.5;
      const clumps = knots * 0.8 + clouds * 0.62 + gas * 0.4 + grain * 0.21;
      const angle = Math.atan2(y, x);
      const phase =
        angle +
        3.8 * Math.log(r + 0.135) +
        0.27 * Math.sin(angle * 3 + r * 10) +
        0.45 * clumps;
      const arms =
        Math.pow(0.5 + 0.5 * Math.cos(2 * phase), 4) +
        0.52 * Math.pow(0.5 + 0.5 * Math.cos(3 * phase + 9 * r + gas), 6);
      const dust = Math.pow(
        0.5 + 0.5 * Math.cos(4 * phase + 0.95 + clouds),
        10,
      );
      const fade = Math.min(1, (1 - r) * 4);
      const warmth = Math.exp(-r * r * 14);
      const density =
        fade *
        fade *
        Math.exp(-r * 2.35 + clumps * 2.25) *
        (0.24 + arms * 1.5) *
        (1 - dust * 0.74);
      const bulge =
        Math.exp(-r * 10.7) * (1.55 + clumps * 0.32) * (1 - dust * 0.47);
      const core = Math.exp(-r * r * 144);
      const n = 4 * (j * size + i);
      data[n] =
        density * (90 + 200 * warmth + 60 * knots) + bulge * 295 + core * 280;
      data[n + 1] =
        density * (105 + 64 * warmth - 54 * knots) + bulge * 155 + core * 245;
      data[n + 2] = density * (233 - 64 * warmth) + bulge * 112 + core * 191;
      data[n + 3] = 255;
    }
  }
  ctx.putImageData(map, 0, 0);
  ctx.globalCompositeOperation = "lighter";
  // Each stellar association follows a spiral ridge, with a diffuse local halo.
  for (let i = 0; i < 1500; i++) {
    const r = 0.05 + random() * 0.85;
    const theta =
      (i % 2) * Math.PI -
      3.8 * Math.log(r + 0.135) +
      (random() + random() - 1) * 0.74;
    const cx = (1 + r * Math.cos(theta)) * size * 0.5,
      cy = (1 + r * Math.sin(theta)) * size * 0.5;
    const spread = size * (0.002 + random() * 0.013);
    ctx.fillStyle = i % 5 === 0 ? "#ffbddb" : "#bee1ff";
    ctx.globalAlpha = (1 - r) * (0.14 + random() * 0.65);
    for (let k = 0; k < 12; k++) {
      const d = spread * random(),
        t = random() * tau;
      const s = random() * 1.15;
      ctx.fillRect(cx + d * Math.cos(t), cy + d * Math.sin(t), s, s);
    }
  }
  return canvas;
}

let texture: HTMLCanvasElement | undefined;
export function createGalaxy() {
  const source = (texture ??= disk());
  return (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    time: number,
    power: number,
    x: number,
    y: number,
  ) => {
    const width = Math.min(w * (w < 850 ? 1.13 : 0.79), h * 1.68);
    ctx.save();
    ctx.translate(w * 0.5 + x, h * 0.48 + y);
    ctx.rotate(-0.31);
    ctx.globalCompositeOperation = "lighter";
    ctx.save();
    ctx.scale(1, 0.46);
    // Canvas transforms apply right to left: spin first, then foreshorten and tilt.
    ctx.rotate((time * tau) / 420);
    ctx.drawImage(source, -width / 2, -width / 2, width, width);
    ctx.restore();
    ctx.scale(width, width * 0.68);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 0.27);
    glow.addColorStop(0, "#ffffec");
    glow.addColorStop(0.13, "#ffbf7b");
    glow.addColorStop(0.32, "#d260382b");
    glow.addColorStop(0.7, "#7544cf10");
    glow.addColorStop(1, "#4931bb00");
    ctx.globalAlpha = 0.48 + 0.045 * Math.sin(time * 0.51) + power * 0.42;
    ctx.fillStyle = glow;
    ctx.fillRect(-0.27, -0.27, 0.54, 0.54);
    ctx.restore();
  };
}
