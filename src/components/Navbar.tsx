"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import MagneticButton from "@/components/ui/MagneticButton";

const navLinks = [
  { label: "Vision", href: "#vision" },
  { label: "Products", href: "#products" },
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 3.5, ease: "power3.out" }
    );

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      const links = overlayRef.current?.querySelectorAll(".mobile-menu__link");
      if (links) {
        gsap.fromTo(links, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out", delay: 0.15 });
      }
    } else {
      document.body.style.overflow = "";
    }
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <nav
        ref={navRef}
        className={`navbar ${isScrolled ? "navbar--scrolled" : ""} ${isMenuOpen ? "navbar--open" : ""}`}
      >
        <div className="container navbar__inner">
          <a href="#" className="navbar__logo">
            <div className="navbar__logo-mark">N</div>
            <span className="navbar__logo-text">Nexus</span>
          </a>

          <div className="navbar__links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="navbar__link">
                {link.label}
              </a>
            ))}
          </div>

          <div className="navbar__actions">
            <MagneticButton strength={0.2}>
              <a href="#contact" className="navbar__cta">
                <span>Get in Touch</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 13L13 1M13 1H5M13 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </MagneticButton>

            <button
              className={`navbar__menu-btn ${isMenuOpen ? "navbar__menu-btn--open" : ""}`}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <span className="navbar__menu-line" />
              <span className="navbar__menu-line navbar__menu-line--short" />
            </button>
          </div>
        </div>
      </nav>

      <div
        ref={overlayRef}
        className={`mobile-menu ${isMenuOpen ? "mobile-menu--open" : ""}`}
      >
        <div className="mobile-menu__inner">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="mobile-menu__link" onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="mobile-menu__cta" onClick={closeMenu}>
            Get in Touch
          </a>
        </div>
      </div>
    </>
  );
}
