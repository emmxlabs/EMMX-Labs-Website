"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { powers as p } from "@/lib/content";

const Photo = ({ id }: { id: string }) => <img className="shot" src={`/photos/powers/${id}.webp`} alt="" width={1300} height={870} loading="lazy" />;

/** Four pictures carry the abilities. The small windows on them are drawn, so they stay sharp. */
export default function Powers() {
  const [said, setSaid] = useState<"yes" | "no" | null>(null), { work: w, learn: l, auto: a, safe: s } = p;
  return (
    <section id="abilities" className="powers" aria-labelledby="pow-h">
      <div className="wrap">
        <div className="head"><h2 id="pow-h">{p.title}</h2><p className="lead">{p.body}</p></div>
        <div className="scenes">
          <figure className="scene wide"><div className="pic"><Photo id="work" />
            <div className="p-site" aria-hidden="true"><div className="p-bar"><i /><i /><i /><span>{w.site}</span></div><div className="p-page"><img src="/photos/powers/page.webp" alt="" width={900} height={600} loading="lazy" /><b>{w.page}</b><em>{w.go}</em></div></div>
            <div className="p-chart" aria-hidden="true"><b>{w.chart}</b><div>{[38, 52, 46, 64, 78, 100, 86].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div>
            <div className="p-phone" aria-hidden="true"><img src="/photos/powers/post.webp" alt="" width={900} height={600} loading="lazy" /><b>{w.phone}</b></div>
          </div><figcaption><h3>{w.title}</h3><p>{w.line}</p></figcaption></figure>
          <figure className="scene"><div className="pic"><Photo id="learn" />
            <div className="p-notes" aria-hidden="true"><b>{l.head}</b><ul>{l.notes.map((n, i) => <li key={n}>{n}{i === l.notes.length - 1 && <em>{l.fresh}</em>}</li>)}</ul></div>
          </div><figcaption><h3>{l.title}</h3><p>{l.line}</p></figcaption></figure>
          <figure className="scene"><div className="pic"><Photo id="auto" />
            <div className="p-clock" aria-hidden="true"><small>{a.day}</small><b>{a.time}</b></div>
            <ul className="p-alerts" aria-hidden="true">{a.list.map(([t, b]) => <li key={t}><img src="/brand/emmx-mark.png" alt="" width={40} height={40} /><span><b>{t}</b>{b}</span></li>)}</ul>
          </div><figcaption><h3>{a.title}</h3><p>{a.line}</p></figcaption></figure>
          <figure className="scene wide"><div className="pic"><Photo id="safe" />
            <div className="p-ask" aria-live="polite"><b>{said ? s.said[said] : s.ask}</b><div><button className="pill yes" aria-pressed={said === "yes"} onClick={() => setSaid(said === "yes" ? null : "yes")}>{s.yes}</button><button className="pill take" aria-pressed={said === "no"} onClick={() => setSaid(said === "no" ? null : "no")}>{s.no}</button></div></div>
            <div className="p-pass" aria-hidden="true"><small>{s.pass}</small><span>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span><em>{s.hidden}</em></div>
          </div><figcaption><h3>{s.title}</h3><p>{s.line}</p></figcaption></figure>
        </div>
        <p className="note">{p.note}</p>
      </div>
    </section>
  );
}
