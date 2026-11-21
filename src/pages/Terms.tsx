import { useSEO } from "@/hooks/use-seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
  useSEO("/terms");
  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main-content">
        <section className="wrap page-top">
          <div className="panel service-hero">
            <p className="dot-label">Legal</p>
            <h1 className="page-title legal-title">Terms of Service</h1>
            <p className="lead">Last updated: February 17, 2026</p>
          </div>
        </section>
        <section className="wrap section-gap">
          <div className="panel legal-body">
            <section className="legal-section">
              <span className="num">01</span>
              <div>
                <h2>Acceptance of Terms</h2>
              <p>
              By accessing and using the ArrLink website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations.
              </p>
              </div>
            </section>
            <section className="legal-section">
              <span className="num">02</span>
              <div>
                <h2>Use License</h2>
              <p>
              Permission is granted to temporarily view the materials on ArrLink's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
              </p>
              </div>
            </section>
            <section className="legal-section">
              <span className="num">03</span>
              <div>
                <h2>Disclaimer</h2>
              <p>
              The materials on ArrLink's website are provided on an 'as is' basis. ArrLink makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability or fitness for a particular purpose.
              </p>
              </div>
            </section>
            <section className="legal-section">
              <span className="num">04</span>
              <div>
                <h2>Limitations</h2>
              <p>
              In no event shall ArrLink or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on ArrLink's website.
              </p>
              </div>
            </section>
            <section className="legal-section">
              <span className="num">05</span>
              <div>
                <h2>Governing Law</h2>
              <p>
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which ArrLink operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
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

export default Terms;
