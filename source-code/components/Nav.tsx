"use client";
import { useEffect, useState } from "react";
import { links, nav, site } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [moved, setMoved] = useState(false);
  useEffect(() => {
    const read = () => setMoved(scrollY > 40);
    read(); addEventListener("scroll", read, { passive: true }); addEventListener("resize", read);
    return () => { removeEventListener("scroll", read); removeEventListener("resize", read); };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("locked", open);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc); return () => removeEventListener("keydown", esc);
  }, [open]);
  return (
    <header className="nav" data-moved={moved && !open}>
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/emmx-logo-sm.png" alt="" width={320} height={171} />
        <span>{site.name}</span>
      </a>
      <nav aria-label="Main" className="nav-links">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
      <a className="nav-cta" href="#download" onClick={() => setOpen(false)}>Download</a>
      <button className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <div id="menu" className="menu" hidden={!open}>
        {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
        <a className="btn" href={links.windows}>Download for Windows</a>
      </div>
    </header>
  );
}
