import { Plus } from "lucide-react";
import JsonLd from "./JsonLd";
import type { FAQ } from "@/content/services";

const FAQSection = ({ faqs, title = "Frequently asked questions" }: { faqs: FAQ[]; title?: string }) => (
  <section id="faq" className="section-gap">
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
    <div className="panel-bleed reveal">
      <div className="wrap">
        <p className="dot-label">FAQ</p>
        <div className="faq-grid">
          <div>
            <h2>{title}</h2>
            <p className="faq-note">Can’t find what you need? Email <a href="mailto:info@arrlink.com">info@arrlink.com</a>.</p>
          </div>
          <div>
            {faqs.map((f, i) => (
              <div className="faq-item" key={f.q}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <details>
                  <summary>
                    <h3>{f.q}</h3>
                    <span className="faq-toggle" aria-hidden="true"><Plus size={18} strokeWidth={1.5} /></span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FAQSection;
