import SITE from "../config.js";
import Icon from "./Icons.jsx";
import { SectionHead } from "./Lockup.jsx";
import { useImgFallback } from "../hooks/useSite.js";

export default function Gallery() {
  const g = SITE.gallery;
  const onErr = useImgFallback();
  return (
    <section className="section gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHead Icon={Icon} icon="camera" eyebrow={g.eyebrow} bold={g.titleBold} italic={g.titleItalic} intro={g.intro} id="gallery-title" />
        <div className="bento reveal">
          {g.images.map((im) => (
            <figure className={`tile${im.feature ? " feature" : ""}`} key={im.src}>
              <img src={im.src} alt={im.alt} loading="lazy" decoding="async"
                onLoad={(e) => e.currentTarget.classList.add("loaded")} onError={onErr} />
              <figcaption><small>{im.kicker}</small>{im.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
