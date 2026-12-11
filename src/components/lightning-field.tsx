"use client";

import { useEffect, useRef } from "react";

type Pt = { x: number; y: number };
type Strike = { paths: Pt[][]; born: number; life: number; width: number };

const GAP = 44; // grid spacing (px)
const REACH = 170; // how far the cursor "arcs" to grid points

/** Midpoint-displacement lightning between a and b. */
function boltPath(a: Pt, b: Pt, roughness = 0.35): Pt[] {
  const pts: Pt[] = [a];
  const rec = (p: Pt, q: Pt, disp: number) => {
    if (disp < 3) {
      pts.push(q);
      return;
    }
    const m = {
      x: (p.x + q.x) / 2 + (Math.random() - 0.5) * disp,
      y: (p.y + q.y) / 2 + (Math.random() - 0.5) * disp,
    };
    rec(p, m, disp / 2);
    rec(m, q, disp / 2);
  };
  rec(a, b, Math.hypot(b.x - a.x, b.y - a.y) * roughness);
  return pts;
}

/** A main bolt plus a few short forks. */
function boltWithForks(a: Pt, b: Pt, forks: number): Pt[][] {
  const main = boltPath(a, b);
  const paths = [main];
  for (let i = 0; i < forks; i++) {
    const from = main[Math.floor(main.length * (0.25 + Math.random() * 0.5))];
    const len = 30 + Math.random() * 60;
    const ang = Math.atan2(b.y - a.y, b.x - a.x) + (Math.random() - 0.5) * 1.6;
    paths.push(boltPath(from, { x: from.x + Math.cos(ang) * len, y: from.y + Math.sin(ang) * len }, 0.5));
  }
  return paths;
}

/**
 * The hero's signature effect: a quiet dot grid that crackles with electric
 * arcs toward the cursor (click = full strike). Idle sparks on touch devices.
 * Static dots only when the user prefers reduced motion.
 */
export function LightningField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let nodes: Pt[] = [];
    let strikes: Strike[] = [];
    let raf = 0;
    let visible = true;
    let lastSpawn = 0;
    let nextIdle = performance.now() + 1200;
    const pointer = { x: 0, y: 0, inside: false };

    // Theme colors come from CSS variables so light/dark just work.
    let accent = "";
    let ink = "";
    let dark = false;
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue("--primary").trim().split(" ").join(", ");
      ink = cs.getPropertyValue("--foreground").trim().split(" ").slice(0, 3).join(", ");
      dark = document.documentElement.classList.contains("dark");
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = [];
      const offX = (w % GAP) / 2 + GAP / 2;
      const offY = (h % GAP) / 2 + GAP / 2;
      for (let y = offY; y < h; y += GAP) for (let x = offX; x < w; x += GAP) nodes.push({ x, y });
    };

    const nearest = (p: Pt, max: number, count: number) =>
      nodes
        .map((n) => ({ n, d: Math.hypot(n.x - p.x, n.y - p.y) }))
        .filter((o) => o.d < max && o.d > 8)
        .sort((a, b) => a.d - b.d)
        .slice(0, count)
        .map((o) => o.n);

    const spawnArcs = (now: number) => {
      const near = nearest(pointer, REACH, 7);
      if (!near.length) return;
      const n = 1 + Math.floor(Math.random() * 2);
      for (let i = 0; i < n; i++) {
        const target = near[Math.floor(Math.random() * near.length)];
        strikes.push({ paths: boltWithForks(pointer, target, Math.random() < 0.4 ? 1 : 0), born: now, life: 140, width: 1.1 });
      }
    };

    const spawnStrike = (p: Pt, now: number) => {
      const sky = { x: p.x + (Math.random() - 0.5) * 160, y: -10 };
      strikes.push({ paths: boltWithForks(sky, p, 4), born: now, life: 520, width: 1.8 });
      for (const t of nearest(p, REACH * 1.3, 6)) {
        strikes.push({ paths: boltWithForks(p, t, 0), born: now, life: 380, width: 1 });
      }
    };

    const spawnIdleSpark = (now: number) => {
      if (!nodes.length) return;
      const a = nodes[Math.floor(Math.random() * nodes.length)];
      const near = nearest(a, GAP * 2.5, 4);
      const b = near[Math.floor(Math.random() * near.length)];
      if (b) strikes.push({ paths: boltWithForks(a, b, 0), born: now, life: 260, width: 1 });
    };

    const drawDots = () => {
      for (const n of nodes) {
        let alpha = dark ? 0.16 : 0.2;
        let r = 0.9;
        let col = ink;
        if (pointer.inside) {
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (d < REACH) {
            const k = 1 - d / REACH;
            alpha += k * 0.7;
            r += k * 1.1;
            if (k > 0.35) col = accent;
          }
        }
        ctx.fillStyle = `hsla(${col}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawStrikes = (now: number) => {
      strikes = strikes.filter((s) => now - s.born < s.life);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      for (const s of strikes) {
        const t = 1 - (now - s.born) / s.life;
        const flicker = 0.65 + Math.random() * 0.35;
        const a = t * flicker;
        for (const path of s.paths) {
          ctx.beginPath();
          ctx.moveTo(path[0].x, path[0].y);
          for (let i = 1; i < path.length; i++) ctx.lineTo(path[i].x, path[i].y);
          // glow
          ctx.shadowColor = `hsla(${accent}, ${a})`;
          ctx.shadowBlur = 14;
          ctx.strokeStyle = `hsla(${accent}, ${a})`;
          ctx.lineWidth = s.width;
          ctx.stroke();
          // hot core
          ctx.shadowBlur = 0;
          ctx.strokeStyle = dark ? `rgba(255,255,255,${a * 0.85})` : `hsla(${accent}, ${a})`;
          ctx.lineWidth = s.width * 0.45;
          ctx.stroke();
        }
      }
      ctx.shadowBlur = 0;
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      if (pointer.inside && now - lastSpawn > 55) {
        spawnArcs(now);
        lastSpawn = now;
      }
      if (!pointer.inside && now > nextIdle) {
        spawnIdleSpark(now);
        nextIdle = now + 900 + Math.random() * 2200;
      }
      drawDots();
      drawStrikes(now);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && !reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= r.width && pointer.y <= r.height;
    };
    const onLeave = () => (pointer.inside = false);
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) return;
      const r = canvas.getBoundingClientRect();
      const p = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (p.x < 0 || p.y < 0 || p.x > r.width || p.y > r.height) return;
      spawnStrike(p, performance.now());
    };

    readColors();
    resize();

    if (reduce) {
      drawDots();
    } else {
      start();
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) drawDots();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    const mo = new MutationObserver(() => {
      readColors();
      if (reduce) {
        ctx.clearRect(0, 0, w, h);
        drawDots();
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
