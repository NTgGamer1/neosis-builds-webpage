"use client";

import { useEffect, useState } from "react";

const links = ["About", "Community", "Projects", "Events", "Contact"];

export default function SiteNavbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const closeOnEscape = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);
  const closeMenu = () => setOpen(false);
  return <header className="site-header">
    <a className="brand" href="/" aria-label="Neosis Builds home">
      <img src="/assets/brand/neosis-wordmark-dark.svg" alt="Neosis Builds" width="156" height="45" />
    </a>
    <button className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span><span aria-hidden="true">{open ? "×" : "Menu"}</span>
    </button>
    <nav id="primary-navigation" className={`primary-nav${open ? " is-open" : ""}`} aria-label="Primary navigation">
      <a className="active" href="/" onClick={closeMenu}>Home</a>{links.map((link) => <a href={`#${link.toLowerCase()}`} onClick={closeMenu} key={link}>{link}</a>)}
      <a className="nav-cta" href="#community" onClick={closeMenu}>Join the Community</a>
    </nav>
  </header>;
}
