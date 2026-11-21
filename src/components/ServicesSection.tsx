import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/content/services";

export default function ServicesSection() {
  return (
    <section id="services" className="wrap section-gap">
      <div className="panel reveal">
        <div className="split-head">
          <p className="dot-label">Our services</p>
          <h2>Everything your product needs to launch and grow — under one roof.</h2>
        </div>
        <div className="service-rows">
          {services.map((s, i) => (
            <Link to={`/services/${s.slug}`} key={s.slug} className="service-row">
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <span className="name">{s.name}<ArrowRight size={24} strokeWidth={1.5} /></span>
            </Link>
          ))}
        </div>
        <div className="center-row"><Link to="/services" className="button">All services <ArrowUpRight size={17} /></Link></div>
      </div>
    </section>
  );
}
