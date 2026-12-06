import SITE from "../config.js";
import Icon from "./Icons.jsx";
import { SectionHead } from "./Lockup.jsx";
import { directionsHref } from "./Ambience.jsx";
import { fmtTime, useOpenStatus } from "../hooks/useSite.js";

export default function Visit() {
  const v = SITE.visit, c = SITE.contact;
  const { day } = useOpenStatus(SITE.hours);
  // Monday-first display order.
  const order = [1, 2, 3, 4, 5, 6, 0];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery)}`;
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`;
  return (
    <section className="section visit" id="contact" aria-labelledby="visit-title">
      <div className="container">
        <SectionHead Icon={Icon} icon="pin" eyebrow={v.eyebrow} bold={v.titleBold} italic={v.titleItalic} intro={v.intro} id="visit-title" />
        <div className="visit-grid">
          <article className="visit-card hours-card reveal" aria-labelledby="hours-title">
            <h3 id="hours-title">{v.hoursTitle}</h3>
            <p>{v.hoursText}</p>
            <table className="hours">
              <caption className="sr-only">Opening hours</caption>
              <tbody>
                {order.map((d) => {
                  const h = SITE.hours[d];
                  return (
                    <tr key={h.day} className={d === day ? "today" : undefined}>
                      <th scope="row">{h.day}</th>
                      <td>{fmtTime(h.open)} – {fmtTime(h.close)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="btn-row">
              <a className="btn btn-primary" href={c.phoneHref}><Icon name="phone" />Call {c.phoneDisplay}</a>
              <a className="btn btn-ghost" href={c.whatsappHref} target="_blank" rel="noopener"><Icon name="chat" />WhatsApp Us</a>
            </div>
          </article>
          <article className="visit-card map-card reveal" aria-labelledby="map-title">
            <div className="map-frame">
              <img className="map-static" src={c.mapImage} alt={`Illustrated map: ${c.mapLabel}, ${c.landmark}`} />
              <iframe title={`Google Map — ${c.mapLabel}`} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <a className="map-open" href={mapsUrl} target="_blank" rel="noopener">Open in Maps ↗</a>
            </div>
            <div className="map-foot">
              <div className="info-row"><Icon name="pin" />
                <div><h3 id="map-title" style={{ fontSize: 17 }}>{c.mapLabel}</h3><span style={{ fontWeight: 500, color: "var(--muted)" }}>{c.addressLines.join(", ")}</span></div>
              </div>
              <a className="btn btn-primary" href={directionsHref()} target="_blank" rel="noopener"><Icon name="external" />Get Directions on Google Maps</a>
            </div>
          </article>
        </div>
        <ul className="ratings reveal" aria-label="Ratings on food apps">
          {SITE.ratings.map((r) => (
            <li key={r.platform}>
              <span className="score">{r.score}<small>/5</small></span>
              <span className="meta"><b>{r.platform}</b><span className="stars" aria-hidden="true">★</span><span>{r.count}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
