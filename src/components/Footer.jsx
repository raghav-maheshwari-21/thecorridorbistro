import SITE from "../config.js";
import Icon from "./Icons.jsx";
import { directionsHref } from "./Ambience.jsx";
import { fmtTime } from "../hooks/useSite.js";

export default function Footer() {
  const f = SITE.footer, c = SITE.contact, h = SITE.hours[0];
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#home" aria-label={`${SITE.brand.name} — back to top`}>
              <img src={SITE.brand.logo} alt="" width="44" height="44" />
              <span className="brand-word"><b>{SITE.brand.short}</b><small>{SITE.brand.name}</small></span>
            </a>
            <p>{f.blurb}</p>
            <div className="footer-social">
              {SITE.social.instagram && <a className="icon-btn" href={SITE.social.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Icon name="instagram" /></a>}
              <a className="icon-btn" href={c.phoneHref} aria-label={`Call ${c.phoneDisplay}`}><Icon name="phone" /></a>
              <a className="icon-btn" href={directionsHref()} target="_blank" rel="noopener" aria-label="Directions on Google Maps"><Icon name="pin" /></a>
              <a className="icon-btn" href={c.whatsappHref} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Icon name="chat" /></a>
            </div>
          </div>
          <nav aria-labelledby="f-nav">
            <h3 id="f-nav">{f.navTitle}</h3>
            <ul>{f.navLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </nav>
          <div>
            <h3>{f.outletTitle}</h3>
            <ul>
              <li><span>{c.addressLines[0]}</span></li>
              <li><span className="accent">{c.landmark}, Indore 453112</span></li>
              <li><a href={c.phoneHref}>{c.phoneDisplay}</a></li>
              <li><span>Open daily {fmtTime(h.open)} – {fmtTime(h.close)}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{f.copyright}</span>
          {f.credit && <span>{f.credit}</span>}
        </div>
      </div>
    </footer>
  );
}
