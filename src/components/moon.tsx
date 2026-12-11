"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

type V3 = [number, number, number];

/* ---------- deterministic noise for the moon's surface ---------- */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(x: number, y: number, z: number) {
  let h = (x * 374761393 + y * 668265263 + z * 1274126177) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function valueNoise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const s = (t: number) => t * t * (3 - 2 * t);
  const u = s(xf), v = s(yf), w = s(zf);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash3(xi + dx, yi + dy, zi + dz);
  return l(
    l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v),
    l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v),
    w
  );
}

function fbm(x: number, y: number, z: number, octaves: number) {
  let sum = 0, amp = 0.5, f = 1, norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise(x * f, y * f, z * f);
    norm += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return sum / norm;
}

/** Albedo (surface brightness) for every pixel of the disc, computed once. */
function buildSurface(N: number) {
  const nx = new Float32Array(N * N);
  const ny = new Float32Array(N * N);
  const nz = new Float32Array(N * N);
  const albedo = new Float32Array(N * N);
  const edge = new Float32Array(N * N); // anti-aliased coverage

  const rand = mulberry32(7);
  const craters: { c: V3; r: number; depth: number }[] = [];
  for (let i = 0; i < 70; i++) {
    // random point on the visible hemisphere-ish
    const u = rand() * 2 - 1;
    const th = rand() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const big = i < 8;
    const c: V3 = [s * Math.cos(th), s * Math.sin(th), Math.abs(u) * 0.9 + 0.1];
    const cl = Math.hypot(c[0], c[1], c[2]);
    craters.push({
      c: [c[0] / cl, c[1] / cl, c[2] / cl],
      r: big ? 0.09 + rand() * 0.1 : 0.015 + rand() * 0.05,
      depth: 0.08 + rand() * 0.12,
    });
  }

  const R = N / 2;
  for (let py = 0; py < N; py++) {
    for (let px = 0; px < N; px++) {
      const i = py * N + px;
      const x = (px + 0.5 - R) / R;
      const y = (py + 0.5 - R) / R;
      const d2 = x * x + y * y;
      const d = Math.sqrt(d2);
      edge[i] = Math.max(0, Math.min(1, (1 - d) * R + 0.5));
      if (d2 > 1.0) continue;
      const z = Math.sqrt(Math.max(0, 1 - d2));
      nx[i] = x;
      ny[i] = y;
      nz[i] = z;

      // maria: large, smooth dark patches
      const m = fbm(x * 1.6 + 3.1, y * 1.6 - 1.7, z * 1.6 + 0.4, 4);
      let a = 0.96 - Math.max(0, m - 0.45) * 2.1;
      // fine regolith texture
      a *= 0.9 + 0.12 * fbm(x * 14, y * 14, z * 14, 3);
      // craters: tilt the surface normal (bowl walls + raised rim) so they
      // are shaded by the moving light instead of being painted rings
      let mx = x, my = y, mz = z;
      for (const cr of craters) {
        const dot = x * cr.c[0] + y * cr.c[1] + z * cr.c[2];
        if (dot < 0.9) continue;
        const ang = Math.acos(Math.min(1, dot));
        const t = ang / cr.r;
        if (t > 1.4) continue;
        // tangent pointing from this point toward the crater centre
        let tx = cr.c[0] - x * dot, ty = cr.c[1] - y * dot, tz = cr.c[2] - z * dot;
        const tl = Math.hypot(tx, ty, tz) || 1;
        tx /= tl; ty /= tl; tz /= tl;
        let k = 0;
        if (t < 1) {
          k = cr.depth * 1.7 * Math.sin(Math.PI * t); // bowl wall faces inward
          a *= 1 - cr.depth * 0.6 * (1 - t * t); // slightly darker floor
        } else {
          k = -cr.depth * 1.1 * Math.max(0, 1 - Math.abs(t - 1.15) / 0.25); // rim faces outward
        }
        mx += tx * k; my += ty * k; mz += tz * k;
      }
      const ml = Math.hypot(mx, my, mz) || 1;
      nx[i] = mx / ml;
      ny[i] = my / ml;
      nz[i] = mz / ml;
      albedo[i] = Math.max(0.25, Math.min(1.08, a));
    }
  }
  return { nx, ny, nz, albedo, edge };
}

/* ---------- colors from the theme ---------- */

function themeColors() {
  const dark = document.documentElement.classList.contains("dark");
  return dark
    ? { lit: [236, 233, 224], shade: [20, 20, 24], earthshine: 0.05 }
    : { lit: [236, 234, 228], shade: [52, 52, 56], earthshine: 0.06 };
}

const PHASES = {
  es: ["Luna nueva", "Luna creciente", "Cuarto creciente", "Gibosa creciente", "Luna llena", "Gibosa menguante", "Cuarto menguante", "Luna menguante"],
  en: ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon", "Waning gibbous", "Last quarter", "Waning crescent"],
};

function phaseName(L: V3, lang: "es" | "en") {
  const lit = (1 + L[2]) / 2; // fraction of the visible disc that is lit
  const waxing = L[0] >= 0; // lit from the right
  const names = PHASES[lang];
  let idx: number;
  if (lit < 0.04) idx = 0;
  else if (lit > 0.96) idx = 4;
  else if (lit < 0.4) idx = waxing ? 1 : 7;
  else if (lit < 0.6) idx = waxing ? 2 : 6;
  else idx = waxing ? 3 : 5;
  return `${names[idx]} · ${Math.round(lit * 100)}%`;
}

/**
 * The hero moon. Its light source follows the cursor, so moving the mouse
 * walks it through its phases. Without a pointer (touch, idle) it cycles
 * slowly on its own. One canvas, re-shaded only when the light moves.
 */
export function Moon({ lang, className }: { lang: "es" | "en"; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = Math.min(460, Math.round(canvas.getBoundingClientRect().width * Math.min(window.devicePixelRatio || 1, 2))) || 360;
    canvas.width = N;
    canvas.height = N;

    const surf = buildSurface(N);
    const img = ctx.createImageData(N, N);
    let colors = themeColors();

    const norm = (v: V3): V3 => {
      const l = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / l, v[1] / l, v[2] / l];
    };

    let L: V3 = norm([0.85, -0.25, 0.55]); // start: waxing gibbous
    let target: V3 = L;
    let lastPointer = 0;
    let orbit = Math.atan2(L[0], L[2]);
    let raf = 0;
    let visible = true;
    let lastLabel = 0;

    const shade = () => {
      const { nx, ny, nz, albedo, edge } = surf;
      const d = img.data;
      const [lr, lg, lb] = colors.lit;
      const [sr, sg, sb] = colors.shade;
      const es = colors.earthshine;
      for (let i = 0; i < N * N; i++) {
        const k = i * 4;
        const cov = edge[i];
        if (cov <= 0) {
          d[k + 3] = 0;
          continue;
        }
        const lam = nx[i] * L[0] + ny[i] * L[1] + nz[i] * L[2];
        // soft terminator + gentle lambert falloff
        let lit = Math.min(1, Math.max(0, (lam + 0.04) / 0.22));
        lit *= 0.62 + 0.38 * Math.max(0, lam);
        const a = albedo[i];
        const t = Math.min(1, lit * a + es * a * (1 - lit));
        d[k] = sr + (lr - sr) * t;
        d[k + 1] = sg + (lg - sg) * t;
        d[k + 2] = sb + (lb - sb) * t;
        d[k + 3] = 255 * cov;
      }
      ctx.putImageData(img, 0, 0);
    };

    const updateLabel = (now: number) => {
      if (labelRef.current && now - lastLabel > 120) {
        labelRef.current.textContent = phaseName(L, lang);
        lastLabel = now;
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      // idle / touch: orbit the light slowly so the phases cycle
      if (now - lastPointer > 3500) {
        orbit += 0.0035;
        target = norm([Math.sin(orbit), -0.18, Math.cos(orbit)]);
      }
      const next: V3 = norm([
        L[0] + (target[0] - L[0]) * 0.08,
        L[1] + (target[1] - L[1]) * 0.08,
        L[2] + (target[2] - L[2]) * 0.08,
      ]);
      const moved = Math.abs(next[0] - L[0]) + Math.abs(next[1] - L[1]) + Math.abs(next[2] - L[2]) > 0.0004;
      L = next;
      if (moved) {
        shade();
        updateLabel(now);
      }
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const span = Math.max(window.innerWidth, 900) * 0.45;
      const dx = Math.max(-1.6, Math.min(1.6, (e.clientX - cx) / span));
      const dy = Math.max(-1.2, Math.min(1.2, (e.clientY - cy) / span));
      target = norm([dx, dy, 0.5]);
      orbit = Math.atan2(target[0], target[2]); // continue smoothly when idle
      lastPointer = performance.now();
    };

    shade();
    updateLabel(performance.now() + 1000);

    if (!reduce) raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduce && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);

    const mo = new MutationObserver(() => {
      colors = themeColors();
      shade();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [lang]);

  return (
    <figure className={cn("mx-auto w-full", className)}>
      <div className="relative aspect-square w-full">
      {/* orbit + satellite */}
      <div aria-hidden className="absolute inset-[-7%] rounded-full border border-dashed border-foreground/15" />
      <div aria-hidden className="absolute inset-[-7%] animate-[spin_48s_linear_infinite]">
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
      </div>
      {/* soft halo in dark mode */}
      <div aria-hidden className="absolute inset-[-12%] hidden rounded-full bg-[radial-gradient(closest-side,rgba(236,233,224,0.10),transparent)] dark:block" />
      <canvas ref={canvasRef} aria-hidden className="relative h-full w-full" />
      </div>
      <figcaption className="label mt-10 text-center">
        <span ref={labelRef}>&nbsp;</span>
      </figcaption>
    </figure>
  );
}
