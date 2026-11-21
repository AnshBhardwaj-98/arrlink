import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ClientStrip from "@/components/ClientStrip";
import ServicesSection from "@/components/ServicesSection";
import TechnologySection from "@/components/TechnologySection";
import WorkingTogetherSection from "@/components/WorkingTogetherSection";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { homeFaqs } from "@/content/home-faqs";
import { useSEO } from "@/hooks/use-seo";

export default function Index() {
  useSEO("/");
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <IntroSection />
        <ProjectsSection />
        <ClientStrip />
        <ServicesSection />
        <TechnologySection />
        <WorkingTogetherSection />
        <ProcessSection />
        <FAQSection faqs={homeFaqs} />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
