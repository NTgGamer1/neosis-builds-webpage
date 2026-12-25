import SiteNavbar from "@/components/navigation/site-navbar";

export default function HomePage() {
  return <main className="site-shell">
    <SiteNavbar />
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy-block">
        <p className="eyebrow">Engineering <span>•</span> Innovation <span>•</span> Community</p>
        <h1 id="hero-title">Build Together.<br /><em>Go Beyond.</em></h1>
        <p className="hero-description">A community of developers, engineers and builders turning ideas into real-world projects through hackathons, collaboration and shared learning.</p>
        <div className="hero-actions"><a className="button" href="#community">Explore the Community <span aria-hidden="true">↗</span></a><a className="text-link" href="#projects">Discover Our Projects <span aria-hidden="true">→</span></a></div>
      </div>
      <div className="hero-anchor" aria-hidden="true"><div className="anchor-grid" /><img src="/assets/brand/neosis-symbol-dark.svg" alt="" /><span className="anchor-label">COLLECTIVE / 01</span><span className="anchor-line" /></div>
      <p className="hero-philosophy">Celebrate. Compete. Learn. Together.</p>
    </section>
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-intro">
        <span className="section-index">01 / ABOUT NEOSIS</span>
        <h2 id="about-title">Built Around Real Engineering, Not Noise.</h2>
        <p>Neosis Builds was started to close the gap between isolated learning and real-world engineering—giving ambitious builders a shared space to test ideas under real constraints.</p>
      </div>
      <div className="about-details">
        <div className="about-detail"><span>WHY IT STARTED</span><p>Too many aspiring engineers work in silos, repeating tutorials without experiencing collaborative problem-solving, peer review, or competitive shipping. Neosis exists to replace passive learning with hands-on creation.</p></div>
        <div className="about-detail"><span>WHAT MAKES IT MEANINGFUL</span><p>Every initiative centers on practical execution—building working prototypes, entering hackathons together, sharing hard-won technical lessons, and holding each other to high engineering standards.</p></div>
        <div className="about-detail"><span>LONG-TERM VISION</span><p>To grow into a credible, independent engineering collective known for shipping meaningful open experiments, strong competition teams, and a culture where builders sharpen each other.</p></div>
      </div>
    </section>
  </main>;
}
