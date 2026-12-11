import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const kicker =
  "From your first MVP to the next release of an existing platform, we design and build software that does real work.";
const ticker = [
  "Custom software",
  "SaaS products",
  "AI agents & automation",
  "MVP development",
  "Generative AI",
  "SEO & AI search",
];

export default function HeroSection() {
  const panel = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Background video: attached on the client only, sized to the screen, skipped for reduced motion or data saver.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    if (reduced || saveData) return;
    el.src =
      window.innerWidth < 900
        ? "/videos/hero-network-720.mp4"
        : "/videos/hero-network-1080.mp4";
    el.play().catch(() => {
      /* autoplay blocked: the poster stays visible */
    });
  }, []);

  // As the visitor scrolls past the hero, the full-bleed panel settles into a rounded card.
  useEffect(() => {
    const el = panel.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * 0.5)),
      );
      el.style.setProperty("--hp", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero-stage" aria-labelledby="hero-title">
      <div className="hero-panel" ref={panel}>
        <video
          ref={video}
          className="hero-video"
          poster="/videos/hero-network-poster.webp"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-center">
          <p className="hero-kicker">
            {kicker.split(" ").map((word, i) => (
              <span
                key={i}
                className="w"
                style={{ animationDelay: `${0.25 + i * 0.045}s` }}
              >
                {word}{" "}
              </span>
            ))}
          </p>
          <h1 id="hero-title" className="hero-title">
            <span className="line">
              <span>Software development partner</span>
            </span>
            <span className="line">
              <span>
                for <span className="font-serif">ambitious</span> businesses
              </span>
            </span>
          </h1>
          <Link to="/contact" className="button button-light hero-cta">
            Discuss your project <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="marquee hero-marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...ticker, ...ticker].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
