"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ScrollToTop() {
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleScroll = () => {
      if (window.scrollY > 600) {
        gsap.to(btn, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" });
        btn.style.pointerEvents = "auto";
      } else {
        gsap.to(btn, { opacity: 0, scale: 0.8, duration: 0.3, ease: "power3.in" });
        btn.style.pointerEvents = "none";
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      ref={btnRef}
      onClick={scrollToTop}
      className="scroll-top-btn"
      style={{ opacity: 0, pointerEvents: "none" }}
      aria-label="Scroll to top"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 18V2M10 2L3 9M10 2L17 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
