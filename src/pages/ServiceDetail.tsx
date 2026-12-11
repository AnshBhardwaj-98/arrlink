import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { ProjectCard } from "@/components/ProjectsSection";
import NotFound from "./NotFound";
import { serviceBySlug, services } from "@/content/services";
import { projectById } from "@/content/projects";
import { useSEO } from "@/hooks/use-seo";
import { SITE_URL } from "@/seo/routes";

const ServiceDetail = () => {
  const { slug = "" } = useParams();
  const service = serviceBySlug(slug);
  useSEO(service ? `/services/${slug}` : "/404");
  if (!service) return <NotFound />;

  const url = `${SITE_URL}/services/${service.slug}`;
  const work = service.projectIds.map(projectById).filter((p) => p !== undefined);
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <div className="min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: service.name,
          serviceType: service.keyword,
          description: service.metaDescription,
          url,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: [
            { "@type": "Country", name: "India" },
            { "@type": "Country", name: "United States" },
            { "@type": "Place", name: "Worldwide" },
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${service.name} services`,
            itemListElement: service.deliverables.map((d) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: d.title, description: d.desc },
            })),
          },
        }}
      />
      <Navbar />
      <main id="main-content">
        {/* Hero */}
        <section className="wrap page-top">
          <div className="panel service-hero">
            <Breadcrumbs items={[{ label: "Services", to: "/services" }, { label: service.name, to: `/services/${service.slug}` }]} />
            <h1 className="page-title">{service.h1} <span className="font-serif">{service.h1Accent}</span></h1>
            <p className="lead">{service.summary}</p>
            <div className="button-row">
              <Link to="/contact" className="button">Book a free strategy call <ArrowUpRight size={17} /></Link>
              <a href="#what-we-build" className="button button-soft">What we build</a>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="wrap section-gap">
          <div className="panel reveal split-head">
            <p className="dot-label">Overview</p>
            <div>
              {service.intro.map((p) => <p className="copy" key={p.slice(0, 32)}>{p}</p>)}
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section id="what-we-build" className="wrap section-gap">
          <div className="split-head on-canvas reveal">
            <p className="dot-label">What we build</p>
            <h2>What’s included.</h2>
          </div>
          <div className="feature-grid">
            {service.deliverables.map((d, i) => (
              <article key={d.title} className="feature-card reveal">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Use cases */}
        <section className="wrap section-gap">
          <div className="panel reveal">
            <div className="split-head">
              <p className="dot-label">Use cases</p>
              <h2>Where it pays off.</h2>
            </div>
            <div className="feature-grid four">
              {service.useCases.map((u) => (
                <article key={u.title} className="feature-card soft">
                  <h3>{u.title}</h3>
                  <p>{u.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="wrap section-gap">
          <div className="panel reveal">
            <div className="split-head">
              <p className="dot-label">How we deliver</p>
              <h2>From kickoff to production.</h2>
            </div>
            <ol className="service-rows">
              {service.process.map((step, i) => (
                <li key={step.title} className="service-row static">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="name">{step.title}</span>
                  <span className="summary">{step.desc}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why us + stack */}
        <section className="wrap section-gap">
          <div className="split-head on-canvas reveal">
            <p className="dot-label">Why ArrLink</p>
            <h2>Why teams choose ArrLink.</h2>
          </div>
          <div className="feature-grid">
            {service.whyUs.map((w) => (
              <article key={w.title} className="feature-card reveal">
                <Check size={22} strokeWidth={1.75} aria-hidden />
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </article>
            ))}
          </div>
          <div className="panel reveal stack-panel">
            <p className="dot-label">Technology we often use</p>
            <ul className="technology-tags">
              {service.stack.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="section-footnote">Examples, not limits. We work with the languages, frameworks and databases your product already uses.</p>
          </div>
        </section>

        {/* Related work */}
        {work.length > 0 && (
          <section className="wrap section-gap">
            <div className="split-head on-canvas reveal">
              <p className="dot-label">Related work</p>
              <h2>Proof in production.</h2>
            </div>
            <div className="panel work-list">
              {work.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
            </div>
          </section>
        )}

        <FAQSection faqs={service.faqs} />

        {/* Internal links */}
        <section className="wrap section-gap">
          <div className="panel reveal">
            <div className="split-head">
              <p className="dot-label">More services</p>
              <h2>Explore other services.</h2>
            </div>
            <div className="service-rows">
              {otherServices.map((s, i) => (
                <Link to={`/services/${s.slug}`} key={s.slug} className="service-row">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="name">{s.name}<ArrowRight size={24} strokeWidth={1.5} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default ServiceDetail;
