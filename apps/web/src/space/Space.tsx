import React, { useEffect, useRef, useState } from "react";
import { Fleet } from "./Fleet";
import { createGalaxy } from "./galaxy";
import { createStars } from "./stars";

type SceneEvent =
  | { type: "AGENT_FOCUS"; agentId: string }
  | { type: "AGENT_RELEASE" | "AI_RESPONSE_COMPLETE" | "RETURN_TO_IDLE" }
  | { type: "AI_PROCESSING"; agentId?: string };

export function useScene() {
  const [state, set] = useState({ focus: -1, busy: false });
  function send(event: SceneEvent) {
    const focus =
      "agentId" in event
        ? __roles__.findIndex((r) => r.file === event.agentId)
        : -1;
    set((old) => ({
      focus: event.type === "AI_RESPONSE_COMPLETE" ? old.focus : focus,
      busy:
        event.type === "AI_PROCESSING" ||
        ((event.type === "AGENT_FOCUS" || event.type === "AGENT_RELEASE") &&
          old.busy),
    }));
  }
  return { state, send };
}

function useStill() {
  const [media] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)"),
  );
  const [still, set] = useState(media.matches);
  useEffect(() => {
    const change = () => set(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, [media]);
  return still;
}
type Props = {
  children?: React.ReactNode;
  role: number;
  choose: (i: number) => void;
  focus: number;
  busy: boolean;
  reading: boolean;
};
export function Space({ children, role, choose, focus, busy, reading }: Props) {
  const still = useStill();
  const canvas = useRef<HTMLCanvasElement>(null);
  const camera = useRef({ x: 0, y: 0 });
  const activity = useRef({ busy, focus, reading });
  useEffect(() => {
    activity.current = { busy, focus, reading };
  }, [busy, focus, reading]);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d", { alpha: false });
    if (!ctx) return;
    const stars = createStars(),
      galaxy = createGalaxy(),
      pan = camera.current;
    let w = 0,
      h = 0,
      last = 0,
      frame = 0,
      time = 0,
      power = 0,
      px = 0,
      py = 0,
      fx = 0,
      fy = 0,
      previous = -1;
    let quality = 1,
      slow = 0;
    function resize() {
      w = el.clientWidth;
      h = el.clientHeight;
      const ratio =
        Math.min(
          devicePixelRatio,
          w < 851 ? 1.5 : 1.35,
          Math.sqrt(3000000 / (w * h)),
        ) * quality;
      el.width = Math.round(w * ratio);
      el.height = Math.round(h * ratio);
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (still) draw(0);
    }
    function draw(now: number) {
      if (!still) frame = requestAnimationFrame(draw);
      const current = activity.current;
      const interval = current.reading ? 66 : 15;
      if (!still && now - last < interval) return;
      const dt = Math.min((now - last) / 1000, 0.08);
      last = now;
      if (!still && !current.reading) {
        slow = dt > 0.028 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 70 && quality > 0.71) {
          quality *= 0.84;
          slow = 0;
          resize();
        }
      }
      time += dt;
      const ease = 1 - Math.exp(-dt * 3);
      if (previous !== current.focus) {
        previous = current.focus;
        const target = el.parentElement?.querySelectorAll(".ship")[previous];
        if (target) {
          const rect = target.getBoundingClientRect(),
            box = el.getBoundingClientRect();
          fx = (0.5 - (rect.left + rect.width / 2 - box.left) / w) * 12;
          fy = (0.5 - (rect.top + rect.height / 2 - box.top) / h) * 12;
        } else fx = fy = 0;
      }
      pan.x += (px + fx - pan.x) * ease;
      pan.y += (py + fy - pan.y) * ease;
      power += (Number(current.busy) - power) * ease;
      ctx!.fillStyle = "#01030b";
      ctx!.fillRect(0, 0, w, h);
      stars(ctx!, w, h, time, pan.x, pan.y, false);
      galaxy(ctx!, w, h, time, power, pan.x, pan.y);
      stars(ctx!, w, h, time, pan.x, pan.y, true);
    }
    function pointer(e: PointerEvent) {
      if (e.pointerType === "mouse") {
        px = 10 * (e.clientX / innerWidth - 0.5);
        py = 10 * (e.clientY / innerHeight - 0.5);
      }
    }
    function reset() {
      px = py = 0;
    }
    function resume() {
      cancelAnimationFrame(frame);
      if (!document.hidden && !still) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    }
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    resume();
    window.addEventListener("pointermove", pointer);
    document.documentElement.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", resume);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", pointer);
      document.documentElement.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", resume);
      pan.x = pan.y = 0;
    };
  }, [still]);
  return (
    <div className="universe">
      {children}
      <canvas aria-hidden="true" ref={canvas} />
      {!reading && (
        <Fleet
          role={role}
          focus={focus}
          choose={choose}
          camera={camera.current}
          still={still}
        />
      )}
    </div>
  );
}
