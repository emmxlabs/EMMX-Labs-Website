"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { jobs, jobsHead, relay as r, type Beat, type Message } from "@/lib/content";

const CHIEF = "Chief of Staff", team = r.order.map((n) => jobs.find((j) => j.name === n)!), tint = (n: string) => jobs.find((j) => j.name === n)!.tint;
type Geo = { w: number; h: number; at: Record<string, [number, number]>; gap: number };
type Step = { say: string; send: Message[]; done: string[]; ms: number };

/** The first tasks leave in groups that are spread along the row, so the words never cover each other. */
const script = (wide: number): Step[] => {
  const stride = wide > 1240 ? 2 : wide > 700 ? 4 : 10, quick = wide > 700 ? 2300 : 1500;
  const out = Array.from({ length: stride }, (_, k) => r.tasks.filter((_, i) => i % stride === k));
  let say = r.working;
  return [
    { say: r.think, send: [], done: [], ms: 1900 },
    ...out.map((send) => ({ say: r.think, send, done: [], ms: quick })),
    ...r.beats.map((b: Beat) => ({ say: (say = b.say || say), send: b.send, done: b.done ?? [], ms: 2900 })),
    { say: r.final, send: [], done: [], ms: 7000 },
  ];
};

export default function Relay() {
  const [wide, setWide] = useState(1400), [n, setN] = useState(-1), [seen, setSeen] = useState(false), [calm, setCalm] = useState(true);
  const [side, setSide] = useState<{ name: string; k: number } | null>(null), [geo, setGeo] = useState<Geo | null>(null);
  const net = useRef<HTMLDivElement>(null), started = useRef(false);
  const steps = useMemo(() => script(wide), [wide]), last = steps.length - 1, at = n < 0 ? last : Math.min(n, last), step = steps[at];
  const picked = side && jobs.find((j) => j.name === side.name)!;

  useEffect(() => {
    setCalm(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 }); io.observe(net.current!);
    return () => io.disconnect();
  }, []);
  useLayoutEffect(() => {
    const el = net.current!;
    const measure = () => {
      const b = el.getBoundingClientRect(), pts: Geo["at"] = {};
      el.querySelectorAll<HTMLElement>("[data-node]").forEach((x) => { const q = x.getBoundingClientRect(), chief = x.dataset.node === CHIEF; pts[x.dataset.node!] = [q.left - b.left + q.width / 2, chief ? q.bottom - b.top + 6 : q.top - b.top - 8]; });
      const c = pts[CHIEF][1], top = Math.min(...team.map((t) => pts[t.name][1]));
      setGeo({ w: b.width, h: b.height, at: pts, gap: top - c }); setWide(b.width);
    };
    const ro = new ResizeObserver(measure); ro.observe(el); measure(); return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || calm) return;
    if (side) { const t = setTimeout(() => setSide(side.k === 0 ? { ...side, k: 1 } : side.k === 1 ? { ...side, k: 2 } : null), side.k === 2 ? 5200 : 2300); return () => clearTimeout(t); }
    if (!started.current) { started.current = true; setN(0); return; }
    const t = setTimeout(() => setN(at >= last ? 0 : at + 1), step.ms); return () => clearTimeout(t);
  }, [seen, calm, at, last, side, step]);

  const path = (a: string, b: string) => {
    if (!geo) return ""; const [ax, ay] = geo.at[a], [bx, by] = geo.at[b];
    if (a === CHIEF || b === CHIEF) { const s = (by - ay) * 0.55; return `M${ax} ${ay} C${ax} ${ay + s} ${bx} ${by - s} ${bx} ${by}`; }
    const up = Math.min(geo.gap * 1.05, 60 + Math.abs(bx - ax) * 0.3), y = Math.min(ay, by) - up; return `M${ax} ${ay} C${ax} ${y} ${bx} ${y} ${bx} ${by}`;
  };
  const talk: Message[] = picked ? [{ from: CHIEF, to: picked.name, short: picked.you, text: picked.you }, { from: picked.name, to: CHIEF, short: "Answer", text: picked.reply }] : [];
  const flights = calm ? [] : side ? talk.slice(side.k, side.k + 1) : n < 0 ? [] : step.send;
  const state = (name: string) => {
    if (side) return side.name === name ? (side.k === 0 && !calm ? "work" : "done") : "wait";
    const upto = steps.slice(0, at + 1); if (upto.some((s, i) => i < at || at === last ? s.done.includes(name) : false)) return "done";
    return upto.some((s) => s.send.some((m) => m.to === name)) ? "work" : "wait";
  };
  const say = picked ? (calm || side!.k > 0 ? picked.reply : `${picked.name}, this one is for you.`) : step.say;
  return (
    <section id="agents" className="jobs" aria-labelledby="jobs-h">
      <div className="bg" />
      <div className="wrap">
        <div className="center"><h2 id="jobs-h">{jobsHead.title}</h2><p className="lead">{jobsHead.body}</p></div>
        <div className="net" ref={net}>
          <div className="top">
            <div className="asked"><small>{r.note}</small><p className="you-ask" key={side ? side.name : "ask"}>{picked ? picked.you : r.ask}</p></div>
            <div className="chief"><div className="chief-stage" data-scene="chief" data-node={CHIEF}><span className="still" style={{ backgroundImage: "url(/agents/orange.webp)" }} /></div></div>
            <div className="chief-say"><h3>{CHIEF}</h3><p key={say}>{say}</p></div>
          </div>
          {geo && <svg className="wires" width={geo.w} height={geo.h} aria-hidden="true">
            {team.map((t) => <path key={t.name} d={path(CHIEF, t.name)} />)}
            {flights.map((m) => <path key={`${at}${side?.k}${m.from}${m.to}`} className="hot" pathLength={1} d={path(m.from, m.to)} data-tint={tint(m.from)} />)}
          </svg>}
          <ul className="crew">{team.map((t) => { const s = state(t.name); return <li key={t.name}><button data-state={s} data-tint={t.tint} aria-pressed={side?.name === t.name} onClick={() => setSide({ name: t.name, k: 0 })}>
            <img src={`/agents/${t.tint}.webp`} alt="" width={76} height={76} data-node={t.name} /><b><span className="full">{t.name}</span><span className="short">{r.small[t.name] ?? t.name}</span></b><small>{r.states[s]}</small></button></li>; })}</ul>
          {geo && flights.map((m) => <span key={`${at}${side?.k}${m.from}${m.to}`} className="fly" data-tint={tint(m.from)} data-peer={m.from !== CHIEF && m.to !== CHIEF} aria-hidden="true" style={{ offsetPath: `path("${path(m.from, m.to)}")` }}>{m.short}</span>)}
        </div>
      </div>
    </section>
  );
}
