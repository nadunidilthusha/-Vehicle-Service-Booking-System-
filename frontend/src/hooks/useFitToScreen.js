// hooks/useFitToScreen.js – shrinks a page a little so that it fits the browser window (no scrolling).
// outerRef = wrapper <div className="fit">   innerRef = <div className="fit-in"> that holds the page
// On screens that are tall enough nothing changes (scale = 1). It never shrinks below 85%, so the text stays easy to read (on very short screens the page scrolls a little).
import { useLayoutEffect } from "react";

const MIN_SCALE = 0.85;
const BOTTOM_GAP = 18;

export default function useFitToScreen(outerRef, innerRef, deps = []) {
  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return undefined;
    let raf = 0;

    const apply = () => {
      inner.style.transform = "";
      inner.style.width = "";
      outer.style.height = "";
      if (window.innerWidth < 1100) return; // tablets and phones scroll normally

      const top = outer.getBoundingClientRect().top + window.scrollY;
      const available = window.innerHeight - top - BOTTOM_GAP;
      let s = 1;
      for (let i = 0; i < 3; i++) { // the page gets wider when scaled down, so measure again
        inner.style.width = `${100 / s}%`;
        s = Math.min(1, Math.max(MIN_SCALE, available / inner.offsetHeight));
      }
      inner.style.width = `${100 / s}%`;
      inner.style.transformOrigin = "0 0";
      inner.style.transform = s < 1 ? `scale(${s})` : "";
      outer.style.height = `${inner.offsetHeight * s}px`;
    };

    const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(apply); };
    apply();
    const t = setTimeout(apply, 400); // once more after fonts and animations settle
    window.addEventListener("resize", schedule);
    document.fonts?.ready.then(schedule);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); window.removeEventListener("resize", schedule); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
