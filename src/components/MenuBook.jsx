import { useEffect, useRef, useState } from "react";
import SITE from "../config.js";
import Icon from "./Icons.jsx";
import { SectionHead } from "./Lockup.jsx";
import { fmtTime } from "../hooks/useSite.js";

function PageContent({ page, n, total }) {
  if (page.type === "cover") {
    return (
      <div className="page-cover">
        <img src={SITE.brand.logo} alt="" width="76" height="76" />
        <h3>{SITE.brand.name.toUpperCase()}</h3>
        <span className="it">{SITE.serviceOptions.join(" · ")}</span>
        <p className="rule">{SITE.contact.shortLocation} • {SITE.contact.landmark}</p>
        <p className="hint">Tap the page or use the arrows to open →</p>
      </div>
    );
  }
  if (page.type === "back") {
    const h = SITE.hours[0];
    return (
      <div className="page-back-content">
        <img src={SITE.brand.logo} alt="" width="60" height="60" />
        <h3>Hungry for more?</h3>
        <p>Open daily {fmtTime(h.open)} – {fmtTime(h.close)}. Call ahead for takeaway or ask our team for today's full menu.</p>
        <a className="btn btn-primary" href={SITE.contact.phoneHref} onClick={(e) => e.stopPropagation()}>
          <Icon name="phone" />Call {SITE.contact.phoneDisplay}
        </a>
        <span className="page-num">{n} / {total}</span>
      </div>
    );
  }
  return (
    <div className="page-chapter">
      <figure><img src={page.image} alt={page.alt} loading="lazy" /></figure>
      <div>
        <span className="kicker">{page.kicker}</span>
        <h3>{page.title}</h3>
        <p>{page.blurb}</p>
        {page.items?.length > 0 && <ul>{page.items.map((it) => <li key={it}>{it}</li>)}</ul>}
        {page.vegan && <span className="veg-tag"><Icon name="leaf" />Vegan options available</span>}
      </div>
      <span className="page-num">{n} / {total}</span>
    </div>
  );
}

const label = (p, i) => (p.type === "cover" ? "Cover" : p.type === "back" ? "Back cover" : `Page ${i + 1}: ${p.title}`);

export default function MenuBook() {
  const m = SITE.menu;
  const pages = m.pages;
  const total = pages.length;
  const [idx, setIdx] = useState(0);
  const bookRef = useRef(null);
  const statusRef = useRef(null);
  const first = useRef(true);

  const go = (i) => setIdx(Math.max(0, Math.min(total - 1, i)));

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (statusRef.current) statusRef.current.textContent = `${label(pages[idx], idx)} of ${total}`;
  }, [idx]);

  const onKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(idx + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(idx - 1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(total - 1); }
  };

  return (
    <section className="section menu-section" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <SectionHead Icon={Icon} icon="book" eyebrow={m.eyebrow} bold={m.titleBold} italic={m.titleItalic} intro={m.intro} id="menu-title" />
        <div className="book-wrap reveal">
          <button className="book-arrow prev" aria-label="Previous menu page" aria-controls="book" disabled={idx === 0} onClick={() => go(idx - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <div className="book" id="book" ref={bookRef} role="region" aria-roledescription="menu book"
            aria-label={`Menu book, ${label(pages[idx], idx)} of ${total}. Use left and right arrow keys to turn pages.`}
            tabIndex={0} onKeyDown={onKey}>
            {pages.map((p, i) => (
              <div key={i} className={`page${i < idx ? " turned" : ""}`} style={{ zIndex: total - i }}
                aria-hidden={i !== idx} inert={i !== idx ? "" : undefined}
                onClick={() => (i === idx ? go(i === total - 1 ? 0 : i + 1) : null)}>
                <div className="page-face page-front"><PageContent page={p} n={i + 1} total={total} /></div>
                <div className="page-face page-back" />
              </div>
            ))}
          </div>
          <button className="book-arrow next" aria-label="Next menu page" aria-controls="book" disabled={idx === total - 1} onClick={() => go(idx + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
        <div className="book-dots" role="group" aria-label="Choose menu page">
          {pages.map((p, i) => (
            <button key={i} aria-label={`Go to ${label(p, i)}`} aria-current={i === idx ? "true" : undefined} onClick={() => go(i)} />
          ))}
        </div>
        <p className="sr-only" aria-live="polite" ref={statusRef} />
      </div>
    </section>
  );
}
