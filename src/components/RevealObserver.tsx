import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Fades `.reveal` elements in as they enter the viewport. Runs once per route. */
export default function RevealObserver() {
  const { pathname } = useLocation();
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
