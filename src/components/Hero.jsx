import { useEffect, useMemo, useRef, useState } from "react";
import SITE from "../config.js";
import { fmtTime, useOpenStatus, usePrefersReducedMotion } from "../hooks/useSite.js";

const PERSPECTIVE = 760;
const CAMERA_TRAVEL = 2700; // px of forward camera travel across the hero's scroll length

/** Lay out photo planes on the tunnel walls. Narrow screens get a single
 *  axis (left/right walls only) and fewer planes so phones stay smooth.
 *  The faint grid is drawn with thin line elements instead of full-size wall
 *  layers: huge 3D layers blow up GPU memory on high-DPR phones. */
function buildSlots(vw, vh, images) {
  const narrow = vw < 700;
  const W = narrow ? vw * 0.42 : vw / 2, H = vh / 2;
  const walls = narrow ? ["L", "R"] : ["L", "R", "T", "B"];
  const depths = narrow ? 9 : 11;
  const step = narrow ? 300 : 330;
  const slots = [];
  let k = 0;
  if (narrow) {
    // Phones: single-axis depth — cards angled toward the centre, alternating
    // sides, kept above/below the wordmark so food and brand stay readable.
    const lanes = [-0.6, 0.55, -0.32, 0.72, -0.75, 0.38];
    const cw = Math.round(Math.min(230, vw * 0.56)), ch = Math.round(cw * 0.72);
    for (let i = 0; i < 16; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const z = -160 - i * 230;
      const x = side * vw * 0.36;
      const y = lanes[i % lanes.length] * H;
      slots.push({ key: `m${i}`, src: images[i % images.length], w: cw, h: ch, z,
        t: `translate3d(${x}px,${y}px,${z}px) rotateY(${side * -28}deg)` });
    }
  }
  if (!narrow) walls.forEach((wall, wi) => {
    for (let d = 0; d < depths; d++) {
      const z = -120 - d * step - (wi % 2) * step * 0.5;
      const lane = (d + wi) % 2 === 0 ? -1 : 1;
      const jitter = ((k * 37) % 17) / 17 - 0.5;
      let w, h, t;
      if (wall === "L" || wall === "R") {
        w = narrow ? 250 : 360; h = narrow ? 180 : 250;
        const y = lane * H * (narrow ? 0.4 : 0.38) + jitter * H * 0.22;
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

  // Grid: corner rails running down the tunnel + cross lines every GRID px.
  const GRID = 420;
  const depthLen = (narrow ? 16 * 230 : depths * step) + 1200;
  const zc = 500 - depthLen / 2;
  const lines = [];
  [-1, 1].forEach((sy) => [-1, 1].forEach((sx) => {
    if (narrow && sx === 0) return;
    lines.push({ key: `r${sx}${sy}`, w: depthLen, h: 1, t: `translate3d(${sx * W}px,${sy * H}px,${zc}px) rotateY(90deg)` });
  }));
  for (let z = 400; z > 500 - depthLen; z -= GRID) {
    walls.forEach((wall) => {
      const t = wall === "L" ? `translate3d(${-W}px,0,${z}px) rotateY(90deg)`
        : wall === "R" ? `translate3d(${W}px,0,${z}px) rotateY(-90deg)`
        : wall === "T" ? `translate3d(0,${-H}px,${z}px) rotateX(-90deg)`
        : `translate3d(0,${H}px,${z}px) rotateX(90deg)`;
      const vertical = wall === "L" || wall === "R";
      lines.push({ key: `c${wall}${z}`, w: vertical ? 2 : 2 * W, h: vertical ? 2 * H : 2, t });
    });
  }
  return { slots, lines, narrow };
}

const supports3D = () => typeof CSS !== "undefined" && CSS.supports && CSS.supports("transform-style", "preserve-3d");
const isCoarse = () => window.matchMedia("(pointer: coarse)").matches;

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const status = useOpenStatus(SITE.hours);
  const sectionRef = useRef(null), stageRef = useRef(null), worldRef = useRef(null), lockupRef = useRef(null), marqueeRef = useRef(null);
  const planesRef = useRef([]);
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [has3D] = useState(supports3D);

  // Rebuild the tunnel only when the WIDTH changes (rotation / desktop resize).
  // Mobile browsers fire `resize` whenever the address bar shows or hides;
  // rebuilding then caused the jumps and re-render glitches on phones.
  useEffect(() => {
    let t, lastW = window.innerWidth;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const w = window.innerWidth;
        if (w === lastW && isCoarse()) return;
        lastW = w;
        setSize({ w, h: window.innerHeight });
      }, 200);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => { document.documentElement.classList.toggle("no-3d", !has3D); }, [has3D]);

  const layout = useMemo(() => buildSlots(size.w, size.h, SITE.hero.tunnelImages), [size]);

  // Scroll-progress-driven camera. Runs only while the hero is on screen.
  useEffect(() => {
    if (!has3D) return;
    const section = sectionRef.current, world = worldRef.current, lockup = lockupRef.current;
    const coarse = isCoarse();
    const planes = planesRef.current.filter(Boolean);
    const zs = planes.map((el) => +el.dataset.z);
    const lastO = planes.map(() => -1);
    let raf = 0, visible = true, cur = 0, target = 0, px = 0, py = 0, tx = 0, ty = 0;
    let lastCam = NaN;

    const readProgress = () => {
      const r = section.getBoundingClientRect();
      // Stage height is a fixed 100svh, so it doesn't jump with the URL bar.
      const total = r.height - stageRef.current.offsetHeight;
      return total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    };
    const apply = (p) => {
      const cam = reduced ? 0 : Math.round(p * CAMERA_TRAVEL * 10) / 10;
      world.style.transform = `translateZ(${cam}px) rotateX(${py.toFixed(2)}deg) rotateY(${px.toFixed(2)}deg)`;
      if (cam === lastCam) return;
      lastCam = cam;
      for (let i = 0; i < planes.length; i++) {
        const dz = zs[i] + cam;
        const near = Math.min(1, Math.max(0, (PERSPECTIVE * 0.7 - dz) / 240));
        const far = Math.min(1, Math.max(0.06, (dz + 3600) / 2200));
        const o = Math.round(near * far * 50) / 50; // quantised: skip no-op style writes
        if (o !== lastO[i]) { planes[i].style.opacity = o; lastO[i] = o; }
      }
      if (!reduced) lockup.style.transform = `translate3d(-50%, calc(-50% - ${(p * 60).toFixed(1)}px), 0)`;
    };
    const tick = () => {
      // Touch: follow the finger 1:1 (easing felt like lag). Mouse: gentle ease.
      cur = coarse ? target : cur + (target - cur) * 0.12;
      px += (tx - px) * 0.08; py += (ty - py) * 0.08;
      apply(cur);
      raf = Math.abs(target - cur) > 0.0005 || Math.abs(tx - px) > 0.01 || Math.abs(ty - py) > 0.01 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (visible && !raf) raf = requestAnimationFrame(tick); };
    const onScroll = () => { target = readProgress(); kick(); };
    const onPointer = (e) => {
      if (reduced || e.pointerType !== "mouse") return;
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
      <div className="hero-stage" ref={stageRef}>
        {!has3D && (
          <div className="hero-static" aria-hidden="true">
            {SITE.hero.tunnelImages.slice(0, 12).map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
          </div>
        )}
        {has3D && (
          <div className="tunnel" aria-hidden="true">
            <div className="tunnel-world" ref={worldRef}>
              {layout.lines.map((l) => (
                <div key={l.key} className="t-line" style={{ width: l.w, height: l.h, marginLeft: -l.w / 2, marginTop: -l.h / 2, transform: l.t }} />
              ))}
              {layout.slots.map((s, i) => (
                <div key={s.key} className="t-plane" data-z={s.z} ref={(el) => (planesRef.current[i] = el)}
                  
                  style={{ width: s.w, height: s.h, marginLeft: -s.w / 2, marginTop: -s.h / 2, transform: s.t }}>
                  <img src={s.src} alt="" decoding="async" loading={i < 12 ? "eager" : "lazy"} width={s.w} height={s.h} draggable="false"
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
