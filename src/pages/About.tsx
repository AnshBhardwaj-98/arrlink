import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import ProcessSection from "@/components/ProcessSection";
import { useSEO } from "@/hooks/use-seo";

export default function About() {
  useSEO("/about");
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="wrap page-top">
          <div className="panel about-hero">
            <div>
              <p className="dot-label">A little about ArrLink</p>
              <h1>Good software starts with <span className="font-serif">good conversations.</span></h1>
              <p>We’re a software development company that helps businesses turn complex challenges into clear, useful products.</p>
              <p>From custom applications and SaaS platforms to AI and automation, we connect the technical details to what your business actually needs. We work with you to shape the idea, build the product, and support its next chapter.</p>
            </div>
            <img src="/images/connected-ideas-small.webp" width="600" height="600" alt="Connected sculptural forms representing our collaborative approach" />
          </div>
        </section>
        <section className="wrap section-gap values-section">
          <div className="panel reveal">
            <div className="split-head">
              <p className="dot-label">What you can expect</p>
              <h2>Clear communication, thoughtful decisions and care beyond launch.</h2>
            </div>
            <div className="process-grid">
              <div>
                <h2>Clear communication.</h2>
                <p>Understand what we’re building, why it matters, and where things stand.</p>
              </div>
              <div>
                <h2>Thoughtful decisions.</h2>
                <p>Technology chosen for your goals, with the tradeoffs explained.</p>
              </div>
              <div>
                <h2>Care beyond launch.</h2>
                <p>Maintainable code, useful documentation, and a plan for what comes next.</p>
              </div>
            </div>
          </div>
        </section>
        <ProcessSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
