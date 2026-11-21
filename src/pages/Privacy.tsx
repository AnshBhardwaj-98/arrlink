import { useSEO } from "@/hooks/use-seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Privacy = () => {
  useSEO("/privacy");
  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main-content">
        <section className="wrap page-top">
          <div className="panel service-hero">
            <p className="dot-label">Legal</p>
            <h1 className="page-title legal-title">Privacy Policy</h1>
            <p className="lead">Last updated: February 17, 2026</p>
          </div>
        </section>
        <section className="wrap section-gap">
          <div className="panel legal-body">
            <section className="legal-section">
              <span className="num">01</span>
              <div>
                <h2>Information Collection</h2>
              <p>
              We collect information that you provide directly to us when you inquire about our services, subscribe to our newsletter, or communicate with us. This may include your name, email address, company name, and project details.
              </p>
              </div>
            </section>
            <section className="legal-section">
              <span className="num">02</span>
              <div>
                <h2>Use of Information</h2>
              <p>
              ArrLink uses the collected data to provide and improve our services, communicate with you regarding project inquiries, and send administrative or promotional information. We do not sell your personal information to third parties.
              </p>
              </div>
            </section>
            <section className="legal-section">
              <span className="num">03</span>
              <div>
                <h2>Data Security</h2>
              <p>
              We implement industry-standard security measures designed to protect your information from unauthorized access, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
              </p>
              </div>
            </section>
            <section className="legal-section">
              <span className="num">04</span>
              <div>
                <h2>Third-Party Services</h2>
              <p>
              Our website may contain links to third-party sites or utilize third-party analytics tools. We are not responsible for the privacy practices of these external entities.
              </p>
              </div>
            </section>
            <section className="legal-section">
              <span className="num">05</span>
              <div>
                <h2>Contact Us</h2>
              <p>
              If you have questions about this Privacy Policy, please contact us at <a href="mailto:info@arrlink.com" className="inline-link">info@arrlink.com</a>.
              </p>
              </div>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
