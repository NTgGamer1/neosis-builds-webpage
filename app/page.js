import SiteNavbar from "@/components/navigation/site-navbar";
import AboutSection from "@/components/sections/about-section";
import FounderSection from "@/components/sections/founder-section";
import TeamSection from "@/components/sections/team-section";
import InitiativesSection from "@/components/sections/initiatives-section";
import JourneySection from "@/components/sections/journey-section";
import ContactFooter from "@/components/sections/contact-footer";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="site-shell">
        <SiteNavbar />
      </div>
      <main id="main-content">
        <div className="site-shell">
          <section id="home" className="hero" aria-labelledby="hero-title">
            <div className="hero-copy-block">
              <p className="eyebrow">Engineering <span>•</span> Innovation <span>•</span> Community</p>
              <h1 id="hero-title">Build Together.<br /><em>Go Beyond.</em></h1>
              <p className="hero-description">A community of developers, engineers and builders turning ideas into real-world projects through hackathons, collaboration and shared learning.</p>
              <div className="hero-actions"><a className="button" href="#about">Explore Our Story <span aria-hidden="true">↗</span></a><a className="text-link" href="#our-work">What We&apos;re Building <span aria-hidden="true">→</span></a></div>
            </div>
            <div className="hero-anchor" aria-hidden="true"><div className="anchor-grid" /><img src="/assets/brand/neosis-symbol-dark.svg" alt="" /><span className="anchor-label">COLLECTIVE / 01</span><span className="anchor-line" /></div>
            <p className="hero-philosophy">Celebrate. Compete. Learn. Together.</p>
          </section>
        </div>
        <AboutSection />
        <FounderSection />
        <TeamSection />
        <InitiativesSection />
        <JourneySection />
      </main>
      <ContactFooter />
    </>
  );
}
