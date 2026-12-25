"use client";

import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Founder", href: "#founder" },
  { label: "Team", href: "#team" },
  { label: "Our Work", href: "#our-work" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function SiteNavbar() {
  const [open, setOpen] = useState(false);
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

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Neosis Builds home">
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
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span aria-hidden="true">{open ? "×" : "Menu"}</span>
      </button>
      <nav
        id="primary-navigation"
        className={`primary-nav${open ? " is-open" : ""}`}
        aria-label="Primary navigation"
      >
        <a className="active" href="#home" aria-current="page" onClick={closeMenu}>
          Home
        </a>
        {NAV_LINKS.map(({ label, href }) => (
          <a href={href} onClick={closeMenu} key={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
