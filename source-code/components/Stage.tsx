"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Finale, Hero, Loop, Mind, Photo, clamp, type Seat, type View } from "@/lib/crew";
import { mind, seats } from "@/lib/content";

const make: Record<string, () => View> = {
  hero: () => new Hero(), mind: () => new Mind(mind.years.map((y) => y[0])), loop: () => new Loop(), finale: () => new Finale(),
  chief: () => new Photo(seats.chief as Seat[]), caller: () => new Photo(seats.caller as Seat[]),
};

/** One canvas for the whole page. Every element with data-scene is a small stage that the agents live on. */
export default function Stage() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!; let gl: THREE.WebGLRenderer;
    try { gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" }); } catch { document.documentElement.classList.add("no-gl"); return; }
    gl.setClearColor(0, 0); gl.autoClear = false;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = [...document.querySelectorAll<HTMLElement>("[data-scene]")], views = new Map<HTMLElement, View>();
    let W = 0, H = 0, raf = 0, last = performance.now(), clock = 0, mx = -1, my = -1, alive = true;
    const size = () => { W = document.documentElement.clientWidth; H = canvas.clientHeight || innerHeight; gl.setPixelRatio(Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.75)); gl.setSize(W, H, false); };
    const v = new THREE.Vector3();
    const spot = (view: View, r: DOMRect, a: View["agents"][number]) => { a.head(v, -0.75).project(view.camera); return [r.left + (v.x * 0.5 + 0.5) * r.width, r.top + (0.5 - v.y * 0.5) * r.height]; };
    const near = (x: number, y: number) => {
      let best: View["agents"][number] | null = null, bd = 1e9;
      for (const [el, view] of views) { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > H || !r.width) continue; for (const a of view.agents) { const [ax, ay] = spot(view, r, a), k = (r.height / 5.5) * 1.2, d = Math.hypot(ax - x, ay - y); if (d < Math.max(34, Math.min(k, 90)) && d < bd) { bd = d; best = a; } } }
      return best;
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; }
      let dt = Math.min(0.045, (now - last) / 1000); last = now; if (!calm) clock += dt; else dt = 0;
      gl.setScissorTest(false); gl.clear(); gl.setScissorTest(true);
      for (const el of els) {
        const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > H || r.width < 2) continue;
        const sec = el.closest<HTMLElement>("[data-scroll]"), sr = sec?.getBoundingClientRect();
        const ctx = { dt, clock, p: calm ? 0.95 : sr ? clamp(-sr.top / Math.max(1, sr.height - H)) : 0, w: r.width, h: r.height, phone: W < 760, el };
        let view = views.get(el);
        if (!view) { view = make[el.dataset.scene!](); views.set(el, view); if (calm) for (let i = 0; i < 240; i++) view.update({ ...ctx, dt: 0.04, clock: i * 0.04 }); }
        view.update(ctx);
        // after the update, so the camera is already in place
        if (mx >= 0 && !calm) for (const a of view.agents) { const [ax, ay] = spot(view, r, a); a.lookX = (mx - ax) / 340; a.lookY = (ay - my) / 300; }
        const x = r.left, y = H - r.bottom; gl.setViewport(x, y, r.width, r.height); gl.setScissor(Math.max(0, x), Math.max(0, y), Math.min(W, r.right) - Math.max(0, x), Math.min(H, H - r.top) - Math.max(0, y));
        const q = gl.getPixelRatio(); view.floor.rect.value.set(x * q, y * q, r.width * q, r.height * q);
        gl.render(view.scene, view.camera);
      }
    };
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; mx = e.clientX; my = e.clientY; };
    const tap = (e: PointerEvent) => { if (!(e.target as Element).closest("a,button,summary")) near(e.clientX, e.clientY)?.jump(6.5); };
    size(); addEventListener("resize", size); addEventListener("pointermove", move, { passive: true }); addEventListener("pointerdown", tap);
    // the words painted on props need the web font first
    document.fonts.load('500 62px "Funnel Display Variable"').finally(() => { if (alive) { last = performance.now(); raf = requestAnimationFrame(frame); canvas.dataset.ready = "1"; } });
    return () => { alive = false; cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("pointermove", move); removeEventListener("pointerdown", tap); gl.dispose(); };
  }, []);
  return <canvas ref={ref} className="stage" aria-hidden="true" />;
}
