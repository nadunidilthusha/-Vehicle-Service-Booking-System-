// hooks/useReveal.js – elements with class "rv" fade in when they scroll into view
import { useEffect } from "react";

export default function useReveal(deps = []) {
  useEffect(() => {
    const els = [...document.querySelectorAll(".cust .rv:not(.in)")];
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return undefined; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 90}ms`; io.observe(el); });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
