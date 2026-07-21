"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 3.2 });

      tl.fromTo(badgeRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" })
        .fromTo(".hero-word", { y: "110%", opacity: 0 }, { y: "0%", opacity: 1, duration: 1.4, stagger: 0.08, ease: "power3.out" }, "-=0.4")
        .fromTo(subRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.8")
        .fromTo(ctaRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6")
        .fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 1 })
        .fromTo(gridRef.current, { opacity: 0 }, { opacity: 0.3, duration: 2 });

      gsap.to(scrollRef.current, { y: 10, duration: 1.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero">
      <div ref={gridRef} className="hero__grid" />
      <div className="hero__glow-1" />
      <div className="hero__glow-2" />

      <div className="container hero__content">
        <div ref={badgeRef} className="hero__badge">
          <div className="preloader__dot" />
          <span className="section-header__label" style={{ marginBottom: 0 }}>Premium Technology Company</span>
        </div>

        <h1 className="heading-hero hero__headline">
          <span className="hero__line">
            <span className="hero__word">Building</span>
          </span>
          <span className="hero__line">
            <span className="hero__word text-gradient">Products That</span>
          </span>
          <span className="hero__line">
            <span className="hero__word">Shape</span>{" "}
            <span className="hero__word text-gradient-electric">Tomorrow</span>
          </span>
        </h1>

        <div ref={subRef} className="hero__subtitle">
          <p>
            We design and engineer premium technology products that redefine
            industries and shape the future of human experience.
          </p>
        </div>

        <div ref={ctaRef} className="hero__cta-group">
          <MagneticButton strength={0.15}>
            <a href="#work" className="btn btn--primary">
              <span>Explore Our Work</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="btn__icon">
                <path d="M1 15L15 1M15 1H6M15 1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </MagneticButton>
          <MagneticButton strength={0.15}>
            <a href="#products" className="btn btn--secondary">
              <span>View Products</span>
            </a>
          </MagneticButton>
        </div>
      </div>

      <div ref={scrollRef} className="hero__scroll">
        <span className="hero__scroll-text">Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
