import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/services", label: "Services" },
  { to: "/#work", label: "Our work" },
  { to: "/#technology", label: "Technology" },
  { to: "/about", label: "About us" },
  { to: "https://blog.arrlink.com", label: "Blog", external: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname, hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="wrap">
          <div className="nav-inner">
            <Link to="/" className="wordmark" aria-label="ArrLink home">
              <img className="brand-logo" src="/brand-mark.svg" width="32" height="32" alt="" />
              arrlink<span className="brand-dot">.</span>
            </Link>
            <nav className="desktop-nav" aria-label="Main navigation">
              {links.map(l =>
                l.external ? (
                  <a key={l.to} href={l.to}>{l.label}</a>
                ) : (
                  <Link key={l.to} to={l.to} aria-current={pathname === l.to ? "page" : undefined}>{l.label}</Link>
                ),
              )}
            </nav>
            <div className="nav-actions">
              <button
                className="circle-button"
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="site-menu"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
              <Link to="/contact" className="button button-soft nav-cta">Let’s talk <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          {open && (
            <div id="site-menu" className="menu-panel">
              <nav aria-label="Site menu">
                {[{ to: "/", label: "Home" }, ...links, { to: "/contact", label: "Contact" }].map((l, i) =>
                  "external" in l && l.external ? (
                    <a key={l.to} href={l.to} onClick={() => setOpen(false)}>
                      <span>0{i + 1}</span>{l.label}
                    </a>
                  ) : (
                    <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
                      <span>0{i + 1}</span>{l.label}
                    </Link>
                  ),
                )}
              </nav>
              <div className="menu-aside">
                <p>Custom software, SaaS products and practical AI for founders and growing businesses.</p>
                <div>
                  <p className="eyebrow">Say hello</p>
                  <a className="email" href="mailto:info@arrlink.com">info@arrlink.com</a>
                </div>
                <Link to="/contact" className="button" onClick={() => setOpen(false)}>Start a conversation <ArrowUpRight size={17} /></Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
