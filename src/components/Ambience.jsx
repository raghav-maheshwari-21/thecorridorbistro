import { useEffect, useRef } from "react";
import SITE from "../config.js";
import Icon from "./Icons.jsx";
import { SectionHead } from "./Lockup.jsx";
import { useImgFallback, usePrefersReducedMotion } from "../hooks/useSite.js";

export const directionsHref = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.contact.mapQuery)}`;

export default function Ambience() {
  const a = SITE.ambience, c = SITE.contact;
  const imgRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const onErr = useImgFallback();

  // Gentle scroll parallax on the ambience photo (disabled for reduced motion / offscreen).
  useEffect(() => {
    if (reduced) return;
    const img = imgRef.current;
    let raf = 0, on = false;
    const update = () => {
      raf = 0;
      const r = img.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.transform = `scale(1.08) translateY(${(-p * 24).toFixed(1)}px)`;
    };
    const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; onScroll(); });
    io.observe(img.parentElement);
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [reduced]);

  return (
    <section className="section ambience" id="ambience" aria-labelledby="ambience-title">
      <div className="container">
        <SectionHead Icon={Icon} icon="store" eyebrow={a.eyebrow} bold={a.titleBold} italic={a.titleItalic} intro={a.intro} id="ambience-title" />
        <article className="ambience-card reveal">
          <div className="ambience-media">
            <img ref={imgRef} src={a.image.src} alt={a.image.alt} loading="lazy" onError={onErr} />
            <span className="media-badge"><i aria-hidden="true" />{a.imageBadge}</span>
          </div>
          <div className="ambience-body">
            <h3>{a.cardTitle}</h3>
            <p dangerouslySetInnerHTML={{ __html: a.cardText }} />
            <div className="info-box">
              <div className="info-row"><Icon name="phone" /><div><small>Direct hotline / Takeaway</small><a className="big" href={c.phoneHref}>{c.phoneDisplay}</a></div></div>
              <div className="info-row"><Icon name="pin" /><div><small>Location</small><span>{c.addressLines.join(", ")}</span></div></div>
            </div>
            <div className="btn-row">
              <a className="btn btn-primary" href={directionsHref()} target="_blank" rel="noopener"><Icon name="nav" />Get Directions</a>
              <a className="btn btn-ghost" href={c.whatsappHref} target="_blank" rel="noopener"><Icon name="chat" />Chat on WhatsApp</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
