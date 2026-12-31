"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { control as c, groups, lead, type Mate } from "@/lib/content";

/** One spoken conversation that runs the EMMX app. at = where the pointer goes, tap = it clicks there, type = the words it types. */
type Step = { who: "you" | "agent"; say: string; at: string; ms: number; tap?: boolean; type?: string; quiet?: boolean };
const steps: Step[] = [
  { who: "you", say: c.open, at: "rest", ms: 3600 },
  { who: "agent", say: c.opening, at: "icon", ms: 1900, tap: true },
  { who: "agent", say: c.opening, at: "chief", ms: 1500, quiet: true },
  { who: "agent", say: c.there, at: "chief", ms: 1500, tap: true },
  { who: "you", say: c.ask, at: "field", ms: 2600 },
  { who: "you", say: c.ask, at: "field", ms: 2500, type: c.typed, quiet: true },
  { who: "agent", say: c.asking, at: "send", ms: 1300, tap: true },
  { who: "agent", say: c.asking, at: "away", ms: 1700, quiet: true },
  { who: "agent", say: c.waiting, at: "away", ms: 1300 },
  { who: "agent", say: c.waiting, at: "away", ms: 1300, quiet: true },
  { who: "agent", say: c.waiting, at: "away", ms: 1300, quiet: true },
  { who: "agent", say: c.waiting, at: "away", ms: 1700, quiet: true },
  { who: "agent", say: c.summary, at: "away", ms: 4300 },
  { who: "you", say: c.yes, at: "field", ms: 2500 },
  { who: "you", say: c.yes, at: "field", ms: 1900, type: c.typedYes, quiet: true },
  { who: "agent", say: c.said, at: "send", ms: 1500, tap: true },
  { who: "agent", say: c.said, at: "away", ms: 6500 },
];
const LAST = steps.length - 1, OPEN = 2, CHIEF = 3, SENT = 6, ASKED = 7, FIRST = 8, SUM = 12, YES = 15;
/** Where each named part of the story begins. */
const parts = [0, 1, 4, 13];
const Face = ({ tint }: { tint: string }) => <img className="face" src={`/agents/${tint}.webp`} alt="" width={128} height={128} />;

export default function Control() {
  const [n, setN] = useState(LAST), [len, setLen] = useState(999), [seen, setSeen] = useState(false), [calm, setCalm] = useState(true);
  const box = useRef<HTMLDivElement>(null), hand = useRef<HTMLDivElement>(null), end = useRef<HTMLOListElement>(null), begun = useRef(false);
  const s = steps[n], playing = seen && !calm;

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCalm(still); if (!still) setN(0);
    // it starts from the first words each time the whole demo comes into view
    const io = new IntersectionObserver(([e]) => { const on = e.intersectionRatio >= (begun.current ? 0.35 : 0.7); if (on && !begun.current && !still) setN(0); begun.current = on; setSeen(on); }, { threshold: [0.35, 0.7] }); io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    let tick: ReturnType<typeof setInterval> | undefined;
    if (s.type) { let k = 0; const size = s.type.length; setLen(0); tick = setInterval(() => { k++; setLen(k); if (k >= size) clearInterval(tick); }, (s.ms * 0.8) / size); }
    const t = setTimeout(() => { setLen(0); setN((n + 1) % steps.length); }, s.ms);
    return () => { clearTimeout(t); clearInterval(tick); };
  }, [playing, n, s]);
  useLayoutEffect(() => {
    const place = () => {
      const b = box.current!.getBoundingClientRect(), r = box.current!.querySelector(`[data-at=${s.at}]`)?.getBoundingClientRect();
      const x = r ? r.left - b.left + r.width * (s.at === "field" ? 0.3 : 0.5) : b.width * (s.at === "away" ? 0.9 : 0.5), y = r ? r.top - b.top + r.height * 0.55 : b.height * (s.at === "away" ? 0.42 : 0.82);
      hand.current!.dataset.flip = String(x > b.width - 110); hand.current!.style.transform = `translate(${x}px, ${y}px)`;
    };
    // measured again once the window has finished opening
    place(); const t = setTimeout(place, 520); addEventListener("resize", place); return () => { clearTimeout(t); removeEventListener("resize", place); };
  }, [s.at, n]);
  useEffect(() => { end.current?.scrollTo({ top: 1e5, behavior: "smooth" }); }, [n]);

  const part = parts.filter((p) => n >= p).length - 1;
  const chief = n >= CHIEF, heard = Math.max(0, Math.min(c.updates.length, n - FIRST + 1)), busy = (name: string) => n >= ASKED && c.updates.findIndex((u) => u.name === name) >= heard;
  const other = groups[2].mates[1], who = chief ? lead : other;
  const row = (m: Mate) => <li key={m.name}><div className={m === lead ? "row lead-row" : "row"} data-on={m === who} data-at={m === lead ? "chief" : undefined}><Face tint={m.tint} /><span><b>{m.name}</b><small>{busy(m.name) ? "Writing an update" : m.line}</small></span>{busy(m.name) && <i className="live" />}</div></li>;
  const say = (text: string) => <li className="msg"><Face tint={lead.tint} /><div><b>{c.chief}</b><p>{text}</p></div></li>;
  return (
    <section id="control" className="control" aria-labelledby="control-h">
      <div className="bg" />
      <div className="wrap">
        <div className="stack"><h2 id="control-h">{c.title}</h2><p className="lead">{c.body}</p></div>
        <div className="demo">
          <div className="caller-stage" data-scene="caller"><span className="still" style={{ backgroundImage: `url(/agents/${c.tint}.webp)` }} /></div>
          <div className="pc" ref={box} data-open={n >= OPEN}>
            <div className="pc-icon" data-at="icon"><span><img src="/brand/emmx-mark.png" alt="" width={96} height={96} /></span>EMMX</div>
            <ol className="acts">{c.steps.map((t, i) => <li key={t}><button aria-current={part === i ? "step" : undefined} data-past={i < part} onClick={() => { setLen(0); setN(parts[i]); }}><i>{i + 1}</i><span>{t}</span></button></li>)}</ol>
            <div className="pc-win" data-open={n >= OPEN}><div className="emmx">
              <aside>
                <div className="emmx-brand"><img src="/brand/emmx-logo-sm.png" alt="" width={320} height={171} /><b>EMMX</b></div>
                <div className="emmx-list"><ul>{row(lead)}</ul>{groups.map((g) => <div key={g.name}><p className="group">{g.name} <span>{g.mates.length}</span></p><ul>{g.mates.map(row)}</ul></div>)}</div>
              </aside>
              <div className="emmx-chat">
                <div className="emmx-top"><Face tint={who.tint} /><b>{who.name}</b></div>
                <ol ref={end} key={who.name}>
                  {!chief && <><li className="you"><p>{other.you}</p></li><li className="msg"><Face tint={other.tint} /><div><b>{other.name}</b><p>{other.reply}</p></div></li></>}
                  {n >= SENT && <li className="you"><p>{c.typed}</p></li>}
                  {n >= ASKED && say(c.asking)}
                  {n >= ASKED && <li className="replies">{c.updates.map((u, i) => <div key={u.name} data-in={i < heard}><Face tint={u.tint} /><p><b>{u.name}</b>{i < heard ? u.text : <span className="dots"><i /><i /><i /></span>}</p></div>)}</li>}
                  {n >= SUM && say(c.summary)}
                  {n >= YES && <li className="you"><p>{c.typedYes}</p></li>}
                  {n >= LAST && say(c.done)}
                </ol>
                <div className="emmx-composer" data-at="field" data-typing={!!s.type}><span>{s.type ? s.type.slice(0, len) : `Message ${who.name}`}</span><i data-at="send"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3.5M3.8 7.4 8 3.2l4.2 4.2" /></svg></i></div>
              </div>
            </div></div>
            <div className="hand" ref={hand} aria-hidden="true">{s.tap && <i key={n} />}<svg viewBox="0 0 26 30"><path d="M3 2.500v21l5.600-5 3.700 8.400 4.200-1.800-3.700-8.300 7.600-.6z" fill="#0a7a45" stroke="#fff" strokeWidth="2" strokeLinejoin="round" /></svg></div>
            <div className="call"><span className="mic"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3" /></svg></span>
              <p><small>{s.who === "you" ? c.you : c.agent}</small><span key={s.say} className="said">{s.say.split(" ").map((w, i) => <span key={i} style={{ animationDelay: `${i * (s.who === "you" ? 0.22 : 0.07)}s` }}>{w} </span>)}</span></p>
              <span className="wave" data-on={playing && !s.quiet} data-who={s.who} aria-hidden="true">{Array.from({ length: 11 }, (_, k) => <i key={k} />)}</span></div>
          </div>
        </div>
        <p className="note">{c.note}</p>
        <dl className="points">{c.points.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.body}</dd></div>)}</dl>
      </div>
    </section>
  );
}
