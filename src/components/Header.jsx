import { useEffect, useState } from "react";
import SITE from "../config.js";
import Icon from "./Icons.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // Highlight the nav item for the section in view.
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SITE.nav.forEach((n) => { const el = document.querySelector(n.href); el && io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="header-inner">
        <a className="brand" href="#home" aria-label={`${SITE.brand.name} — back to top`}>
          <img src={SITE.brand.logo} alt="" width="44" height="44" />
          <span className="brand-word"><b>{SITE.brand.short}</b><small>{SITE.brand.name}</small></span>
        </a>
        <nav className={`main-nav${open ? " open" : ""}`} id="main-nav" aria-label="Primary">
          <ul>
            {SITE.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} aria-current={active === n.href ? "true" : undefined} onClick={() => setOpen(false)}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          {SITE.social.instagram && (
            <a className="icon-btn" href={SITE.social.instagram} target="_blank" rel="noopener" aria-label="Instagram (opens in a new tab)"><Icon name="instagram" /></a>
          )}
          <a className="icon-btn" href={SITE.contact.phoneHref} aria-label={`Call ${SITE.contact.phoneDisplay}`}><Icon name="phone" /></a>
        </div>
        <button className="nav-toggle" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
