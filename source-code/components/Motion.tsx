"use client";
import { useEffect } from "react";
import Lenis from "lenis";

/** Smooth scroll plus one scroll linked effect: chapter headings brighten line by line. */
export default function Motion() {
  useEffect(() => {
    // the laptop opens when it comes into view
    const mac = document.querySelector<HTMLElement>("[data-mac]")!, io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { mac.dataset.mac = "open"; io.disconnect(); } }, { threshold: 0.3 });
    io.observe(mac);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.11, anchors: true });
    let raf = 0;
    const chapters = [...document.querySelectorAll<HTMLElement>(".chapter")];
    const loop = (t: number) => {
      l.raf(t);
      for (const c of chapters) {
        const r = c.getBoundingClientRect();
        if (r.top > innerHeight || r.bottom < 0) continue;
        const p = (innerHeight * 0.55 - r.top) / (innerHeight * 0.75);
        c.querySelectorAll<HTMLElement>("[data-line]").forEach((el, i) => { el.style.opacity = String(Math.min(1, Math.max(0.12, (p - i * 0.22) * 2.4))); });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { io.disconnect(); cancelAnimationFrame(raf); l.destroy(); };
  }, []);
  return null;
}
