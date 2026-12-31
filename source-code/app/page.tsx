/* eslint-disable @next/next/no-img-element */
import Control from "@/components/Control";
import Relay from "@/components/Relay";
import Powers from "@/components/Powers";
import Motion from "@/components/Motion";
import { icons } from "@/components/icons";
import Nav from "@/components/Nav";
import Stage from "@/components/Stage";
import Team from "@/components/Team";
import { connectors, download, faq, faqHead, finale, footer, hero, home, links, loop, mind, models, team } from "@/lib/content";

/** Logos drawn as a full square, which get rounded corners like an app icon. */
const flat = new Set(["canva", "dropbox", "figma", "hubspot", "mailchimp", "posthog", "twitter", "zendesk"]);
/** Two rows of app logos that glide past in opposite directions. */
const rows = [connectors.filter((_, i) => i % 2 === 0), connectors.filter((_, i) => i % 2 === 1)];
const Scene = ({ name, className = "" }: { name: string; className?: string }) => <div className={className} data-scene={name}><span className="still" style={{ backgroundImage: `url(/agents/${name === "hero" ? "crew" : "green"}.webp)` }} /></div>;

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav /><Stage /><Motion />
      <main id="main">
        <section id="top" className="hero">
          <div className="bg" />
          <div className="wrap hero-copy">
            <h1>{hero.title.map((t) => <span key={t}>{t} </span>)}</h1>
            <p className="lead">{hero.body}</p>
            <div className="actions"><a className="btn" href={links.windows}>{hero.primary}</a><a className="link" href="#mind">{hero.secondary}</a></div>
          </div>
          <Scene name="hero" className="hero-stage" />
        </section>

        <section id="emmx" className="team" aria-labelledby="team-h">
          <div className="wrap center"><h2 id="team-h">{team.title}</h2><p className="lead">{team.body}</p></div>
          <div className="mac" data-mac>
            <div className="lid"><div className="screen">
              <div className="menubar" aria-hidden="true"><img src="/brand/emmx-logo-sm.png" alt="" width={320} height={171} /><b>EMMX</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><i /><span>9:41</span></div>
              <div className="window"><Team /></div>
            </div></div>
            <div className="base" aria-hidden="true" />
          </div>
          <p className="note">{team.note}</p>
        </section>

        <section id="mind" className="chapter" data-scroll aria-labelledby="mind-h">
          <div className="bg" />
          <div className="pin"><Scene name="mind" className="chapter-stage" /><ol className="years">{mind.years.map(([w, t]) => <li key={w}><b>{w}</b><span>{t}</span></li>)}</ol><div className="wrap"><div className="chapter-copy">
            <h2 id="mind-h">{mind.title.map((t) => <span key={t}>{t} </span>)}</h2><p className="lead">{mind.body}</p>
          </div></div></div>
        </section>

        <section id="loop" className="chapter flip" data-scroll aria-labelledby="loop-h">
          <div className="bg" />
          <div className="pin"><Scene name="loop" className="chapter-stage" /><div className="wrap"><div className="chapter-copy">
            <h2 id="loop-h">{loop.title.map((t) => <span key={t}>{t} </span>)}</h2><p className="lead">{loop.body}</p>
          </div></div></div>
        </section>

        <Relay />
        <Control />
        <Powers />

        <section className="home" aria-labelledby="home-h">
          <div className="wrap home-grid"><div className="stack"><h2 id="home-h">{home.title}</h2><p className="lead">{home.body}</p></div>
            <ul className="kept">{home.list.map(([i, t]) => <li key={t}><svg viewBox="0 0 24 24" aria-hidden="true">{icons[i]}</svg>{t}</li>)}</ul></div>
        </section>

        <section id="models" className="models" aria-labelledby="models-h">
          <div className="wrap">
            <div className="head"><h2 id="models-h">{models.title}</h2><p className="lead">{models.body}</p></div>
            <ul className="logos">{models.list.map(([f, l]) => <li key={f}><img src={`/apps/${f}.svg`} alt={l} width={96} height={96} loading="lazy" /></li>)}</ul>
            <dl className="points">{models.points.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.body}</dd></div>)}</dl>
          </div>
        </section>

        <section id="apps" className="apps" aria-labelledby="apps-h">
          <div className="bg" />
          <div className="wrap center"><h2 id="apps-h">{models.apps}</h2><p className="lead">{models.appsBody}</p></div>
          <div className="belt">{rows.map((row, r) => <div key={r} className="lane">{[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1}>{row.map(([f, l], i) => <li key={f} title={l} style={{ "--i": i } as React.CSSProperties}><img className={flat.has(f) ? "flat" : undefined} src={`/apps/${f}.svg`} alt={copy ? "" : l} width={72} height={72} /></li>)}</ul>)}</div>)}</div>
        </section>

        <section id="questions" className="questions" aria-labelledby="faq-h">
          <div className="wrap faq-grid"><h2 id="faq-h">{faqHead}</h2>
            <div>{faq.map(([q, a]) => <details key={q} name="faq"><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>)}</div></div>
        </section>

        <section className="finale" aria-labelledby="fin-h">
          <div className="bg" />
          <div className="wrap center"><h2 id="fin-h">{finale.title.map((t) => <span key={t}>{t} </span>)}</h2><p className="lead">{finale.body}</p><a className="btn" href="#download">{finale.cta}</a></div>
          <Scene name="finale" className="finale-stage" />
        </section>
        <section id="download" className="download" aria-labelledby="dl-h">
          <div className="bg" />
          <div className="wrap"><div className="center"><h2 id="dl-h">{download.title}</h2><p className="lead">{download.body}</p></div>
            <ul className="cards">{download.cards.map((d) => {
              const inner = <><span className="card-top">{d.os === "apple" || d.os === "windows" ? <i className="os" style={{ maskImage: `url(/apps/os-${d.os}.svg)` }} /> : <img className="os-img" src={`/apps/os-${d.os}.svg`} alt="" width={62} height={62} loading="lazy" />}<em>{d.href ? download.ready : download.soon}</em></span><b>{d.name}</b><small>{d.need}</small>{d.href && <span className="get">Download for {d.name}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10m-4.5-4L10 13.5 14.5 9M4 17h12" /></svg></span>}</>;
              return <li key={d.id} className={`card ${d.id}`}>{d.href ? <a href={d.href}>{inner}</a> : <div>{inner}</div>}</li>;
            })}</ul></div>
        </section>
      </main>
      <footer><div className="wrap foot">
        <img src="/brand/emmx-logo.png" alt="EMMX Labs" width={1748} height={934} loading="lazy" />
        <p>{footer.line}</p><ul>{footer.links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul><small>{footer.legal}</small>
      </div></footer>
    </>
  );
}
