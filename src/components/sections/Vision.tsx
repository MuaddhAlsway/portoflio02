"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true },
    });

    tl.fromTo(sectionRef.current.querySelector(".section-header__label"), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
      .fromTo(sectionRef.current.querySelector(".heading-lg"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }, "-=0.4")
      .fromTo(sectionRef.current.querySelectorAll(".vision__block"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" }, "-=0.6")
      .fromTo(sectionRef.current.querySelector(".vision__divider"), { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power3.inOut" }, "-=1");
  }, []);

  return (
    <section id="vision" ref={sectionRef} className="section section--overflow">
      <div style={{ position: "absolute", top: 0, right: 0, width: 600, height: 600, background: "rgba(59,130,246,0.02)", borderRadius: "50%", filter: "blur(150px)" }} />

      <div className="container">
        <div className="vision__grid">
          <div>
            <div className="section-header__label">
              <div className="section-header__line" />
              <span className="text-label text-electric">Our Vision</span>
            </div>

            <h2 className="heading-lg">
              We envision a future where technology{" "}
              <span className="text-gradient-electric">amplifies</span> human potential.
            </h2>
          </div>

          <div className="vision__right">
            <div className="vision__blocks">
              <div className="vision__block">
                <h3 className="vision__block-title">Purpose-Driven Innovation</h3>
                <p className="vision__block-text">
                  Every product we build starts with a fundamental question: how
                  can this meaningfully improve people&apos;s lives? We reject
                  incremental thinking in favor of breakthrough solutions that
                  reshape entire categories.
                </p>
              </div>
              <div className="vision__block">
                <h3 className="vision__block-title">Engineering Excellence</h3>
                <p className="vision__block-text">
                  We obsess over the details that most companies overlook. From
                  architecture to pixels, every decision is made with precision
                  and intention. This is how we create products that endure.
                </p>
              </div>
              <div className="vision__block">
                <h3 className="vision__block-title">Global Scale, Human Touch</h3>
                <p className="vision__block-text">
                  Our technology reaches millions across the globe, yet each
                  interaction feels personal. We build systems that scale without
                  losing the craft and care that define premium experiences.
                </p>
              </div>
            </div>

            <div className="vision__divider" />
          </div>
        </div>
      </div>
    </section>
  );
}
