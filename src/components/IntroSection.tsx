import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function IntroSection() {
  return (
    <section id="who-we-are" className="wrap section-gap">
      <div className="panel reveal intro-wide">
        <p className="dot-label">Who we are</p>
        <h2 className="statement">Good software starts with <span className="font-serif">good conversations</span> — and ends with a product your business can grow on.</h2>
        <Link to="/about" className="button intro-cta">About us <ArrowUpRight size={17} /></Link>
        <p className="copy">ArrLink is a software development company that helps founders and growing businesses turn complex challenges into clear, useful products: web applications, SaaS platforms, and AI-powered workflows.</p>
        <p className="copy">We connect the technical details to what your business actually needs. We help you shape the idea, build the product, and support its next chapter.</p>
      </div>
    </section>
  );
}
