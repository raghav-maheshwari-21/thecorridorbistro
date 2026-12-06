import { useEffect, useMemo, useRef, useState } from "react";
import SITE from "../config.js";
import { fmtTime, useOpenStatus, usePrefersReducedMotion } from "../hooks/useSite.js";

const PERSPECTIVE = 760;
const CAMERA_TRAVEL = 2700; // px of forward camera travel across the hero's scroll length

/** Lay out photo planes on the tunnel walls. Narrow screens get a single
 *  axis (left/right walls only) so food & brand stay readable. */
function buildSlots(vw, vh, images) {
  const narrow = vw < 700;
  const W = narrow ? vw * 0.4 : vw / 2, H = vh / 2;
  const walls = narrow ? ["L", "R"] : ["L", "R", "T", "B"];
  const depths = narrow ? 12 : 11;
  const step = narrow ? 290 : 330;
  const slots = [];
  let k = 0;
  walls.forEach((wall, wi) => {
    for (let d = 0; d < depths; d++) {
      const z = -120 - d * step - (wi % 2) * step * 0.5;
      const lane = (d + wi) % 2 === 0 ? -1 : 1;
      const jitter = ((k * 37) % 17) / 17 - 0.5;
      let w, h, t;
      if (wall === "L" || wall === "R") {
        w = narrow ? 260 : 360; h = narrow ? 190 : 250;
        const y = lane * H * (narrow ? 0.42 : 0.38) + jitter * H * 0.25;
        t = wall === "L" ? `translate3d(${-W}px,${y}px,${z}px) rotateY(90deg)` : `translate3d(${W}px,${y}px,${z}px) rotateY(-90deg)`;
      } else {
        w = 300; h = 220;
        const x = lane * W * 0.42 + jitter * W * 0.2;
        t = wall === "T" ? `translate3d(${x}px,${-H}px,${z}px) rotateX(-90deg)` : `translate3d(${x}px,${H}px,${z}px) rotateX(90deg)`;
      }
      slots.push({ key: `${wall}${d}`, src: images[k % images.length], w, h, z, t });
      k++;
    }
  });
  const depthLen = depths * step + 1600;
  const wallsEls = walls.map((wall) => {
    const zc = 600 - depthLen / 2;
    const vertical = wall === "L" || wall === "R";
    const w = vertical ? depthLen : vw, h = vertical ? vh : depthLen;
    const t = wall === "L" ? `translate3d(${-W}px,0,${zc}px) rotateY(90deg)`
      : wall === "R" ? `translate3d(${W}px,0,${zc}px) rotateY(-90deg)`
      : wall === "T" ? `translate3d(0,${-H}px,${zc}px) rotateX(-90deg)`
      : `translate3d(0,${H}px,${zc}px) rotateX(90deg)`;
    return { key: wall, w, h, t, vertical };
  });
  return { slots, wallsEls, narrow };
}

const supports3D = () => typeof CSS !== "undefined" && CSS.supports && CSS.supports("transform-style", "preserve-3d");

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const status = useOpenStatus(SITE.hours);
  const sectionRef = useRef(null), worldRef = useRef(null), lockupRef = useRef(null), marqueeRef = useRef(null);
  const planesRef = useRef([]);
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [has3D] = useState(supports3D);

  useEffect(() => {
    let t;
    const onResize = () => { clearTimeout(t); t = setTimeout(() => setSize({ w: window.innerWidth, h: window.innerHeight }), 150); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => { document.documentElement.classList.toggle("no-3d", !has3D); }, [has3D]);

  const layout = useMemo(() => buildSlots(size.w, size.h, SITE.hero.tunnelImages), [size]);

  // Scroll-progress-driven camera. Runs only while the hero is on screen.
  useEffect(() => {
    if (!has3D) return;
    const section = sectionRef.current, world = worldRef.current, lockup = lockupRef.current;
    let raf = 0, visible = true, cur = 0, target = 0, px = 0, py = 0, tx = 0, ty = 0;

    const readProgress = () => {
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      return total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    };
    const apply = (p) => {
      const cam = reduced ? 0 : p * CAMERA_TRAVEL;
      world.style.transform = `translateZ(${cam}px) rotateX(${py}deg) rotateY(${px}deg)`;
      const planes = planesRef.current;
      for (let i = 0; i < planes.length; i++) {
        const el = planes[i];
        if (!el) continue;
        const dz = +el.dataset.z + cam;
        const near = Math.min(1, Math.max(0, (PERSPECTIVE * 0.72 - dz) / 260));
        const far = Math.min(1, Math.max(0.06, (dz + 3600) / 2200));
        const o = near * far;
        el.style.opacity = o.toFixed(3);
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
      }
      if (!reduced) lockup.style.transform = `translate(-50%, calc(-50% - ${p * 60}px)) scale(${1 + p * 0.12})`;
    };
    const tick = () => {
      cur += (target - cur) * 0.09;
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      apply(cur);
      raf = Math.abs(target - cur) > 0.0005 || Math.abs(tx - px) > 0.01 || Math.abs(ty - py) > 0.01 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (visible && !raf) raf = requestAnimationFrame(tick); };
    const onScroll = () => { target = readProgress(); kick(); };
    const onPointer = (e) => {
      if (reduced || e.pointerType === "touch") return;
      tx = (e.clientX / window.innerWidth - 0.5) * 5;
      ty = -(e.clientY / window.innerHeight - 0.5) * 3.5;
      kick();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      marqueeRef.current?.classList.toggle("paused", !visible);
      if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; } else kick();
    });
    io.observe(section);
    target = cur = readProgress();
    apply(cur);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      io.disconnect(); cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll); window.removeEventListener("pointermove", onPointer);
    };
  }, [layout, reduced, has3D]);

  const { lockupBold, lockupItalic } = SITE.brand;
  const marquee = [...SITE.marquee, ...SITE.marquee];

  return (
    <section className="hero" id="home" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero-stage">
        {!has3D && (
          <div className="hero-static" aria-hidden="true">
            {SITE.hero.tunnelImages.slice(0, 12).map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
          </div>
        )}
        {has3D && (
          <div className="tunnel" aria-hidden="true">
            <div className="tunnel-world" ref={worldRef}>
              {layout.wallsEls.map((w) => (
                <div key={w.key} className={`t-wall${w.vertical ? "" : " h"}`} style={{ width: w.w, height: w.h, marginLeft: -w.w / 2, marginTop: -w.h / 2, transform: w.t }} />
              ))}
              {layout.slots.map((s, i) => (
                <div key={s.key} className="t-plane" data-z={s.z} ref={(el) => (planesRef.current[i] = el)}
                  style={{ width: s.w, height: s.h, marginLeft: -s.w / 2, marginTop: -s.h / 2, transform: s.t }}>
                  <img src={s.src} alt="" decoding="async" loading={i < 16 ? "eager" : "lazy"} draggable="false"
                    onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-lockup" ref={lockupRef}>
          <img className="hero-badge" src={SITE.brand.logo} alt="" width="84" height="84" />
          <p className="status-pill">
            <span className={`status-dot${status.open ? "" : " closed"}`} aria-hidden="true" />
            <span>
              {status.open ? "Open Today" : "Closed Now · Opens"} {fmtTime(status.today.open)} – {fmtTime(status.today.close)}
              {" • "}{SITE.contact.shortLocation}
            </span>
          </p>
          <h1 id="hero-title" className="lockup">
            <span className="sr-only">{SITE.brand.name} — </span>
            <span className="bold" aria-hidden="true">{lockupBold}</span>
            <em className="it grad-text" aria-hidden="true">{lockupItalic}</em>
          </h1>
          <p className="hero-tagline">{SITE.brand.tagline}</p>
        </div>
        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </div>
      <div className="marquee" ref={marqueeRef}>
        <ul className="marquee-track" aria-label="Highlights">
          {marquee.map((m, i) => (
            <li className="marquee-item" key={i} aria-hidden={i >= SITE.marquee.length ? "true" : undefined}>{m}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
