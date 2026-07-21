"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const footerLinks = {
  Products: ["Nexus Core", "Nexus AI", "Nexus Studio", "Nexus Cloud"],
  Company: ["About", "Careers", "Press", "Partners"],
  Resources: ["Blog", "Research", "Documentation", "Community"],
  Legal: ["Privacy", "Terms", "Security", "Compliance"],
};

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const revealEls = footerRef.current.querySelectorAll("[data-reveal]");

    gsap.fromTo(
      revealEls,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <footer ref={footerRef} className="footer">
      <div className="container">
        <div style={{ paddingTop: "5rem", paddingBottom: "2.5rem" }}>
          <div className="footer__grid">
            <div data-reveal className="footer__brand">
              <div className="footer__brand-logo">
                <div className="navbar__logo-mark">N</div>
                <span className="navbar__logo-text">Nexus Technologies</span>
              </div>
              <p className="footer__brand-desc">
                Building products that shape tomorrow. A premium technology
                company dedicated to innovation at the intersection of design
                and engineering.
              </p>
              <div className="footer__socials">
                {["X", "Li", "Gh"].map((social) => (
                  <a key={social} href="#" className="footer__social">
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} data-reveal className="footer__col">
                <h4 className="footer__col-title">{category}</h4>
                <ul className="footer__col-links">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="footer__col-link">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="glow-line" />

        <div className="footer__bottom">
          <p className="footer__copyright">&copy; 2026 Nexus Technologies. All rights reserved.</p>
          <p className="footer__tagline">Designed with precision. Built for the future.</p>
        </div>
      </div>
    </footer>
  );
}
