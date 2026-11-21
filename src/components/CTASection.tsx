import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const steps = ["We read through your project details.", "We get in touch to understand your goals.", "Together, we work out a practical next step."];

export default function CTASection() {
  return (
    <section className="wrap section-gap" aria-labelledby="cta-heading">
      <div className="split-head on-canvas reveal">
        <p className="dot-label">Contact us</p>
        <h2>The right partner at the right moment changes what you can build.</h2>
      </div>
      <div className="panel cta-grid reveal">
        <div>
          <span className="pill-tag">Start a conversation</span>
          <h2 id="cta-heading">Tell us about your next step.</h2>
        </div>
        <div>
          <p className="eyebrow">What happens next</p>
          <ol className="cta-steps">
            {steps.map((s, i) => <li key={s}><span>0{i + 1}</span>{s}</li>)}
          </ol>
          <div className="cta-actions">
            <Link className="button" to="/contact">Tell us about your project <ArrowUpRight size={18} /></Link>
            <a className="email" href="mailto:info@arrlink.com">info@arrlink.com</a>
          </div>
        </div>
      </div>
    </section>
  );
}
