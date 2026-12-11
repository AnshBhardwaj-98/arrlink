import Navbar from "@/components/Navbar";
import TechnologySection from "@/components/TechnologySection";
import WorkingTogetherSection from "@/components/WorkingTogetherSection";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CTASection from "@/components/CTASection";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { useSEO } from "@/hooks/use-seo";
import { SITE_URL } from "@/seo/routes";

const ServicesHub = () => {
  useSEO("/services");

  return (
    <div className="min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "ArrLink AI & software development services",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.name,
            url: `${SITE_URL}/services/${s.slug}`,
          })),
        }}
      />
      <Navbar />
      <main id="main-content">
        <section className="wrap page-top">
          <div className="panel service-hero">
            <Breadcrumbs items={[{ label: "Services", to: "/services" }]} />
            <h1 className="page-title">Software that <span className="font-serif">works for you.</span></h1>
            <p className="lead">From a focused first release to the platform behind your business. We help you plan, design, build and improve software, with a clear path from idea to launch.</p>
          </div>
        </section>
        <section className="wrap section-gap">
          <div className="panel reveal">
            <div className="split-head">
              <p className="dot-label">Our services</p>
              <h2>Everything your product needs to launch and grow, under one roof.</h2>
            </div>
            <div className="service-rows">
              {services.map((s, i) => (
                <Link to={`/services/${s.slug}`} key={s.slug} className="service-row">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="name">{s.name}<ArrowRight size={24} strokeWidth={1.5} /></span>
                  <span className="summary">{s.summary}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <TechnologySection />
        <WorkingTogetherSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesHub;
