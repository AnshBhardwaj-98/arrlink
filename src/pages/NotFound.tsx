import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSEO } from "@/hooks/use-seo";

const shortcuts = [
  { to: "/services", label: "Services" },
  { to: "/#work", label: "Our work" },
  { to: "https://blog.arrlink.com", label: "Blog", external: true },
  { to: "/contact", label: "Contact" },
];

const NotFound = () => {
  useSEO("/404");
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main-content">
        <section className="wrap page-top">
          <div className="panel not-found">
            <p className="dot-label">Error 404</p>
            <p className="not-found-code" aria-hidden="true">404</p>
            <h1 className="page-title">This page doesn’t exist.</h1>
            <p className="lead">The link may be broken, or the page may have moved. Try one of these instead.</p>
            <div className="button-row">
              <Link to="/" className="button">Back to home <ArrowUpRight size={17} /></Link>
              <Link to="/contact" className="button button-soft">Contact us</Link>
            </div>
          </div>
        </section>
        <section className="wrap section-gap">
          <div className="panel">
            <div className="service-rows">
              {shortcuts.map((s, i) =>
                s.external ? (
                  <a href={s.to} key={s.to} className="service-row">
                    <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="name">{s.label}<ArrowRight size={24} strokeWidth={1.5} /></span>
                  </a>
                ) : (
                  <Link to={s.to} key={s.to} className="service-row">
                    <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="name">{s.label}<ArrowRight size={24} strokeWidth={1.5} /></span>
                  </Link>
                ),
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
