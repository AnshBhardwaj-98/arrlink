import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/content/services";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <h2>Company:</h2>
            <Link to="/about">About us</Link>
            <Link to="/#work">Our work</Link>
            <Link to="/#technology">Technology</Link>
            <a href="https://blog.arrlink.com">Blog</a>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h2>Services:</h2>
            {services.map(s => <Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>)}
            <Link to="/services">All services</Link>
          </div>
          <div>
            <h2>Start here:</h2>
            <Link to="/contact?project=new-product">Launch a first product</Link>
            <Link to="/contact?project=existing-product">Improve existing software</Link>
            <Link to="/contact?project=automation">Automate a workflow</Link>
          </div>
          <div>
            <h2>Say hello</h2>
            <a className="footer-email" href="mailto:info@arrlink.com">info@arrlink.com</a>
            <p>Good people. Thoughtful software.<br />Something great, built together.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <Link to="/" className="wordmark" aria-label="ArrLink home"><img className="brand-logo" src="/brand-mark.svg" width="32" height="32" alt="" />arrlink<span className="brand-dot">.</span></Link>
          <div className="footer-legal">
            <span>© {new Date().getFullYear()} ArrLink. All rights reserved.</span>
            <i aria-hidden="true" />
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms</Link>
          </div>
          <button type="button" className="circle-button is-dark" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={18} /></button>
        </div>
      </div>
    </footer>
  );
}
