export function createStars() {
  let seed = 2471;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const palette = ["#ccd9ff", "#839efc", "#fff3dc", "#c3b4ff"];
  const stars = Array.from({ length: 1650 }, (_, i) => {
    const depth = i % 17 === 0 ? 2 : i % 4 === 0 ? 1 : 0;
    return {
      depth,
      x: random(),
      y: random(),
      size: 0.45 + random() * 0.95 + depth * 0.35,
      brightness: 0.26 + random() * 0.7,
      frequency: (2 * Math.PI) / (3 + random() * 9),
      phase: random() * 6.28,
      color: palette[Math.floor(random() * 4)],
    };
  });
  const glow = document.createElement("canvas");
  glow.width = glow.height = 48;
  const g = glow.getContext("2d")!,
    gradient = g.createRadialGradient(24, 24, 0, 24, 24, 24);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(0.1, "#99bcff88");
  gradient.addColorStop(0.38, "#588aff29");
  gradient.addColorStop(1, "#2640ff00");
  g.fillStyle = gradient;
  g.fillRect(0, 0, 48, 48);
  return (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    time: number,
    dx: number,
    dy: number,
    front: boolean,
  ) => {
    const count = w < 851 ? 590 : stars.length;
    for (let i = 0; i < count; i++) {
      const s = stars[i];
      if ((s.depth === 2) !== front) continue;
      const scale = front ? 2 : s.depth ? 0.72 : 0.32;
      const x = s.x * (w + 30) - 15 + dx * scale,
        y = s.y * (h + 30) - 15 + dy * scale;
      ctx.globalAlpha =
        s.brightness *
        (s.depth ? 0.69 + 0.3 * Math.sin(time * s.frequency + s.phase) : 0.36);
      if (front) {
        const radius = s.size * 5;
        ctx.drawImage(glow, x - radius, y - radius, 2 * radius, 2 * radius);
      }
      ctx.fillStyle = s.color;
      ctx.fillRect(x - s.size / 2, y - s.size / 2, s.size, s.size);
    }
    ctx.globalAlpha = 1;
  };
}
