"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const milestones = [
  { year: "2019", title: "Genesis", description: "Founded with a vision to bridge the gap between design ambition and engineering reality." },
  { year: "2020", title: "First Million Users", description: "Our flagship product crossed 1M active users within 8 months of launch." },
  { year: "2021", title: "Series A — $12M", description: "Secured funding from tier-1 investors to accelerate product development and global expansion." },
  { year: "2022", title: "Global Expansion", description: "Opened offices in London, Tokyo, and Singapore. Team grew to 200+ world-class engineers and designers." },
  { year: "2023", title: "AI Platform Launch", description: "Launched Nexus AI, our autonomous intelligence engine, processing 10B+ API calls monthly." },
  { year: "2024", title: "Series B — $85M", description: "Valued at $500M+ with a vision to become the definitive technology platform for the AI era." },
  { year: "2025", title: "10M+ Users", description: "Crossed 10M active users across 40+ countries. Processing $50B+ in annual transaction volume." },
  { year: "2026", title: "The Next Chapter", description: "Pioneering the convergence of AI, spatial computing, and autonomous systems." },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current.querySelectorAll(".timeline__item"),
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } }
    );

    const line = sectionRef.current.querySelector(".timeline__line-fill");
    if (line) {
      gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, duration: 2, ease: "power3.out", transformOrigin: "top", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } });
    }
  }, []);

  return (
    <section ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-header__label" style={{ opacity: 0 }}>
              <div className="section-header__line" />
              <span className="text-label text-electric">Innovation Timeline</span>
            </div>
            <h2 className="heading-lg" style={{ opacity: 0 }}>
              Our journey to <span className="text-gradient">shape the future.</span>
            </h2>
          </div>
        </div>

        <div className="timeline__track">
          <div className="timeline__line">
            <div className="timeline__line-fill" />
          </div>

          <div className="timeline__items">
            {milestones.map((milestone, index) => (
              <div key={index} className={`timeline__item ${index % 2 !== 0 ? "timeline__item--right" : ""}`}>
                <div className="timeline__item-dot" />
                <div className="timeline__item-content">
                  <div className="timeline__item-content-wrapper">
                    <span className="timeline__item-year">{milestone.year}</span>
                    <h3 className="timeline__item-title">{milestone.title}</h3>
                    <p className="timeline__item-desc">{milestone.description}</p>
                  </div>
                </div>
                <div style={{ flex: 1, display: "none" }} className="timeline__spacer-desktop" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
