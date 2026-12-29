"use client";

import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Founder", href: "#founder" },
  { label: "Team", href: "#team" },
  { label: "Our Work", href: "#our-work" },
  { label: "Journey", href: "#journey" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function SiteNavbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const toggleRef = useRef(null);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 701px)");
    const handleViewportChange = (event) => {
      if (event.matches) {
        setOpen(false);
      }
    };
    mediaQuery.addEventListener("change", handleViewportChange);
    return () => mediaQuery.removeEventListener("change", handleViewportChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const sections = [{ label: "Home", href: "#home" }, ...NAV_LINKS]
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    if (!sections.length) return;

    const handleScrollBounds = () => {
      if (window.scrollY < 40) {
        setActiveHref("#home");
        return;
      }
      const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (reachedBottom) {
        setActiveHref("#contact");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 40) {
          setActiveHref("#home");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBounds);
    };
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header" data-active-section={activeHref}>
      <div className="site-shell site-header-inner">
        <a className="brand" href="#home" aria-label="Neosis Builds home">
          <img
            src="/assets/brand/neosis-wordmark-dark.svg"
            alt="Neosis Builds"
            width="156"
            height="45"
          />
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="menu-toggle-label" aria-hidden="true">
            {open ? "Close" : "Menu"}
          </span>
        </button>
        <nav
          id="primary-navigation"
          className={`primary-nav${open ? " is-open" : ""}`}
          aria-label="Primary navigation"
        >
          <a
            className={activeHref === "#home" ? "active" : ""}
            href="#home"
            aria-current={activeHref === "#home" ? "page" : undefined}
            onClick={closeMenu}
          >
            Home
          </a>
          {NAV_LINKS.map(({ label, href }) => (
            <a
              href={href}
              className={activeHref === href ? "active" : ""}
              aria-current={activeHref === href ? "page" : undefined}
              onClick={closeMenu}
              key={href}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
