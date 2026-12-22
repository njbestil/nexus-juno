import React, { useLayoutEffect, useRef } from "react";
import { names } from "../search";
import "./fleet.css";

const craft = [
  {
    color: "#54bbff",
    size: 50,
    phase: 4.03,
    period: 129,
    rx: 0.375,
    ry: 0.215,
    depth: 0.6,
    wing: "M12 31L3 4L27 8L68 30L97 35L63 40L22 34Z",
    body: "M8 27L34 24L80 27L119 36L44 45L8 43Z",
  },
  {
    color: "#bc80ff",
    size: 44,
    phase: 2.8,
    period: 78,
    rx: 0.29,
    ry: 0.18,
    depth: 0.87,
    wing: "M4 32L18 4L57 14L34 15L82 33L10 38Z",
    body: "M5 30L41 22L78 21L116 34L106 39L36 47L5 42Z",
  },
  {
    color: "#ffa865",
    size: 59,
    phase: 5.54,
    period: -164,
    rx: 0.35,
    ry: 0.24,
    depth: 0.76,
    wing: "M9 30L2 10L22 8L30 14L67 15L96 27L77 38Z",
    body: "M5 24L51 20L66 24L99 24L119 34L110 43L63 46L55 51L7 48Z",
  },
  {
    color: "#4ee4fa",
    size: 35,
    phase: 0.19,
    period: -91,
    rx: 0.255,
    ry: 0.155,
    depth: 0.45,
    wing: "M12 35Q10 0 60 2Q108 3 113 26L98 24Q69 0 39 22L67 34Z",
    body: "M8 28Q82 6 116 36Q88 60 8 44Z",
  },
  {
    color: "#548aff",
    size: 48,
    phase: 1.21,
    period: 147,
    rx: 0.32,
    ry: 0.226,
    depth: 0.94,
    wing: "M5 33V10H23V5H61L72 12H90V26L70 36Z",
    body: "M6 25L32 19H75V26H106L117 36L106 46H73V53H28L6 47Z",
  },
  {
    color: "#69dbff",
    size: 106,
    phase: 4.72,
    period: 215,
    rx: 0.17,
    ry: 0.175,
    depth: 0.42,
    carrier: true,
  },
];

function Carrier() {
  return (
    <svg viewBox="0 0 120 72" aria-hidden="true">
      <defs>
        <linearGradient id="deck" x2="0.2" y2="1">
          <stop stopColor="#fff3dc" />
          <stop offset=".38" stopColor="#a6afbf" />
          <stop offset=".65" stopColor="#546079" />
          <stop offset="1" stopColor="#c6cedb" />
        </linearGradient>
        <linearGradient id="hangar">
          <stop stopColor="#e3fcff" />
          <stop offset=".3" stopColor="#35cfff" />
          <stop offset="1" stopColor="#102443" />
        </linearGradient>
      </defs>
      <path d="M7 18L24 8L60 13L117 25V32H65V40H117V47L60 59L24 64L7 54Z" fill="#131e33" stroke="#afbcce" />
      <path d="M48 36L62 28L112 32V40L62 44Z" fill="url(#hangar)" />
      {[0, 1].map(side => (
        <g key={side} transform={side ? "translate(0 72) scale(1 -1)" : undefined}>
          <path d="M10 19L24 9L60 14L117 25V31L59 29L44 36H14Z" fill="url(#deck)" />
          <path d="M17 19L29 13L59 17L108 25L68 21L45 19L32 25Z" fill="#263551" />
          <path d="M78 19L84 20L80 30H74Z" fill="#e7a345" />
          <path d="M28 10L31 16M50 13L47 26M65 16L62 29M99 22L97 30" stroke="#384456" />
          <path d="M58 30L114 32" stroke="#bff5ff" strokeWidth="2" strokeDasharray="3 4" />
          <path d="M8 22H26L32 28L14 32H8Z" fill="#283448" />
          <path d="M111 27H116" stroke="#ffdfa2" strokeWidth="2" />
        </g>
      ))}
      <path d="M20 32L35 23L53 26L65 36L53 46L35 49L20 40Z" fill="#17233a" stroke="#8596ac" />
      <path d="M25 32L39 27L52 30L57 36L52 42L39 45L25 40Z" fill="url(#deck)" />
      <path d="M37 30L52 33V39L37 42L29 36Z" fill="#17253a" />
      <path d="M40 31L51 33V39L40 41" stroke="#ffc669" strokeWidth="2" strokeDasharray="2 1" fill="none" />
      {[20, 28, 36, 44, 52].map(y => (
        <g key={y}>
          <rect x="3" y={y - 4} width="14" height="8" rx="3" fill="#203453" stroke="#7388a2" />
          <ellipse cx="5" cy={y} rx="3" ry="3.5" fill="#c4ffff" stroke="#00baff" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

function Hull({ index }: { index: number }) {
  const ship = craft[index];
  if (ship.carrier) return <Carrier />;
  const metal = "hull-" + index;
  return (
    <svg viewBox="0 0 120 72" aria-hidden="true">
      <defs>
        <linearGradient id={metal} x2="0" y2="1">
          <stop stopColor="#f6fbff" />
          <stop offset=".26" stopColor="#77869c" />
          <stop offset=".46" stopColor="#d2deef" />
          <stop offset=".54" stopColor="#475571" />
          <stop offset="1" stopColor="#0e1422" />
        </linearGradient>
      </defs>
      {[false, true].map((flip) => (
        <g
          key={String(flip)}
          transform={flip ? "translate(0 72) scale(1 -1)" : undefined}
        >
          <path d={ship.wing} fill={"url(#" + metal + ")"} stroke="#97aaca" />
          <path d="M14 18L26 15L48 22L35 25L13 22Z" fill="#27334e" />
          <path d="M15 18L25 16" stroke={ship.color} strokeWidth="3" />
        </g>
      ))}
      <path d={ship.body} fill={"url(#" + metal + ")"} stroke="#a4aecc" />
      <path d="M13 32L49 28L68 36L44 41L13 39Z" fill="#1b2231" />
      <path
        d="M55 35L72 27L90 30L99 35L75 38Z"
        fill="#10182b"
        stroke="#adcaed"
      />
      <path d="M72 29L89 32L76 34Z" fill={ship.color} />
      <path d="M22 29V42M30 29V42M38 29V42" stroke="#7e90af" strokeWidth="4" />
      <path d="M5 27L17 30V42L5 45Z" fill="#293750" stroke="#8295ae" />
      <path d="M5 29V43" stroke={ship.color} strokeWidth="7" />
      <path d="M4 31V41" stroke="white" strokeWidth="3" />
    </svg>
  );
}

type Props = {
  role: number;
  choose: (i: number) => void;
  focus: number;
  still: boolean;
  camera: { x: number; y: number };
};
export function Fleet({ role, choose, focus, still, camera }: Props) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const nav = root.current!;
    const canvas = nav.querySelector("canvas")!;
    const ctx = canvas.getContext("2d")!;
    const ships = Array.from(nav.querySelectorAll("button")).map(
      (button, i) => ({
        button,
        spec: craft[i],
        label: button.querySelector("span")!,
        svg: button.querySelector("svg")!,
        x: 0,
        y: 0,
        angle: 0,
        phase: craft[i].phase,
        speed: 1,
        dx: 0,
        dy: 0,
        active: false,
        trail: new Float32Array(40),
        size: 0,
        labelWidth: 0,
      }),
    );
    let w = 0,
      h = 0,
      ceiling = 0,
      floor = 0,
      mobile = false,
      frame = 0,
      last = 0;
    const resize = () => {
      w = nav.clientWidth;
      h = nav.clientHeight;
      mobile = w < 851;
      const main = nav.closest("main")!;
      const header = main.querySelector("header")!;
      const form = main.querySelector("form")!;
      const stacked = getComputedStyle(main).display === "flex";
      ceiling = stacked ? 0 : header.offsetTop + header.offsetHeight;
      floor = stacked ? h : form.offsetTop;
      canvas.width = w;
      canvas.height = h;
      for (const s of ships) {
        s.size = s.spec.size * (mobile ? 0.73 : 1);
        s.labelWidth = s.label.offsetWidth;
        s.trail.fill(0);
      }
    };

    resize();
    function animate(now: number) {
      const dt = still ? 0 : Math.min(0.06, (now - last) / 1000);
      if (last && dt < 0.015 && !still) {
        frame = requestAnimationFrame(animate);
        return;
      }
      const initial = !last;
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const s of ships) {
        const { spec, button } = s;
        s.active = button.matches(
          ":hover,:focus-visible,:active,[aria-pressed=true]",
        );
        s.speed +=
          ((s.active ? 0 : 1) - s.speed) *
          (1 - Math.exp(-dt * (s.active ? 45 : 3)));
        s.phase +=
          ((s.speed * dt * Math.PI * 2) / spec.period) *
          (1 + 0.17 * Math.sin(3 * s.phase + spec.phase));
        const a = s.phase,
          b = a * 2 + spec.phase;
        // Give the inner ships more room while keeping the outer orbits distinct.
        const rx = w * (spec.rx + (mobile ? 0.045 : 0.065)),
          ry = h * spec.ry * (mobile ? 1.48 : 1.1);
        const x = w * 0.5 + rx * (Math.cos(a) + 0.09 * Math.sin(b));
        const y = h * 0.495 + ry * (Math.sin(a) + 0.115 * Math.cos(b));
        let fx = 0,
          fy = 0;
        if (!initial && !s.active) {
          for (const other of ships) {
            if (other === s) continue;
            const dx = s.x - other.x,
              dy = s.y - other.y;
            const d = Math.max(1, Math.hypot(dx, dy));
            const spacing = (s.size + other.size) / 2 + (mobile ? 18 : 50);
            const push = Math.max(0, spacing - d);
            fx += (dx / d) * push * 0.56;
            fy += (dy / d) * push * 0.56;
          }
        }
        if (!s.active || initial) {
          const k = 1 - Math.exp(-dt * 3);
          s.dx += (fx + camera.x * spec.depth - s.dx) * k;
          s.dy += (fy + camera.y * spec.depth - s.dy) * k;
        }
        const edge = Math.max(22, s.size / 2) + 5;
        const caption = mobile ? 24 : 32;
        const top = ceiling + edge + (spec.carrier ? caption : 0);
        const bottom = floor - edge - (spec.carrier ? 0 : caption);
        s.x = Math.max(edge, Math.min(w - edge, x + s.dx));
        s.y = Math.max(top, Math.min(bottom, y + s.dy));
        const sign = Math.sign(spec.period);
        const target = Math.atan2(
          sign * ry * (Math.cos(a) - 0.23 * Math.sin(b)),
          sign * rx * (-Math.sin(a) + 0.18 * Math.cos(b)),
        );
        const diff = target - s.angle;
        s.angle +=
          Math.atan2(Math.sin(diff), Math.cos(diff)) *
          (initial ? 1 : 1 - Math.exp(-dt * (4 + spec.depth * 6)));
        button.style.transform =
          "translate3d(" + s.x + "px," + s.y + "px,0) translate(-50%,-50%)";
        s.svg.style.transform = "rotate(" + s.angle + "rad)";
        const margin = s.labelWidth / 2 + 6;
        s.label.style.left =
          "calc(50% + " +
          Math.max(margin - s.x, Math.min(0, w - margin - s.x)) +
          "px)";
        const t = s.trail;
        const vx = Math.cos(s.angle),
          vy = Math.sin(s.angle);
        const x0 = s.x - vx * s.size * 0.46,
          y0 = s.y - vy * s.size * 0.46;
        t.copyWithin(2, 0, 38);
        t[0] = x0;
        t[1] = y0;
        ctx.fillStyle = spec.color;
        const power =
          0.72 + 0.15 * Math.sin(now * 0.007 + spec.phase) + 0.13 * s.speed;
        for (let j = 19; j >= 0; j--) {
          const f = j / 20,
            dist = s.size * f * (0.32 + 0.4 * s.speed);
          const tx = (t[j * 2] || x0) - vx * dist,
            ty = (t[j * 2 + 1] || y0) - vy * dist;
          ctx.globalAlpha = power * (1 - f) * (1 - f) * 0.65;
          ctx.beginPath();
          ctx.arc(tx, ty, s.size * (0.06 - 0.03 * f), 0, Math.PI * 2);
          ctx.fill();
        }
        for (let r = 1; r <= 4; r++) {
          ctx.globalAlpha = 0.25 / r;
          ctx.beginPath();
          ctx.arc(x0, y0, r * s.size * 0.07, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!still) frame = requestAnimationFrame(animate);
    }

    const redraw = new ResizeObserver(() => {
      resize();
      if (still) {
        last = 0;
        animate(performance.now());
      }
    });

    redraw.observe(nav);
    animate(performance.now());
    return () => {
      redraw.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [still, camera]);
  return (
    <nav className="fleet" ref={root} aria-label="Nexus Juno fleet">
      <canvas aria-hidden="true" />
      {names.map((name, i) => (
        <button
          type="button"
          key={name}
          className="ship"
          style={
            {
              "--length": craft[i].size + "px",
              "--engine": craft[i].color,
            } as React.CSSProperties
          }
          aria-label={name}
          aria-pressed={role === i}
          data-lit={focus === i}
          onClick={() => choose(i)}
        >
          <Hull index={i} />
          <span className={craft[i].carrier ? "over-hull" : undefined}>{name}</span>
        </button>
      ))}
    </nav>
  );
}
