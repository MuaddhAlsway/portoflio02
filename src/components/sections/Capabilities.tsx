"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const capabilities = [
  { title: "Technology", description: "Full-stack engineering at the frontier of what's possible.", items: ["Cloud Architecture", "Distributed Systems", "API Design", "DevOps"] },
  { title: "Artificial Intelligence", description: "Practical AI that delivers measurable business outcomes.", items: ["Machine Learning", "Computer Vision", "NLP", "Generative AI"] },
  { title: "Design", description: "Crafting interfaces that feel inevitable, not designed.", items: ["Product Design", "Design Systems", "Motion Design", "Branding"] },
  { title: "Engineering", description: "Building systems that scale to millions without compromise.", items: ["Mobile", "Web", "Infrastructure", "Security"] },
  { title: "Strategy", description: "Turning ambiguity into clear, actionable technology roadmaps.", items: ["Digital Transformation", "Architecture Review", "Tech Due Diligence"] },
  { title: "Research", description: "Pushing boundaries through systematic experimentation.", items: ["Applied Research", "Prototyping", "Data Science", "Innovation Labs"] },
];

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll(".cap-item"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true } }
    );
  }, []);

  return (
    <section id="capabilities" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-header__label cap-item" style={{ opacity: 0 }}>
              <div className="section-header__line" />
              <span className="text-label text-electric">Capabilities</span>
            </div>
            <h2 className="heading-lg cap-item" style={{ opacity: 0 }}>
              Six disciplines. <span className="text-gradient">One vision.</span>
            </h2>
          </div>
        </div>

        <div className="capabilities__grid">
          {capabilities.map((cap, index) => (
            <div key={index} className="capabilities__card cap-item" style={{ opacity: 0 }}>
              <div className="capabilities__card-glow" />
              <span className="capabilities__card-num">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="capabilities__card-title">{cap.title}</h3>
              <p className="capabilities__card-desc">{cap.description}</p>
              <div className="capabilities__card-tags">
                {cap.items.map((item) => (
                  <span key={item} className="capabilities__card-tag">{item}</span>
                ))}
              </div>
              <div className="capabilities__card-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
