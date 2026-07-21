"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { caseStudies } from "@/data/content";

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".work-reveal"),
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } }
    );
  }, []);

  return (
    <section id="work" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-header__label work-reveal" style={{ opacity: 0 }}>
              <div className="section-header__line" />
              <span className="text-label text-electric">Featured Work</span>
            </div>
            <h2 className="heading-lg work-reveal" style={{ opacity: 0 }}>
              Stories of <span className="text-gradient">transformation.</span>
            </h2>
          </div>
          <p className="section-header__desc work-reveal" style={{ opacity: 0 }}>
            Each project represents a partnership built on trust, driven by
            ambition, and delivered with precision.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {caseStudies.map((study, index) => (
            <a key={index} href={`/work/${study.slug}`} style={{ display: "contents" }}>
              <div className="cases__item work-reveal" style={{ opacity: 0 }}>
                <div className="cases__item-glow" />
                <div className="cases__item-inner">
                  <div className="cases__item-row">
                    <div className="cases__item-main">
                      <div className="cases__item-meta">
                        <span className="cases__item-year">{study.year}</span>
                        <div className="cases__item-dot" />
                        <span className="cases__item-client">{study.client}</span>
                      </div>
                      <h3 className="cases__item-title">{study.title}</h3>
                      <div className="cases__grid">
                        <div>
                          <span className="cases__col-label">Challenge</span>
                          <p className="cases__col-text">{study.challenge}</p>
                        </div>
                        <div>
                          <span className="cases__col-label">Strategy</span>
                          <p className="cases__col-text">{study.strategy}</p>
                        </div>
                        <div>
                          <span className="cases__col-label">Impact</span>
                          <p className="cases__col-text cases__col-text--impact">{study.impact}</p>
                        </div>
                      </div>
                    </div>

                    <div className="cases__aside">
                      <div className="cases__aside-tags">
                        {study.tags.map((tag) => (
                          <span key={tag} className="cases__aside-tag">{tag}</span>
                        ))}
                      </div>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="cases__item-arrow">
                        <path d="M2 18L18 2M18 2H6M18 2V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="cases__item-line" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
