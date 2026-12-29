import SiteNavbar from "@/components/navigation/site-navbar";
import AboutSection from "@/components/sections/about-section";
import FounderSection from "@/components/sections/founder-section";
import TeamSection from "@/components/sections/team-section";
import InitiativesSection from "@/components/sections/initiatives-section";
import JourneySection from "@/components/sections/journey-section";
import FaqSection from "@/components/sections/faq-section";
import ContactFooter from "@/components/sections/contact-footer";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteNavbar />
      <main id="main-content">
        <div className="site-shell">
          <section id="home" className="hero" aria-labelledby="hero-title">
            <div className="hero-copy-block">
              <p className="eyebrow">
                College-First <span>•</span> Engineering Collective <span>•</span> Delhi NCR
              </p>
              <h1 id="hero-title">
                Build Together.
                <br />
                <em>Go Beyond.</em>
              </h1>
              <p className="hero-description">
                A community-driven collective where student developers and curious builders team up
                for hackathons, ship working software, and grow through honest peer engineering.
              </p>
              <div className="hero-actions">
                <a className="button" href="#about">
                  Why Neosis Exists <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="#our-work">
                  Explore Our Tracks <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="hero-anchor" aria-hidden="true">
              <div className="anchor-grid" />
              <img src="/assets/brand/neosis-symbol-light.svg" alt="" />
              <span className="anchor-label">COLLECTIVE // V1.0</span>
              <span className="anchor-line" />
            </div>
            <p className="hero-philosophy">Celebrate. Compete. Learn. Together.</p>
          </section>
        </div>
        <AboutSection />
        <FounderSection />
        <TeamSection />
        <InitiativesSection />
        <JourneySection />
        <FaqSection />
      </main>
      <ContactFooter />
    </>
  );
}
