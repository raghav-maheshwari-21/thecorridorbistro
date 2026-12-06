import { useEffect, useState } from "react";

export function usePrefersReducedMotion() {
  const q = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setReduced(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Adds `.in` to every `.reveal` element as it enters the viewport. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
export const fmtTime = (t) => {
  const [h, m] = t.split(":").map(Number);
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${String(m).padStart(2, "0")} ${h < 12 || h === 24 ? "AM" : "PM"}`;
};

/** Live open/closed status computed in Indore time (Asia/Kolkata). */
export function useOpenStatus(hours) {
  const calc = () => {
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const day = now.getDay();
    const h = hours[day];
    const mins = now.getHours() * 60 + now.getMinutes();
    const open = h && mins >= toMin(h.open) && mins < toMin(h.close);
    return { day, open, today: h };
  };
  const [s, setS] = useState(calc);
  useEffect(() => { const id = setInterval(() => setS(calc()), 60000); return () => clearInterval(id); }, []);
  return s;
}

/** Image with a graceful labelled fallback if the file is missing. */
export function useImgFallback() {
  return (e) => {
    const img = e.currentTarget;
    const box = img.parentElement;
    img.style.display = "none";
    if (box && !box.querySelector(".img-fallback")) {
      const d = document.createElement("div");
      d.className = "img-fallback";
      d.style.cssText = "position:absolute;inset:0";
      d.textContent = img.alt || "Image unavailable";
      box.appendChild(d);
    }
  };
}
