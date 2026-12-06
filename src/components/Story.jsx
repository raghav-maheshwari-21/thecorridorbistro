import SITE from "../config.js";
import Icon from "./Icons.jsx";
import Lockup from "./Lockup.jsx";
import { useImgFallback } from "../hooks/useSite.js";

export default function Story() {
  const s = SITE.story;
  const onErr = useImgFallback();
  return (
    <section className="section story" id="about" aria-labelledby="story-title">
      <div className="container story-grid">
        <div className="story-copy reveal">
          <span className="eyebrow"><Icon name="heart" />{s.eyebrow}</span>
          <Lockup id="story-title" bold={s.titleBold} italic={s.titleItalic} />
          {s.paragraphs.map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />)}
          <ul className="stats" aria-label="At a glance" style={{ listStyle: "none", padding: 0 }}>
            {s.stats.map((st) => <li className="stat" key={st.value}><b>{st.value}</b><span>{st.label}</span></li>)}
          </ul>
        </div>
        <div className="story-collage reveal">
          <figure className="main"><img src={s.images.main.src} alt={s.images.main.alt} loading="lazy" onError={onErr} /></figure>
          <figure className="inset"><img src={s.images.inset.src} alt={s.images.inset.alt} loading="lazy" onError={onErr} /></figure>
          <div className="loc-badge"><span className="star" aria-hidden="true">★</span><span><b>{s.badgeTitle}</b><small>{s.badgeSub}</small></span></div>
        </div>
      </div>
    </section>
  );
}
