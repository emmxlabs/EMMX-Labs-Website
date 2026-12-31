"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { chat, groups, lead, studios, team, type Mate } from "@/lib/content";

const Face = ({ tint }: { tint: string }) => <img className="face" src={`/agents/${tint}.webp`} alt="" width={128} height={128} />;
const all = [lead, ...groups.flatMap((g) => g.mates)];

/** The EMMX window. It plays one job being handed along, and every agent in the list can be opened. */
export default function Team() {
  const total = chat.script.length;
  const [who, setWho] = useState(chat.with), [n, setN] = useState(total), [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null), end = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) { setN(0); setPlaying(true); io.disconnect(); } }, { threshold: 0.45 });
    io.observe(box.current!); return () => io.disconnect();
  }, []);
  const main = who === chat.with, count = main ? total : 2;
  useEffect(() => {
    if (!playing) return;
    if (n >= count) { setPlaying(false); return; }
    const t = setTimeout(() => setN(n + 1), n === 0 ? 450 : main && chat.script[n].kind === "event" ? 900 : 1600);
    return () => clearTimeout(t);
  }, [playing, n, count, main]);
  useEffect(() => { end.current?.scrollTo({ top: 1e5, behavior: "smooth" }); }, [n]);
  const mate = all.find((m) => m.name === who)!;
  const script = main ? chat.script : [{ kind: "you" as const, text: mate.you }, { kind: "msg" as const, who: mate.name, tint: mate.tint, text: mate.reply }];
  const next = playing ? script.slice(n).find((m) => m.kind === "msg") : undefined;
  const busy = next?.who;
  const open = (m: Mate) => { setWho(m.name); if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(99); } else { setN(0); setPlaying(true); } };
  const row = (m: Mate, big = false) => (
    <li key={m.name}><button className={big ? "row lead-row" : "row"} aria-pressed={m.name === who} onClick={() => open(m)}>
      <Face tint={m.tint} /><span><b>{m.name}</b><small>{busy === m.name ? "Working on it" : m.line}</small></span>{busy === m.name && <i className="live" />}
    </button></li>
  );
  return (
    <div className="emmx" ref={box} role="group" aria-label={team.note}>
      <aside>
        <div className="lights" aria-hidden="true"><i /><i /><i /></div>
        <div className="emmx-brand"><img src="/brand/emmx-logo-sm.png" alt="" width={320} height={171} /><b>EMMX</b></div>
        <div className="emmx-search" aria-hidden="true"><svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg>Search agents and messages</div>
        <div className="emmx-list" tabIndex={0} role="region" aria-label="Agents" data-lenis-prevent>
          <ul>{row(lead, true)}</ul>
          {groups.map((g) => <div key={g.name}><p className="group">{g.name} <span>{g.mates.length}</span></p><ul>{g.mates.map((m) => row(m))}</ul></div>)}
        </div>
        <div className="studios"><p className="group">Studios</p><ul>{studios.map(([f, l]) => <li key={f}><img src={`/studios/${f}.png`} alt="" width={96} height={96} /><span>{l}</span></li>)}</ul></div>
      </aside>
      <div className="emmx-chat">
        <div className="emmx-top"><Face tint={mate.tint} /><b>{mate.name}</b><span><img src="/apps/claude.svg" alt="Claude" width={16} height={16} /></span></div>
        <ol ref={end}>
          {script.map((m, i) => i < n && (
            <li key={who + i} className={m.kind}>{m.kind === "msg" ? <><Face tint={m.tint!} /><div><b>{m.who}</b><p>{m.text}</p></div></> : <p>{m.text}</p>}</li>
          ))}
          {next && n > 0 && <li key="busy" className="thinking"><Face tint={next.tint!} /><p>Thinking it through<i /><i /><i /></p></li>}
        </ol>
        <div className="emmx-composer" aria-hidden="true"><span>Message {mate.name}</span><i><svg viewBox="0 0 16 16"><path d="M8 13V3.5M3.8 7.4 8 3.2l4.2 4.2" /></svg></i></div>
      </div>
    </div>
  );
}
